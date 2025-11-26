// Blog posts data
const blogPosts = [
    {
        id: 'getting-started-with-web-development',
        title: 'Getting Started with Web Development',
        excerpt: 'A comprehensive guide to beginning your journey in web development, covering essential technologies and best practices.',
        content: `
            <p>Web development is an exciting field that combines creativity with technical skills. Whether you're building personal projects or professional applications, understanding the fundamentals is crucial for success.</p>
            
            <h2>Essential Technologies</h2>
            <p>Modern web development relies on three core technologies:</p>
            <ul>
                <li><strong>HTML</strong> - The structure and content of your web pages</li>
                <li><strong>CSS</strong> - The styling and visual presentation</li>
                <li><strong>JavaScript</strong> - The interactivity and dynamic behavior</li>
            </ul>
            
            <h2>Getting Started</h2>
            <p>Begin by learning HTML fundamentals. Understanding semantic markup and document structure will provide a solid foundation. Next, dive into CSS to learn how to create beautiful, responsive designs. Finally, add JavaScript to bring your pages to life with interactivity.</p>
            
            <h2>Best Practices</h2>
            <p>As you progress, focus on writing clean, maintainable code. Learn about accessibility, performance optimization, and modern development tools. Remember that web development is constantly evolving, so stay curious and keep learning.</p>
            
            <h2>Resources</h2>
            <p>There are countless resources available for learning web development. Start with free online tutorials, then move to more comprehensive courses. Join developer communities, attend meetups, and build projects to reinforce your learning.</p>
        `,
        date: '2024-01-15',
        category: 'Tutorials',
        tags: ['web development', 'beginner', 'HTML', 'CSS', 'JavaScript'],
        author: 'John Doe',
        readTime: '5 min read'
    },
    {
        id: 'responsive-design-principles',
        title: 'Responsive Design Principles for Modern Websites',
        excerpt: 'Learn how to create websites that look great on any device using modern responsive design techniques.',
        content: `
            <p>In today's multi-device world, responsive design is no longer optional—it's essential. Users expect websites to work seamlessly across smartphones, tablets, and desktops.</p>
            
            <h2>What is Responsive Design?</h2>
            <p>Responsive design is an approach that makes web pages render well on a variety of devices and window sizes. It uses flexible grids, layouts, images, and CSS media queries to adapt to different screen sizes.</p>
            
            <h2>Key Principles</h2>
            <h3>Fluid Grids</h3>
            <p>Instead of fixed-width layouts, use relative units like percentages or viewport units. This allows your layout to scale proportionally with the viewport size.</p>
            
            <h3>Flexible Images</h3>
            <p>Images should scale within their containing elements. Use CSS properties like max-width: 100% to ensure images don't overflow their containers.</p>
            
            <h3>Media Queries</h3>
            <p>Media queries allow you to apply different CSS rules based on device characteristics like screen width, height, orientation, and resolution.</p>
            
            <h2>Mobile-First Approach</h2>
            <p>Start designing for mobile devices first, then progressively enhance the experience for larger screens. This approach ensures your core content and functionality work everywhere.</p>
            
            <h2>Testing and Tools</h2>
            <p>Test your responsive designs across different devices and browsers. Use browser developer tools, online testing platforms, and real devices to ensure a consistent experience.</p>
        `,
        date: '2024-01-10',
        category: 'Design',
        tags: ['responsive design', 'CSS', 'mobile-first', 'UX'],
        author: 'Jane Smith',
        readTime: '7 min read'
    },
    {
        id: 'javascript-best-practices',
        title: 'JavaScript Best Practices Every Developer Should Know',
        excerpt: 'Discover essential JavaScript best practices that will help you write cleaner, more maintainable code.',
        content: `
            <p>JavaScript is a powerful language, but with great power comes great responsibility. Following best practices will help you write code that's easier to maintain, debug, and scale.</p>
            
            <h2>Code Organization</h2>
            <h3>Use Modules</h3>
            <p>Organize your code into modules to improve maintainability and reusability. ES6 modules provide a clean way to structure your applications.</p>
            
            <h3>Consistent Naming Conventions</h3>
            <p>Use descriptive names for variables and functions. Follow JavaScript conventions: camelCase for variables and functions, PascalCase for classes and constructors.</p>
            
            <h2>Performance Optimization</h2>
            <h3>Minimize DOM Manipulation</h3>
            <p>DOM operations are expensive. Minimize direct DOM manipulation and use efficient techniques like document fragments or virtual DOM libraries when needed.</p>
            
            <h3>Debounce and Throttle</h3>
            <p>Use debouncing and throttling for event handlers that fire frequently, like scroll or resize events, to improve performance.</p>
            
            <h2>Error Handling</h2>
            <h3>Always Handle Errors</h3>
            <p>Implement proper error handling with try-catch blocks. Provide meaningful error messages and fallback behaviors.</p>
            
            <h3>Use Strict Mode</h3>
            <p>Enable strict mode to catch common coding mistakes and "unsafe" actions. It helps you write more secure and optimized JavaScript.</p>
            
            <h2>Modern JavaScript</h2>
            <p>Stay updated with modern JavaScript features like arrow functions, destructuring, async/await, and template literals. These features make your code more concise and readable.</p>
        `,
        date: '2024-01-05',
        category: 'JavaScript',
        tags: ['JavaScript', 'best practices', 'performance', 'ES6'],
        author: 'Mike Johnson',
        readTime: '6 min read'
    },
    {
        id: 'accessibility-guide',
        title: 'Web Accessibility: Making the Web Inclusive for Everyone',
        excerpt: 'Learn how to create accessible websites that work for all users, including those with disabilities.',
        content: `
            <p>Web accessibility ensures that websites are usable by everyone, regardless of their abilities or disabilities. It's not just about compliance—it's about creating an inclusive web experience.</p>
            
            <h2>Why Accessibility Matters</h2>
            <p>Over 1 billion people worldwide live with some form of disability. Making your website accessible isn't just the right thing to do; it also improves the user experience for everyone and can benefit your SEO.</p>
            
            <h2>Core Principles</h2>
            <p>Follow the WCAG (Web Content Accessibility Guidelines) four principles:</p>
            <ul>
                <li><strong>Perceivable</strong> - Information must be presentable in ways users can perceive</li>
                <li><strong>Operable</strong> - Interface components must be operable</li>
                <li><strong>Understandable</strong> - Information and UI operation must be understandable</li>
                <li><strong>Robust</strong> - Content must be robust enough for various assistive technologies</li>
            </ul>
            
            <h2>Key Techniques</h2>
            <h3>Semantic HTML</h3>
            <p>Use proper HTML5 semantic elements like header, nav, main, article, and footer. Provide proper heading structure and use elements for their intended purpose.</p>
            
            <h3>Alt Text for Images</h3>
            <p>Provide descriptive alt text for meaningful images. Use empty alt attributes for decorative images.</p>
            
            <h3>Keyboard Navigation</h3>
            <p>Ensure all interactive elements are keyboard accessible. Provide visible focus indicators and logical tab order.</p>
            
            <h3>ARIA Attributes</h3>
            <p>Use ARIA (Accessible Rich Internet Applications) attributes to enhance accessibility when semantic HTML isn't sufficient.</p>
            
            <h2>Testing Tools</h2>
            <p>Use tools like screen readers, keyboard-only navigation, color contrast checkers, and automated testing tools to validate your accessibility implementations.</p>
        `,
        date: '2023-12-28',
        category: 'Accessibility',
        tags: ['accessibility', 'WCAG', 'ARIA', 'inclusive design'],
        author: 'Sarah Williams',
        readTime: '8 min read'
    },
    {
        id: 'css-grid-vs-flexbox',
        title: 'CSS Grid vs Flexbox: When to Use Each',
        excerpt: 'Understanding the differences between CSS Grid and Flexbox and knowing when to use each layout system.',
        content: `
            <p>CSS Grid and Flexbox are both powerful layout systems, but they serve different purposes. Understanding when to use each one will help you create more efficient and maintainable layouts.</p>
            
            <h2>What is Flexbox?</h2>
            <p>Flexbox is a one-dimensional layout system designed for arranging items in rows or columns. It excels at distributing space and aligning items within a container.</p>
            
            <h2>What is CSS Grid?</h2>
            <p>CSS Grid is a two-dimensional layout system that can handle both rows and columns simultaneously. It's ideal for creating complex grid-based layouts.</p>
            
            <h2>When to Use Flexbox</h2>
            <ul>
                <li>Navigation bars and menus</li>
                <li>Aligning items in a row or column</li>
                <li>Centering content</li>
                <li>Distributing space between items</li>
                <li>Component-level layouts</li>
            </ul>
            
            <h2>When to Use CSS Grid</h2>
            <ul>
                <li>Overall page layout</li>
                <li>Complex grid systems</li>
                <li>Two-dimensional layouts</li>
                <li>Overlapping elements</li>
                <li>Responsive grid designs</li>
            </ul>
            
            <h2>Using Them Together</h2>
            <p>The best approach is often to use both together. Use CSS Grid for the main page layout and Flexbox for component-level layouts within grid items.</p>
            
            <h2>Browser Support</h2>
            <p>Both Flexbox and CSS Grid have excellent browser support in modern browsers. Always provide fallbacks for older browsers if needed.</p>
        `,
        date: '2023-12-20',
        category: 'CSS',
        tags: ['CSS', 'Grid', 'Flexbox', 'layout', 'responsive'],
        author: 'Tom Davis',
        readTime: '5 min read'
    }
];

// Function to get a post by ID
function getPostById(id) {
    return blogPosts.find(post => post.id === id);
}

// Function to get related posts
function getRelatedPosts(currentPost, limit = 3) {
    return blogPosts
        .filter(post => post.id !== currentPost.id)
        .filter(post => 
            post.category === currentPost.category || 
            post.tags.some(tag => currentPost.tags.includes(tag))
        )
        .slice(0, limit);
}

// Function to get previous and next posts
function getAdjacentPosts(currentPost) {
    const index = blogPosts.findIndex(post => post.id === currentPost.id);
    return {
        previous: index > 0 ? blogPosts[index - 1] : null,
        next: index < blogPosts.length - 1 ? blogPosts[index + 1] : null
    };
}