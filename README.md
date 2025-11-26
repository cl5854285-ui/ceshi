# Blog Homepage - Listing UX

A modern, responsive blog homepage displaying blog posts in a card/grid design with advanced filtering, search, and pagination capabilities.

## Features

### 📋 Core Features
- **Blog Post Cards**: Display blog posts in a responsive grid layout with title, excerpt, date, category, and tags
- **Client-Side Search**: Search posts by title or excerpt with real-time filtering
- **Category Filtering**: Filter posts by category using a dropdown menu
- **Tag Filtering**: Multi-select tag filtering with visual chip components
- **Active Filter States**: Clear visual display of all active filters with easy removal
- **Pagination**: Navigate through posts with page controls and smooth scrolling
- **Empty State**: User-friendly messaging when no posts match the applied filters
- **Result Count**: Display number of posts matching current filters

### 🎨 Design
- **Responsive Grid Layout**: Automatically adjusts from 1-3 columns based on screen size
- **Smooth Interactions**: CSS transitions and hover effects for enhanced UX
- **Mobile-First Design**: Optimized for all device sizes (480px, 768px, and desktop)
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation support
- **Modern Styling**: Clean, professional design with a focused color scheme

### ♿ Accessibility
- ARIA labels on interactive elements
- Keyboard navigation support (Tab, Enter, Space)
- Focus states on all interactive elements
- Semantic HTML structure
- Reduced motion preferences support
- High contrast mode support
- Screen reader friendly

## Project Structure

```
.
├── index.html          # Main HTML markup
├── styles.css          # All styling and responsive design
├── app.js              # Main JavaScript application logic
├── data.js             # Sample blog posts data
└── README.md           # This file
```

## How It Works

### JavaScript Architecture

The application is built around the `BlogListingApp` class which manages:

1. **State Management**
   - `allPosts`: Original unfiltered posts array
   - `filteredPosts`: Posts after applying all filters
   - `activeFilters`: Current filter state (search, category, tags)
   - `currentPage`: Current pagination page

2. **Core Methods**
   - `init()`: Initialize the app and populate filters
   - `populateCategories()`: Build category dropdown from post data
   - `populateTags()`: Build tag chips from post data
   - `attachEventListeners()`: Set up event handlers
   - `toggleTag()`: Add/remove tag from active filters
   - `applyFilters()`: Filter posts based on active filters
   - `render()`: Update the UI with filtered posts
   - `renderPosts()`: Create and display post cards
   - `renderPagination()`: Build pagination controls
   - `createPostCard()`: Generate individual post card HTML

3. **Filter Logic**
   - **Search**: Case-insensitive search in title and excerpt
   - **Category**: Exact match filter
   - **Tags**: Any tag match (OR logic) - posts with any selected tag are shown
   - All filters work together (AND logic between filter types)

### Sample Data

The `data.js` file contains 10 sample blog posts with the following structure:

```javascript
{
    id: number,
    title: string,
    excerpt: string,
    content: string,
    date: "YYYY-MM-DD",
    category: string,
    tags: string[]
}
```

## Usage

1. **Open the application**: Open `index.html` in a web browser
2. **Search**: Type in the search box to find posts by title or excerpt
3. **Filter by Category**: Select a category from the dropdown
4. **Filter by Tags**: Click tag chips to select/deselect tags
5. **Clear Filters**: Click the × button on any active filter badge
6. **Navigate**: Use pagination controls to browse through posts

## Customization

### Adding More Posts

Edit `data.js` and add more objects to the `blogPosts` array:

```javascript
{
    id: 11,
    title: "Your Post Title",
    excerpt: "Your post excerpt...",
    content: "Full post content...",
    date: "2024-01-20",
    category: "Your Category",
    tags: ["tag1", "tag2", "tag3"]
}
```

### Changing Styling

All CSS variables are defined at the root of `styles.css`:

```css
:root {
    --primary-color: #0066cc;
    --text-dark: #1a202c;
    --border-color: #e2e8f0;
    /* ... other variables */
}
```

### Adjusting Posts Per Page

In `app.js`, modify the `postsPerPage` property:

```javascript
this.postsPerPage = 10;  // Change this value
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Considerations

- **Client-side filtering**: All filtering happens in the browser (suitable for up to a few hundred posts)
- **Lazy loading placeholder**: Ready to be extended with API integration
- **Smooth animations**: Uses CSS transitions for 60fps performance
- **Pagination**: Displays 10 posts per page to keep DOM lightweight

## Future Enhancements

- **API Integration**: Replace static data with API calls
- **Sorting**: Add post sorting (by date, title, popularity)
- **Advanced Search**: Full-text search across all fields
- **Infinite Scroll**: Replace pagination with infinite scroll
- **Favorites**: Save favorite posts to local storage
- **Comments**: Add comment system
- **Related Posts**: Show related posts on detail page
- **Social Sharing**: Add social media share buttons

## Development

This is a vanilla JavaScript project with no build tools required. Simply open `index.html` in a browser to run.

For development:
- Edit HTML in `index.html`
- Update styling in `styles.css`
- Modify logic in `app.js`
- Add/update posts in `data.js`
- No build step needed

## License

MIT
