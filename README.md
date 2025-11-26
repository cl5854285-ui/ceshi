# Global Styling & Responsive Design System

A comprehensive CSS design system with mobile-first responsive layouts, component library, and accessible micro-interactions.

## Overview

This design system provides a complete foundation for building consistent, accessible, and responsive web interfaces. It includes:

- **Color Palette**: Carefully curated colors with accessibility standards
- **Typography System**: Modular scale typography with semantic sizing
- **Spacing System**: 8px base unit spacing scale
- **Component Library**: Reusable buttons, cards, forms, navigation, and more
- **Responsive Layouts**: Mobile-first approach with flexible grid and layout systems
- **Micro-interactions**: Smooth transitions, hover states, and interactive feedback
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support

## Directory Structure

```
project/
├── index.html              # Homepage showcase
├── colors.html             # Color palette documentation
├── components.html         # Component library showcase
├── typography.html         # Typography system documentation
├── spacing.html            # Spacing & layout system documentation
├── styles/
│   ├── reset.css          # CSS reset and base styles
│   ├── variables.css      # CSS custom properties (design tokens)
│   ├── typography.css     # Typography styles and utilities
│   ├── components.css     # Component styles (buttons, cards, forms, etc.)
│   ├── layout.css         # Layout utilities and grid system
│   └── utilities.css      # Utility classes for common patterns
├── scripts/
│   └── main.js            # JavaScript for interactions and micro-interactions
├── README.md              # This file
└── .gitignore            # Git ignore file
```

## CSS Variables (Design Tokens)

All design values are defined as CSS custom properties in `styles/variables.css`:

### Color System

```css
/* Primary Colors */
--color-primary: #2563eb;
--color-primary-dark: #1e40af;
--color-primary-light: #3b82f6;
--color-primary-lighter: #dbeafe;

/* Secondary Colors */
--color-secondary: #8b5cf6;

/* Status Colors */
--color-success: #10b981;
--color-warning: #f59e0b;
--color-danger: #ef4444;
--color-info: #3b82f6;
```

### Typography

```css
/* Font Families */
--font-family-base: -apple-system, BlinkMacSystemFont, 'Segoe UI', ...;
--font-family-mono: 'Courier New', Courier, monospace;

/* Font Weights */
--font-weight-light: 300;
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;

/* Font Sizes (Modular Scale 1.125) */
--font-size-xs: 0.75rem;    /* 12px */
--font-size-sm: 0.875rem;   /* 14px */
--font-size-base: 1rem;     /* 16px */
--font-size-lg: 1.125rem;   /* 18px */
--font-size-xl: 1.25rem;    /* 20px */
--font-size-2xl: 1.5rem;    /* 24px */
--font-size-3xl: 1.875rem;  /* 30px */
--font-size-4xl: 2.25rem;   /* 36px */
--font-size-5xl: 2.813rem;  /* 45px */
```

### Spacing (8px Base Unit)

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
```

### Other Design Tokens

- **Border Radius**: `--radius-sm` through `--radius-2xl`
- **Shadows**: `--shadow-sm` through `--shadow-2xl`
- **Transitions**: `--transition-fast`, `--transition-base`, `--transition-slow`
- **Z-Index**: Scale from dropdown to tooltip levels

## Responsive Breakpoints

Mobile-first approach with these breakpoints:

| Breakpoint | Size | Use Case |
|-----------|------|----------|
| Small | 360px - 576px | Mobile devices |
| Mobile | 576px | Mobile breakpoint |
| Tablet | 768px | Tablet devices |
| Large | 1024px | Large tablets |
| Desktop | 1200px | Desktop screens |
| 2XL | 1400px | Large desktops |

Container widths scale from 100% on mobile to 1320px max on large desktops.

## Components

### Buttons

```html
<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-secondary">Secondary Button</button>
<button class="btn btn-outline">Outline Button</button>

<!-- Sizes -->
<button class="btn btn-sm btn-primary">Small</button>
<button class="btn btn-lg btn-primary">Large</button>
```

### Cards

```html
<div class="card">
    <div class="card-header">
        <h3>Card Title</h3>
    </div>
    <p>Card content goes here.</p>
    <a href="#" class="card-link">Learn more →</a>
</div>
```

### Forms

```html
<div class="form-group">
    <label class="form-label" for="input">Label</label>
    <input type="text" id="input" class="input" placeholder="Placeholder">
    <small class="form-hint">Helper text</small>
</div>

<label class="checkbox">
    <input type="checkbox">
    <span>Checkbox label</span>
</label>
```

### Navigation

```html
<nav class="navbar">
    <div class="navbar-container">
        <div class="navbar-brand">
            <a href="#" class="logo">Logo</a>
        </div>
        <button class="navbar-toggle" id="navbarToggle">
            <span class="hamburger"></span>
        </button>
        <ul class="navbar-menu" id="navbarMenu">
            <li><a href="#" class="nav-link">Link</a></li>
        </ul>
    </div>
