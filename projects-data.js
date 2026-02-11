// All Projects Data
const projectsData = [
    {
        id: 1,
        title: 'E-Commerce Website',
        icon: 'fas fa-globe',
        shortDescription: 'A fully responsive e-commerce platform with product showcase, shopping cart, and checkout functionality built with HTML, CSS, and JavaScript.',
        fullDescription: 'This comprehensive e-commerce website is designed to provide customers with a seamless shopping experience. It features a modern, responsive design that works perfectly on all devices and screen sizes.',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        features: [
            'Fully responsive design for mobile, tablet, and desktop',
            'Product catalog with filtering and search functionality',
            'Shopping cart with add, remove, and update features',
            'Checkout process with order summary',
            'Customer reviews and ratings system',
            'Secure payment integration ready',
            'User authentication and profile management'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/ecommerce-website/',
        githubLink: 'https://github.com/waqarkhanakozi/ecommerce-website'
    },
    {
        id: 2,
        title: 'Weather App',
        icon: 'fas fa-weather-cloud',
        shortDescription: 'A weather application that fetches real-time weather data using API integration. Features location search and detailed weather information.',
        fullDescription: 'This weather application provides real-time weather information using OpenWeatherMap API. Users can search for any location and get detailed weather forecasts, current conditions, and historical data.',
        technologies: ['JavaScript', 'API', 'Responsive'],
        features: [
            'Real-time weather data from OpenWeatherMap API',
            'Search by city name or use geolocation',
            'Detailed weather information including temperature, humidity, wind speed',
            '5-day weather forecast with visual indicators',
            'Temperature unit toggle (Celsius/Fahrenheit)',
            'Weather alerts and warnings',
            'Responsive design with dark mode support'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/weather-app/',
        githubLink: 'https://github.com/waqarkhanakozi/weather-app'
    },
    {
        id: 3,
        title: 'Todo List App',
        icon: 'fas fa-tasks',
        shortDescription: 'An interactive todo list application with add, edit, delete, and filter functionalities. Data persists using browser localStorage.',
        fullDescription: 'A fully functional todo list application with local data persistence. Users can create, edit, delete, and organize their tasks with categories and priority levels.',
        technologies: ['JavaScript', 'LocalStorage', 'DOM'],
        features: [
            'Add, edit, and delete tasks easily',
            'Mark tasks as complete/incomplete',
            'Filter tasks by status (all, active, completed)',
            'Persistent storage using localStorage',
            'Priority levels for tasks',
            'Category organization',
            'Keyboard shortcuts for power users',
            'Task due date management'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/todo-list-app/',
        githubLink: 'https://github.com/waqarkhanakozi/todo-list-app'
    },
    {
        id: 4,
        title: 'Movie Database',
        icon: 'fas fa-film',
        shortDescription: 'A movie search application that integrates with The Movie Database API. Users can search, filter, and view detailed movie information.',
        fullDescription: 'This movie database application allows users to search and explore thousands of movies. It provides detailed information including cast, crew, ratings, reviews, and recommendations.',
        technologies: ['API', 'JavaScript', 'CSS Grid'],
        features: [
            'Search movies by title, actor, or director',
            'View detailed movie information',
            'See cast and crew information',
            'Read user reviews and ratings',
            'Get movie recommendations',
            'Sort by rating, release date, or popularity',
            'Save favorite movies to watchlist',
            'Responsive grid layout'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/movie-database/',
        githubLink: 'https://github.com/waqarkhanakozi/movie-database'
    },
    {
        id: 5,
        title: 'Calculator App',
        icon: 'fas fa-calculator',
        shortDescription: 'A fully functional calculator with basic arithmetic operations, clear function, and decimal support. Features a modern, intuitive interface.',
        fullDescription: 'A modern, user-friendly calculator application built with vanilla JavaScript. It supports all basic arithmetic operations and features a clean, intuitive interface.',
        technologies: ['JavaScript', 'HTML/CSS', 'UI'],
        features: [
            'Basic arithmetic operations (+, -, *, /)',
            'Decimal number support',
            'Clear and backspace functions',
            'Keyboard support for inputs',
            'Modern, responsive UI design',
            'Calculation history',
            'Error handling for invalid operations',
            'Quick access percentage calculations'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/calculator-app/',
        githubLink: 'https://github.com/waqarkhanakozi/calculator-app'
    },
    {
        id: 6,
        title: 'Image Gallery',
        icon: 'fas fa-image',
        shortDescription: 'A responsive image gallery with lightbox functionality, image filtering, and smooth animations. Fully customizable and easy to use.',
        fullDescription: 'A beautiful and responsive image gallery with advanced features. It includes lightbox functionality for full-screen viewing, image filtering, and smooth CSS animations.',
        technologies: ['CSS', 'JavaScript', 'Animations'],
        features: [
            'Responsive grid layout',
            'Lightbox modal for full-screen viewing',
            'Image filtering by category',
            'Smooth CSS animations and transitions',
            'Keyboard navigation support',
            'Touch gesture support for mobile',
            'Image lazy loading',
            'Share and download options'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/image-gallery/',
        githubLink: 'https://github.com/waqarkhanakozi/image-gallery'
    },
    {
        id: 7,
        title: 'Personal Portfolio',
        icon: 'fas fa-folder-open',
        shortDescription: 'A modern, responsive personal portfolio website showcasing projects, blog posts, and contact integration.',
        fullDescription: 'A professional portfolio website designed to showcase your work and skills. It includes sections for projects, skills, about, and contact information with smooth scrolling and animations.',
        technologies: ['HTML', 'CSS', 'Responsive'],
        features: [
            'Responsive design for all devices',
            'Smooth scrolling navigation',
            'Project showcase with filtering',
            'About section with skills visualization',
            'Contact form integration',
            'Social media links',
            'Blog section ready',
            'Search functionality'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/portfolio/',
        githubLink: 'https://github.com/waqarkhanakozi/portfolio'
    },
    {
        id: 8,
        title: 'Blog Platform',
        icon: 'fas fa-blog',
        shortDescription: 'A lightweight blog platform with markdown support, tagging, and responsive article layouts.',
        fullDescription: 'A clean and simple blog platform that supports markdown formatting. Users can create, edit, and publish articles with tags and categories.',
        technologies: ['Markdown', 'HTML', 'CSS'],
        features: [
            'Markdown support for articles',
            'Article tagging and categorization',
            'Search functionality',
            'Comment system',
            'Author profiles',
            'Article timestamps',
            'Social sharing buttons',
            'Mobile-responsive layout'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/blog-platform/',
        githubLink: 'https://github.com/waqarkhanakozi/blog-platform'
    },
    {
        id: 9,
        title: 'Real-time Chat App',
        icon: 'fas fa-comments',
        shortDescription: 'A real-time chat application prototype demonstrating WebSocket-based messaging and presence indicators.',
        fullDescription: 'A real-time chat application built with WebSockets. It demonstrates live messaging, user presence indicators, and online/offline status tracking.',
        technologies: ['WebSockets', 'JavaScript', 'Realtime'],
        features: [
            'Real-time message delivery',
            'User presence indicators',
            'Online/offline status',
            'Private messaging',
            'Group chat support',
            'Message history',
            'Typing indicators',
            'Emoji and media support'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/chat-app/',
        githubLink: 'https://github.com/waqarkhanakozi/chat-app'
    },
    {
        id: 10,
        title: 'Notes App',
        icon: 'fas fa-sticky-note',
        shortDescription: 'A small notes application with tagging, search, and localStorage persistence for offline use.',
        fullDescription: 'A simple yet powerful notes application with local storage. Users can create, organize, and search notes with tags and categories.',
        technologies: ['LocalStorage', 'JavaScript', 'UI'],
        features: [
            'Create and organize notes',
            'Tag-based organization',
            'Search and filter notes',
            'Offline functionality with localStorage',
            'Rich text editing',
            'Note color coding',
            'Export notes functionality',
            'Dark mode support'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/notes-app/',
        githubLink: 'https://github.com/waqarkhanakozi/notes-app'
    },
    {
        id: 11,
        title: 'Restaurant Landing',
        icon: 'fas fa-utensils',
        shortDescription: 'A stylish restaurant landing page with menu sections, reservation CTA, and responsive imagery.',
        fullDescription: 'A modern and attractive landing page for a restaurant. It showcases the menu, location, and allows for table reservations with a professional design.',
        technologies: ['Design', 'CSS', 'Responsive'],
        features: [
            'Responsive design for all devices',
            'Menu showcase with food images',
            'Reservation booking system',
            'Restaurant location map',
            'Customer testimonials',
            'Photo gallery',
            'Contact information',
            'Social media integration'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/restaurant-landing/',
        githubLink: 'https://github.com/waqarkhanakozi/restaurant-landing'
    },
    {
        id: 12,
        title: 'CSS Animations Demo',
        icon: 'fas fa-magic',
        shortDescription: 'A collection of small UI experiments showcasing advanced CSS animations and micro-interactions.',
        fullDescription: 'A showcase of advanced CSS animations and micro-interactions. Perfect for learning animation techniques and UI design patterns.',
        technologies: ['CSS', 'Animations', 'UI'],
        features: [
            'Advanced CSS keyframe animations',
            'Smooth transitions and transforms',
            'Hover effects and interactions',
            'Loading animations',
            'Button animations',
            'Menu animations',
            'Parallax effects',
            'Responsive design with animations'
        ],
        liveLink: 'https://waqarkhanakozi.github.io/css-animations-demo/',
        githubLink: 'https://github.com/waqarkhanakozi/css-animations-demo'
    }
];
