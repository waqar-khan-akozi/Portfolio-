// ==================== GitHub Configuration ====================
const GITHUB_USERNAME = 'waqarkhanakozi'; // Change this to your GitHub username
const GITHUB_API_URL = 'https://api.github.com/users';

// ==================== Project Modal System ====================
const projectModal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');

// Fetch and update GitHub links
async function fetchGitHubRepos() {
    try {
        const response = await fetch(`${GITHUB_API_URL}/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
        if (!response.ok) throw new Error('GitHub API Error');
        const repos = await response.json();
        
        // Map project names to GitHub repos
        projectsData.forEach(project => {
            const repoName = project.title
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^a-z0-9-]/g, '');
            
            const matchedRepo = repos.find(repo => 
                repo.name.toLowerCase().includes(repoName) ||
                repo.name.toLowerCase() === repoName
            );
            
            if (matchedRepo) {
                project.githubLink = matchedRepo.html_url;
                project.githubRepoUrl = matchedRepo.html_url;
                // Try to use GitHub Pages if available
                if (matchedRepo.has_pages) {
                    project.liveLink = `https://${GITHUB_USERNAME}.github.io/${matchedRepo.name}/`;
                }
            }
        });
    } catch (error) {
        console.log('GitHub API not available, using static links');
    }
}

// Initialize GitHub links
fetchGitHubRepos();

// Open project modal when clicking on project card
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        const project = projectsData[index];
        if (project) {
            openProjectModal(project);
        }
    });
});

function openProjectModal(project) {
    // Set modal content
    document.getElementById('modalIcon').innerHTML = `<i class="${project.icon}"></i>`;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.shortDescription;
    document.getElementById('modalDetails').textContent = project.fullDescription;

    // Add technologies
    const techContainer = document.getElementById('modalTechs');
    techContainer.innerHTML = '';
    project.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = tech;
        techContainer.appendChild(tag);
    });

    // Add features
    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = '';
    project.features.forEach(feature => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-check-circle"></i> ${feature}`;
        featuresList.appendChild(li);
    });

    // Add links
    const linksContainer = document.getElementById('modalLinks');
    linksContainer.innerHTML = '';
    
    const liveLink = document.createElement('a');
    liveLink.href = project.liveLink;
    liveLink.className = 'project-link';
    liveLink.innerHTML = '<i class="fas fa-external-link-alt"></i> Live Demo';
    
    const githubLink = document.createElement('a');
    githubLink.href = project.githubLink;
    githubLink.className = 'project-link';
    githubLink.innerHTML = '<i class="fab fa-github"></i> Source Code';
    
    linksContainer.appendChild(liveLink);
    linksContainer.appendChild(githubLink);

    // Show modal
    projectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Close modal on button click
modalClose.addEventListener('click', closeProjectModal);

// Close modal on background click
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        closeProjectModal();
    }
});

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !projectModal.classList.contains('hidden')) {
        closeProjectModal();
    }
});

// ==================== Mobile Menu Toggle ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ==================== Interactive Button Effects ==================== 
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.letterSpacing = '2px';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.letterSpacing = '1px';
    });
    
    button.addEventListener('mousedown', function() {
        this.style.filter = 'brightness(0.9)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.filter = 'brightness(1)';
    });
});

// ==================== Smooth Scrolling ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== Scroll Animations ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all skill and project cards
document.querySelectorAll('.skill-card, .project-card').forEach(el => {
    observer.observe(el);
});

// ==================== EmailJS Setup ==================== 
emailjs.init('YOUR_PUBLIC_KEY_HERE'); // Replace with your EmailJS Public Key

// ==================== Contact Form Handling ==================== 
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const subject = contactForm.querySelectorAll('input')[2].value;
    const message = contactForm.querySelector('textarea').value;

    // Validate form
    if (!name || !email || !message) {
        showNotification('Please fill in all required fields!', 'error');
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }

    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Send email via EmailJS
    emailjs.send(
        'SERVICE_ID_HERE',        // Replace with your EmailJS Service ID
        'TEMPLATE_ID_HERE',       // Replace with your EmailJS Template ID
        {
            to_email: 'waqarkhanakozi@gmail.com',
            from_name: name,
            from_email: email,
            subject: subject || 'New Message from Portfolio',
            message: message
        }
    )
    .then((response) => {
        showNotification('✅ Message sent successfully! Thank you for reaching out!', 'success');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    })
    .catch((error) => {
        console.error('EmailJS Error:', error);
        showNotification('❌ Error sending message. Please try again or contact via WhatsApp.', 'error');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
});

