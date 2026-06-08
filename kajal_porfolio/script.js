// Function to include HTML content
function includeHTML() {
    const elements = document.querySelectorAll('[data-include]');
    
    elements.forEach(element => {
        const file = element.getAttribute('data-include');
        
        if (file) {
            fetch(file)
                .then(response => response.text())
                .then(data => {
                    element.innerHTML = data;
                    
                    // Execute scripts within the included HTML
                    const scripts = element.getElementsByTagName('script');
                    for (let i = 0; i < scripts.length; i++) {
                        eval(scripts[i].text);
                    }
                    
                    // Initialize the application after all content is loaded
                    if (document.querySelectorAll('[data-include]').length === 
                        document.querySelectorAll('[data-include][data-loaded]').length) {
                        initApp();
                    }
                })
                .catch(error => {
                    console.error('Error including HTML:', error);
                });
            
            element.setAttribute('data-loaded', 'true');
        }
    });
}

// Initialize the application
function initApp() {
    createParticles();
    setupBackToTop();
    setupSmoothScrolling();
    setupForm();
    setupMobileMenu();
    setupTypingEffect();
    setup3DEffects();
}

// Create particles for background
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random size between 5 and 20px
        const size = Math.random() * 15 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Random animation duration between 10 and 20s
        const duration = Math.random() * 10 + 15;
        particle.style.animationDuration = `${duration}s`;
        
        // Random delay
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        container.appendChild(particle);
    }
}

// Back to top button
function setupBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (document.querySelector('.nav-links').classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
}

// Form submission
function setupForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            form.reset();
        });
    }
}

// Mobile menu toggle
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            toggleMobileMenu();
        });
    }
}

function toggleMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    }
}

// Typing effect
function setupTypingEffect() {
    const typingText = document.querySelector('.typing-text');
    
    if (typingText) {
        const texts = [
            'A Passionate Web Developer & Designer',
            'A Creative Problem Solver',
            'A Continuous Learner',
            'A BTech Computer Science Student'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingDelay = 100;
        let erasingDelay = 50;
        let newTextDelay = 2000;
        
        function type() {
            if (charIndex < texts[textIndex].length && !isDeleting) {
                typingText.textContent += texts[textIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else if (charIndex > 0 && isDeleting) {
                typingText.textContent = texts[textIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(type, erasingDelay);
            } else {
                isDeleting = !isDeleting;
                if (!isDeleting) {
                    textIndex++;
                    if (textIndex >= texts.length) textIndex = 0;
                }
                setTimeout(type, newTextDelay);
            }
        }
        
        // Start typing effect after a short delay
        setTimeout(type, 1000);
    }
}

// 3D effects on elements
function setup3DEffects() {
    // Add 3D effect to elements on mouse move
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.skill-card, .project-card, .profile-card, .timeline-content');
        
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const angleY = (x - centerX) / 25;
            const angleX = (centerY - y) / 25;
            
            card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
        });
    });
    
    // Reset transform when mouse leaves the elements
    document.addEventListener('mouseleave', () => {
        const cards = document.querySelectorAll('.skill-card, .project-card, .profile-card, .timeline-content');
        
        cards.forEach(card => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
}

// Initialize everything when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    includeHTML();
});