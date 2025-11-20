// Dark Mode Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light-mode';
body.className = currentTheme;

// Function to toggle theme
function toggleTheme() {
    if (body.classList.contains('light-mode')) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark-mode');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light-mode');
    }
}

// Add click event to theme toggle button
if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        toggleTheme();
        
        // Add animation feedback
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}

// Smooth scrolling for navigation links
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

// Contact Button Click Event
const contactBtn = document.getElementById('contactBtn');
if (contactBtn) {
    contactBtn.addEventListener('click', function() {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Add a visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        }
    });
}

// Project Button Click Events
const projectButtons = document.querySelectorAll('.project-button');
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const closeModal = document.querySelector('.close-modal');

// Project details data
const projectDetails = {
    1: {
        title: 'Enterprise Solution Platform',
        description: 'A comprehensive enterprise-level solution that streamlined business processes and improved operational efficiency by 40%. Built with modern technologies and scalable architecture, this platform serves as the backbone for multiple business units, handling complex workflows and integrations seamlessly. The solution includes advanced security features, real-time monitoring, and automated reporting capabilities.'
    },
    2: {
        title: 'Data Analytics Dashboard',
        description: 'Developed an advanced analytics dashboard that provided real-time insights and data visualization, enabling data-driven decision making for stakeholders across the organization. The dashboard integrates multiple data sources, provides interactive charts and graphs, and supports custom report generation. It has significantly improved the speed of decision-making processes and increased data accessibility across teams.'
    },
    3: {
        title: 'Mobile-First Application',
        description: 'Created a responsive, mobile-first application that enhanced user engagement and accessibility. The solution achieved high user satisfaction ratings and significant adoption rates. The application features intuitive navigation, offline capabilities, push notifications, and seamless synchronization across devices. It has been downloaded by thousands of users and maintains a 4.8+ star rating.'
    }
};

// Add click event to each project button
projectButtons.forEach(button => {
    button.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        const project = projectDetails[projectId];
        
        if (project && modal) {
            modalTitle.textContent = project.title;
            modalDescription.textContent = project.description;
            modal.style.display = 'block';
            
            // Add animation feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        }
    });
});

// Close modal when clicking the X button
if (closeModal) {
    closeModal.addEventListener('click', function() {
        if (modal) {
            modal.style.display = 'none';
        }
    });
}

// Close modal when clicking outside of it
if (modal) {
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Copy Email Button Click Event
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailDisplay = document.getElementById('emailDisplay');

if (copyEmailBtn && emailDisplay) {
    copyEmailBtn.addEventListener('click', function() {
        const email = emailDisplay.textContent;
        
        // Copy to clipboard
        navigator.clipboard.writeText(email).then(function() {
            // Visual feedback
            const originalText = this.textContent;
            this.textContent = 'Email Copied!';
            this.style.backgroundColor = '#10b981';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 2000);
        }.bind(this)).catch(function(err) {
            console.error('Failed to copy email:', err);
            alert('Failed to copy email. Please copy manually: ' + email);
        });
        
        // Button animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
    }
    
    lastScroll = currentScroll;
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section, .project-card, .skill-card, .experience-item');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

