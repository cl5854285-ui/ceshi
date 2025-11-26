# Portfolio Website

A modern, accessible portfolio website featuring About and Contact pages with reusable components.

## Features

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
- **Header/Navigation**: Consistent across all pages with active state indicators
- **Footer**: Site-wide footer with quick links and social media
- **Cards**: Reusable card components with hover effects
- **Icon Rows**: Flexible icon display components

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

## File Structure

```
├── index.html              # Home page
├── about.html              # About page with biography
├── contact.html            # Contact page with form
├── styles.css              # Main stylesheet
├── form-validation.js      # Client-side form validation
└── README.md              # Documentation
```

## Usage

Simply open any HTML file in a web browser. No build process required.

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
