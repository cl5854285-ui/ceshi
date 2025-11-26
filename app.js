class BlogListingApp {
    constructor() {
        this.allPosts = [...blogPosts];
        this.filteredPosts = [...blogPosts];
        this.currentPage = 1;
        this.postsPerPage = 10;
        
        // Filter state
        this.activeFilters = {
            search: "",
            category: "",
            tags: []
        };

        // UI Elements
        this.searchInput = document.getElementById("searchInput");
        this.categorySelect = document.getElementById("categorySelect");
        this.tagsContainer = document.getElementById("tagsContainer");
        this.postsGrid = document.getElementById("postsGrid");
        this.emptyState = document.getElementById("emptyState");
        this.activeFiltersDiv = document.getElementById("activeFilters");
        this.resultCountDiv = document.getElementById("resultCount");
        this.paginationContainer = document.getElementById("paginationContainer");

        this.init();
    }

    init() {
        this.populateCategories();
        this.populateTags();
        this.attachEventListeners();
        this.render();
    }

    populateCategories() {
        const categories = [...new Set(this.allPosts.map(post => post.category))].sort();
        
        categories.forEach(category => {
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            this.categorySelect.appendChild(option);
        });
    }

    populateTags() {
        const allTags = [...new Set(this.allPosts.flatMap(post => post.tags))].sort();
        
        allTags.forEach(tag => {
            const chip = document.createElement("div");
            chip.className = "tag-chip";
            chip.textContent = tag;
            chip.setAttribute("data-tag", tag);
            chip.setAttribute("role", "button");
            chip.setAttribute("tabindex", "0");
            chip.setAttribute("aria-pressed", "false");
            
            chip.addEventListener("click", () => this.toggleTag(tag, chip));
            chip.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    this.toggleTag(tag, chip);
                }
            });
            
            this.tagsContainer.appendChild(chip);
        });
    }

    attachEventListeners() {
        this.searchInput.addEventListener("input", (e) => {
            this.activeFilters.search = e.target.value.toLowerCase();
            this.currentPage = 1;
            this.applyFilters();
        });

        this.categorySelect.addEventListener("change", (e) => {
            this.activeFilters.category = e.target.value;
            this.currentPage = 1;
            this.applyFilters();
        });
    }

    toggleTag(tag, chipElement) {
        const index = this.activeFilters.tags.indexOf(tag);
        
        if (index > -1) {
            this.activeFilters.tags.splice(index, 1);
            chipElement.classList.remove("active");
            chipElement.setAttribute("aria-pressed", "false");
        } else {
            this.activeFilters.tags.push(tag);
            chipElement.classList.add("active");
            chipElement.setAttribute("aria-pressed", "true");
        }
        
        this.currentPage = 1;
        this.applyFilters();
    }

    applyFilters() {
        this.filteredPosts = this.allPosts.filter(post => {
            // Search filter
            const searchTerm = this.activeFilters.search;
            const matchesSearch = !searchTerm || 
                post.title.toLowerCase().includes(searchTerm) ||
                post.excerpt.toLowerCase().includes(searchTerm);

            // Category filter
            const matchesCategory = !this.activeFilters.category || 
                post.category === this.activeFilters.category;

            // Tags filter
            const matchesTags = this.activeFilters.tags.length === 0 ||
                this.activeFilters.tags.some(tag => post.tags.includes(tag));

            return matchesSearch && matchesCategory && matchesTags;
        });

        this.currentPage = 1;
        this.render();
    }

    render() {
        this.updateActiveFiltersDisplay();
        this.updateResultCount();
        this.renderPosts();
        this.renderPagination();
    }

    updateActiveFiltersDisplay() {
        this.activeFiltersDiv.innerHTML = "";
        const filters = [];

        if (this.activeFilters.search) {
            filters.push({ type: "search", value: this.activeFilters.search });
        }

        if (this.activeFilters.category) {
            filters.push({ type: "category", value: this.activeFilters.category });
        }

        this.activeFilters.tags.forEach(tag => {
            filters.push({ type: "tag", value: tag });
        });

        if (filters.length > 0) {
            const filtersTitle = document.createElement("div");
            filtersTitle.className = "filters-title";
            filtersTitle.textContent = "Active Filters:";
            this.activeFiltersDiv.appendChild(filtersTitle);

            const filtersList = document.createElement("div");
            filtersList.className = "filters-list";

            filters.forEach(filter => {
                const filterBadge = document.createElement("div");
                filterBadge.className = "filter-badge";
                filterBadge.innerHTML = `
                    <span>${filter.value}</span>
                    <button class="remove-filter" aria-label="Remove ${filter.value} filter">×</button>
                `;

                filterBadge.querySelector(".remove-filter").addEventListener("click", () => {
                    if (filter.type === "search") {
                        this.searchInput.value = "";
                        this.activeFilters.search = "";
                    } else if (filter.type === "category") {
                        this.categorySelect.value = "";
                        this.activeFilters.category = "";
                    } else if (filter.type === "tag") {
                        this.toggleTag(filter.value, document.querySelector(`[data-tag="${filter.value}"]`));
                    }
                    this.applyFilters();
                });

                filtersList.appendChild(filterBadge);
            });

            this.activeFiltersDiv.appendChild(filtersList);
        }
    }

    updateResultCount() {
        const count = this.filteredPosts.length;
        if (count === 0) {
            this.resultCountDiv.textContent = "";
        } else {
            this.resultCountDiv.textContent = `Showing ${count} post${count !== 1 ? "s" : ""}`;
        }
    }

    renderPosts() {
        this.postsGrid.innerHTML = "";

        if (this.filteredPosts.length === 0) {
            this.emptyState.style.display = "flex";
            this.paginationContainer.innerHTML = "";
            return;
        }

        this.emptyState.style.display = "none";

        const startIdx = (this.currentPage - 1) * this.postsPerPage;
        const endIdx = startIdx + this.postsPerPage;
        const postsToShow = this.filteredPosts.slice(startIdx, endIdx);

        postsToShow.forEach(post => {
            const postCard = this.createPostCard(post);
            this.postsGrid.appendChild(postCard);
        });
    }

    createPostCard(post) {
        const card = document.createElement("div");
        card.className = "post-card";
        
        const dateObj = new Date(post.date);
        const formattedDate = dateObj.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });

        card.innerHTML = `
            <div class="post-header">
                <span class="post-category">${this.escapeHtml(post.category)}</span>
                <span class="post-date">${formattedDate}</span>
            </div>
            <h2 class="post-title">${this.escapeHtml(post.title)}</h2>
            <p class="post-excerpt">${this.escapeHtml(post.excerpt)}</p>
            <div class="post-tags">
                ${post.tags.map(tag => `<span class="post-tag">${this.escapeHtml(tag)}</span>`).join("")}
            </div>
            <a href="#" class="read-more">Read More →</a>
        `;

        card.addEventListener("click", (e) => {
            if (e.target.classList.contains("read-more")) {
                e.preventDefault();
                this.handlePostClick(post);
            }
        });

        return card;
    }

    handlePostClick(post) {
        // Smooth scroll animation effect on read more click
        const card = event.currentTarget.closest(".post-card");
        if (card) {
            card.style.animation = "pulse 0.6s ease-out";
        }
        // In a real app, this would navigate to the post detail page
        console.log("Clicked post:", post.title);
    }

    renderPagination() {
        const totalPages = Math.ceil(this.filteredPosts.length / this.postsPerPage);
        
        if (totalPages <= 1) {
            this.paginationContainer.innerHTML = "";
            return;
        }

        this.paginationContainer.innerHTML = "";
        
        const pagination = document.createElement("nav");
        pagination.className = "pagination";
        pagination.setAttribute("aria-label", "Pagination");

        // Previous button
        const prevBtn = document.createElement("button");
        prevBtn.className = "pagination-btn";
        prevBtn.textContent = "← Previous";
        prevBtn.disabled = this.currentPage === 1;
        prevBtn.addEventListener("click", () => {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.renderPosts();
                this.renderPagination();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
        pagination.appendChild(prevBtn);

        // Page numbers
        const pagesDiv = document.createElement("div");
        pagesDiv.className = "pagination-pages";

        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement("button");
            pageBtn.className = "pagination-page";
            pageBtn.textContent = i;
            pageBtn.setAttribute("aria-label", `Go to page ${i}`);
            
            if (i === this.currentPage) {
                pageBtn.classList.add("active");
                pageBtn.setAttribute("aria-current", "page");
            }

            pageBtn.addEventListener("click", () => {
                this.currentPage = i;
                this.renderPosts();
                this.renderPagination();
                window.scrollTo({ top: 0, behavior: "smooth" });
            });

            pagesDiv.appendChild(pageBtn);
        }

        pagination.appendChild(pagesDiv);

        // Next button
        const nextBtn = document.createElement("button");
        nextBtn.className = "pagination-btn";
        nextBtn.textContent = "Next →";
        nextBtn.disabled = this.currentPage === totalPages;
        nextBtn.addEventListener("click", () => {
            if (this.currentPage < totalPages) {
                this.currentPage++;
                this.renderPosts();
                this.renderPagination();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
        pagination.appendChild(nextBtn);

        this.paginationContainer.appendChild(pagination);
    }

    escapeHtml(text) {
        const div = document.createElement("div");
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    new BlogListingApp();
});
