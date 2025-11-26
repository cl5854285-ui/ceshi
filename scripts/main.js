/**
 * Global Design System - JavaScript
 * Handles interactive features and micro-interactions
 */

// ===== MOBILE MENU TOGGLE =====

document.addEventListener('DOMContentLoaded', function() {
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');

    if (navbarToggle && navbarMenu) {
        // Toggle menu on button click
        navbarToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMenu();
        });

        // Close menu when clicking on a nav link
        const navLinks = navbarMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                closeMenu();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navbarToggle.contains(e.target) && !navbarMenu.contains(e.target)) {
                closeMenu();
            }
        });

        // Close menu on ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMenu();
            }
        });
    }

    function toggleMenu() {
        navbarToggle.classList.toggle('active');
        navbarMenu.classList.toggle('active');

        // Update aria-expanded for accessibility
        const isActive = navbarToggle.classList.contains('active');
        navbarToggle.setAttribute('aria-expanded', isActive);
    }

    function closeMenu() {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        navbarToggle.setAttribute('aria-expanded', 'false');
    }

    // ===== ACTIVE LINK HIGHLIGHT =====

    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('.nav-link');

    menuItems.forEach(link => {
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        }
    });

    // ===== SMOOTH SCROLL BEHAVIOR =====

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ===== SCROLL ANIMATIONS =====

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, .detail-box').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===== FORM VALIDATION HELPERS =====

    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            let isValid = true;
            const inputs = this.querySelectorAll('input, textarea, select');

            inputs.forEach(input => {
                const formGroup = input.closest('.form-group');
                if (formGroup) {
                    formGroup.classList.remove('error');
                }

                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    if (formGroup) {
                        formGroup.classList.add('error');
                    }
                }
            });

            if (!isValid) {
                e.preventDefault();
            }
        });
    }

    // ===== BUTTON HOVER RIPPLE EFFECT =====

    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '0';
            ripple.style.height = '0';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'ripple 0.6s ease-out';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ===== INPUT FOCUS STATE =====

    document.querySelectorAll('.input, .textarea, .select').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement?.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            this.parentElement?.classList.remove('focused');
        });
    });

    // ===== CHECKBOX ANIMATIONS =====

    document.querySelectorAll('.checkbox input, .radio input').forEach(input => {
        input.addEventListener('change', function() {
            const label = this.closest('.checkbox, .radio');
            if (label) {
                label.style.animation = 'pulse 0.3s ease';
                setTimeout(() => {
                    label.style.animation = '';
                }, 300);
            }
        });
    });

    // ===== COPY TO CLIPBOARD =====

    document.querySelectorAll('[data-copy]').forEach(el => {
        el.addEventListener('click', function() {
            const text = this.getAttribute('data-copy');
            navigator.clipboard.writeText(text).then(() => {
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            });
        });
    });

    // ===== LAZY LOAD IMAGES =====

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ===== THEME TOGGLE (Optional - for dark mode) =====

    const themeToggle = document.querySelector('[data-theme-toggle]');
    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);

        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            setTheme(newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }

    // ===== KEYBOARD NAVIGATION =====

    document.addEventListener('keydown', function(e) {
        // Tab key navigation for focus management
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-nav');
    });

    // ===== ACCESSIBILITY HELPERS =====

    // Ensure all interactive elements are keyboard accessible
    document.querySelectorAll('[role="button"]').forEach(el => {
        if (!el.hasAttribute('tabindex')) {
            el.setAttribute('tabindex', '0');
        }

        el.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // ===== RESIZE OBSERVER FOR RESPONSIVE ADJUSTMENTS =====

    if ('ResizeObserver' in window) {
        const resizeObserver = new ResizeObserver((entries) => {
            entries.forEach((entry) => {
                const width = entry.contentRect.width;
                // Add responsive class adjustments if needed
                if (width < 576) {
                    entry.target.classList.add('is-mobile');
                    entry.target.classList.remove('is-tablet', 'is-desktop');
                } else if (width < 1024) {
                    entry.target.classList.add('is-tablet');
                    entry.target.classList.remove('is-mobile', 'is-desktop');
                } else {
                    entry.target.classList.add('is-desktop');
                    entry.target.classList.remove('is-mobile', 'is-tablet');
                }
            });
        });

        // Observe container if needed
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            resizeObserver.observe(mainContent);
        }
    }
});

// ===== RIPPLE ANIMATION CSS =====

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ===== EXPORT FOR MODULES =====

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Export functions if needed for testing
    };
}