// ==================== Form Input Focus Effects ==================== 
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.01)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// ==================== Notification System ==================== 
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ==================== Active Navigation Link ==================== 
window.addEventListener('scroll', () => {
    let current = '';

    // Check which section is in view
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== Card Click Feedback ==================== 
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transition = 'none';
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transition = 'var(--transition)';
            this.style.transform = '';
        }, 100);
    });
});

// ==================== Number Counter Animation ==================== 
const countElements = document.querySelectorAll('.count-number');

const runCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const increment = target / 100;
    let current = 0;

    const updateCount = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current);
            setTimeout(updateCount, 50);
        } else {
            element.textContent = target;
        }
    };

    updateCount();
};

// Trigger counter animation when element is in view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

countElements.forEach(el => counterObserver.observe(el));

// ==================== Dark Mode Toggle (Optional) ==================== 
const darkModeToggle = () => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    const newMode = !isDarkMode;
    localStorage.setItem('darkMode', newMode);
    
    if (newMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
};

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ==================== Scroll to Top Button ==================== 
const scrollToTopButton = document.createElement('button');
scrollToTopButton.className = 'scroll-to-top';
scrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #6c5ce7, #a29bfe);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    justify-content: center;
    align-items: center;
    font-size: 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    z-index: 999;
`;

document.body.appendChild(scrollToTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopButton.style.display = 'flex';
    } else {
        scrollToTopButton.style.display = 'none';
    }
});

scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Parallax Effect ==================== 
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(element => {
        const scrollPosition = window.scrollY;
        const elementOffset = element.offsetTop;
        const distance = scrollPosition - elementOffset;
        const parallaxValue = distance * 0.5;
        element.style.transform = `translateY(${parallaxValue}px)`;
    });
});

// ==================== Tooltip Initialization ==================== 
document.querySelectorAll('[title]').forEach(element => {
    element.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = e.target.getAttribute('title');
        tooltip.style.cssText = `
            position: absolute;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 12px;
            white-space: nowrap;
            pointer-events: none;
            z-index: 1000;
        `;
        document.body.appendChild(tooltip);

        const rect = e.target.getBoundingClientRect();
        tooltip.style.left = rect.left + 'px';
        tooltip.style.top = (rect.top - tooltip.clientHeight - 5) + 'px';

        const timeout = setTimeout(() => {
            tooltip.remove();
        }, 3000);

        element.addEventListener('mouseleave', () => {
            clearTimeout(timeout);
            tooltip.remove();
        });
    });
});

// ==================== Page Load Animation ==================== 
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== Keyboard Navigation ==================== 
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape key
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
    }

    // Navigate sections with arrow keys
    if (e.key === 'ArrowDown') {
        const sections = document.querySelectorAll('section[id]');
        let currentIndex = Array.from(sections).findIndex(
            section => section.offsetTop <= window.scrollY
        );
        if (currentIndex < sections.length - 1) {
            sections[currentIndex + 1].scrollIntoView({ behavior: 'smooth' });
        }
    }

    if (e.key === 'ArrowUp') {
        const sections = document.querySelectorAll('section[id]');
        let currentIndex = Array.from(sections).findIndex(
            section => section.offsetTop <= window.scrollY
        );
        if (currentIndex > 0) {
            sections[currentIndex - 1].scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ==================== Performance: Lazy Loading ==================== 
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== Console Message ==================== 
console.log('%c Welcome to Muhammad Waqar\'s Portfolio! ', 'background: linear-gradient(135deg, #667eea, #764ba2); color: white; font-size: 16px; padding: 10px 20px; border-radius: 5px;');
console.log('%c Frontend Developer from Pakistan ', 'color: #667eea; font-size: 14px; font-weight: bold;');
console.log('%c Email: waqarkhanakozi@gmail.com', 'color: #764ba2; font-size: 12px;');
