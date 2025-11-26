# Portfolio Website

A modern, accessible portfolio website featuring About, Contact, and Blog pages with reusable components.

## Features

### Blog System (`post.html`)
- **Post Detail Page**: Dynamic blog post rendering with query parameter routing (e.g., `post.html?id=slug`)
- **Hero Banner**: Eye-catching header with post title and metadata
- **Post Metadata**: Display of publication date, category, tags, and reading time
- **Share Buttons**: Social media sharing (Twitter, Facebook, LinkedIn) and copy link functionality
- **Full Content Rendering**: Rich HTML content with proper typography and styling
- **Navigation**: Previous/next post navigation with smooth transitions
- **Related Posts**: Intelligent related posts based on category and tags
- **Error Handling**: Graceful handling of invalid or missing post IDs
- **Table of Contents**: Auto-generated navigation for long-form content
- **Author Information**: Sidebar with author details and avatar
- **Responsive Design**: Mobile-optimized layout with sidebar repositioning

### Home Page (`index.html`)
- **Blog Preview**: Latest blog posts displayed on the homepage
- **Quick Navigation**: Easy access to blog content from the main page

### About Page (`about.html`)
- **Biography Section**: Introduction with profile image and personal narrative
- **Skills Cards**: Reusable card components showcasing expertise in Frontend, Backend, and Design
- **Professional Timeline**: Career journey visualization with timeline component
- **Hobbies Section**: Icon row components displaying personal interests

### Contact Page (`contact.html`)
- **Contact Form**: Client-side validated form with name, email, and message fields
- **Form Validation**: Real-time validation with clear error states and success feedback
- **Contact Information**: Email, location, and social media links
- **Location Map**: Placeholder for map integration

### Shared Components
- **Header/Navigation**: Consistent across all pages with active state indicators and blog navigation
- **Footer**: Site-wide footer with quick links and social media
- **Cards**: Reusable card components with hover effects
- **Icon Rows**: Flexible icon display components

## Blog Data Structure

The blog system uses a JavaScript data file (`blog-data.js`) with the following structure:

```javascript
{
    id: 'unique-post-slug',
    title: 'Post Title',
    excerpt: 'Brief description',
    content: 'Full HTML content',
    date: 'YYYY-MM-DD',
    category: 'Category Name',
    tags: ['tag1', 'tag2', 'tag3'],
    author: 'Author Name',
    readTime: 'X min read'
}
```

## URL Structure

- **Homepage**: `index.html`
- **Blog Post**: `post.html?id=post-slug`
- **About**: `about.html`
- **Contact**: `contact.html`

## Accessibility Features

- **Semantic HTML**: Proper use of semantic elements (header, nav, main, section, article, footer)
- **ARIA Labels**: Screen reader support with appropriate ARIA attributes
- **Focus States**: Clear visible focus indicators for keyboard navigation
- **Form Accessibility**: 
  - Required field indicators
  - Error messages with `role="alert"`
  - `aria-invalid` states for form validation
  - `aria-describedby` for error associations
- **Color Contrast**: WCAG AA compliant color combinations
- **Responsive Design**: Mobile-friendly layouts
- **Reduced Motion**: Respects `prefers-reduced-motion` setting
- **High Contrast Mode**: Supports `prefers-contrast: high`
- **Skip Links**: Quick navigation to main content for screen readers

## File Structure

```
├── index.html              # Home page with blog preview
├── about.html              # About page with biography
├── contact.html            # Contact page with form
├── post.html               # Blog post detail page
├── blog-data.js            # Blog posts data and utility functions
├── styles.css              # Main stylesheet
├── form-validation.js      # Client-side form validation
└── README.md              # Documentation
```

## Usage

Simply open any HTML file in a web browser. For blog posts, use the format:
`post.html?id=post-slug`

Example URLs:
- `post.html?id=getting-started-with-web-development`
- `post.html?id=responsive-design-principles`
- `post.html?id=javascript-best-practices`

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design works on mobile and desktop
- Graceful degradation for older browsers

## Customization

### Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --text-dark: #1a202c;
    /* ... more variables */
}
```

### Content
- Update text content directly in HTML files
- Replace placeholder images with actual images
- Modify social media links in the footer
- Add new blog posts by updating `blog-data.js`

### Adding New Blog Posts
1. Add a new post object to the `blogPosts` array in `blog-data.js`
2. Ensure the `id` is URL-friendly (lowercase, hyphens instead of spaces)
3. Use HTML format for the `content` field
4. The post will automatically be available at `post.html?id=your-post-id`

## Form Validation

The contact form includes client-side validation:
- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Message**: Required, minimum 10 characters

Validation triggers on:
- Field blur (leaving the field)
- Input (after initial error display)
- Form submission

## License

MIT License - feel free to use for your own projects.