</nav>
```

The navigation includes a mobile hamburger menu that toggles on smaller screens.

## Layout System

### Grid

```html
<!-- 3-column responsive grid -->
<div class="grid grid-3">
    <div>Column 1</div>
    <div>Column 2</div>
    <div>Column 3</div>
</div>

<!-- Auto-responsive grid (min 250px per item) -->
<div class="grid grid-auto">
    <!-- Items wrap automatically -->
</div>
```

### Flexbox

```html
<div class="flex gap-4">
    <div>Item 1</div>
    <div>Item 2</div>
</div>

<div class="flex-center">Centered content</div>
<div class="flex-between">Spaced content</div>
```

### Container

```html
<div class="container">
    <!-- Max-width container with responsive padding -->
</div>
```

## Utility Classes

### Common Utilities

- **Margin**: `m-1` to `m-20`, `mt-4`, `mb-4`, `ml-4`, `mr-4`
- **Padding**: `p-1` to `p-12`, `pt-4`, `pb-4`, `pl-4`, `pr-4`
- **Display**: `block`, `inline`, `flex`, `grid`, `hidden`
- **Width**: `w-full`, `w-1/2`, `max-w-md`, etc.
- **Shadows**: `shadow-sm` to `shadow-2xl`
- **Rounded**: `rounded`, `rounded-lg`, `rounded-xl`, `rounded-full`
- **Colors**: `text-primary`, `bg-primary`, `border-primary`
- **Opacity**: `opacity-0` to `opacity-100`

## Micro-interactions

### Included Interactions

1. **Button Ripple Effect**: Click feedback with ripple animation
2. **Hover States**: Elevated shadow and color changes on hover
3. **Focus States**: Visible focus indicators for keyboard navigation
4. **Smooth Transitions**: All interactive elements use smooth CSS transitions
5. **Form Validation**: Visual feedback for form errors
6. **Mobile Menu**: Smooth slide-out menu with backdrop
7. **Scroll Animations**: Cards and elements fade in on scroll
8. **Loading States**: Pulse animations for loading indicators

### JavaScript Features

- Mobile menu toggle with keyboard support (ESC to close)
- Active navigation link highlighting
- Form validation with visual feedback
- Intersection Observer for scroll animations
- Accessibility enhancements (keyboard navigation, focus management)

## Accessibility Features

- **WCAG AA Compliant**: Color contrast ratios meet minimum standards
- **Semantic HTML**: Proper heading hierarchy and semantic elements
- **ARIA Labels**: Forms, buttons, and interactive elements have proper ARIA labels
- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Focus Management**: Clear focus indicators for keyboard users
- **Screen Reader Support**: Semantic structure and alt text for images
- **Skip Links**: Users can skip to main content

## Dark Mode Support

The design system includes optional dark mode support via CSS media queries:

```css
@media (prefers-color-scheme: dark) {
    :root {
        --color-background: #1f2937;
        --color-text-primary: #f9fafb;
        /* ... other dark mode colors */
    }
}
```

## Getting Started

1. Link all CSS files in the HTML `<head>`:
   ```html
   <link rel="stylesheet" href="styles/reset.css">
   <link rel="stylesheet" href="styles/variables.css">
   <link rel="stylesheet" href="styles/typography.css">
   <link rel="stylesheet" href="styles/components.css">
   <link rel="stylesheet" href="styles/layout.css">
   <link rel="stylesheet" href="styles/utilities.css">
   ```

2. Include the JavaScript for interactive features:
   ```html
   <script src="scripts/main.js"></script>
   ```

3. Use semantic HTML with component classes:
   ```html
   <button class="btn btn-primary">Click me</button>
   ```

## Development Notes

### Mobile-First Approach

- Base styles apply to mobile
- Media queries progressively enhance for larger screens
- Use `@media (min-width: ...)` to add features
- Test on multiple devices and orientations

### Best Practices

- Always use CSS variables for values
- Maintain consistent spacing with the 8px scale
- Keep component HTML semantic
- Test focus and keyboard navigation
- Verify color contrast with accessibility tools
- Test on real devices, not just browsers

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- CSS Custom Properties (CSS Variables) required
- Modern JavaScript features (ES6+)

## Performance Considerations

- Minimal CSS (no frameworks)
- Optimized specificity and cascading
- No unused CSS bloat
- Hardware-accelerated transitions
- Lazy loading for images with `loading="lazy"`

## Pages Included

- **index.html**: Home showcase with feature overview
- **colors.html**: Complete color palette with usage guidelines
- **components.html**: Component library with examples
- **typography.html**: Typography system documentation
- **spacing.html**: Spacing and layout system documentation

Each page demonstrates responsive behavior across all breakpoints and includes interactive examples.

## Notes

- All pages use the same design system and respond to breakpoints
- Navigation menu collapses to mobile hamburger at 768px
- Content remains readable and visually cohesive at all sizes
- Hover/focus states enhanced with micro-interactions
- Dark mode support via system preferences

## License

This design system is provided as-is for use in your projects.

---

**Version**: 1.0  
**Last Updated**: 2024
