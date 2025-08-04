// INNOBOTICS Website JavaScript
// Performance optimization and enhanced user experience

// Performance optimization: Preload critical images
function preloadImages() {
    const imageUrls = [
        './images/logo.jpg',
        './images/robotics.png',
        './images/service.jpg',
        './images/lab.jpg'
    ];

    imageUrls.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = url;
        document.head.appendChild(link);
    });
}

// Intersection Observer for lazy loading background images
function lazyLoadBackgrounds() {
    const lazyBackgrounds = document.querySelectorAll('.lazy-bg');

    if (lazyBackgrounds.length === 0) return;

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const backgroundImage = element.dataset.bg;
                if (backgroundImage) {
                    element.style.backgroundImage = `url(${backgroundImage})`;
                    element.classList.remove('lazy-bg');
                    imageObserver.unobserve(element);
                }
            }
        });
    });

    lazyBackgrounds.forEach(bg => imageObserver.observe(bg));
}

// WebP support detection and fallback
function supportsWebP() {
    return new Promise(resolve => {
        const webP = new Image();
        webP.onload = webP.onerror = () => resolve(webP.height === 2);
        webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
    });
}

// FAQ Accordion Functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (!question || !answer) return;

        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
                    if (otherAnswer) otherAnswer.style.maxHeight = null;
                }
            });

            // Toggle current item
            const isActive = item.classList.contains('active');
            item.classList.toggle('active');
            question.setAttribute('aria-expanded', !isActive);
            
            if (!isActive) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = null;
            }
        });

        // Keyboard accessibility
        question.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                question.click();
            }
        });
    });
}

// Mobile Navigation Toggle
function initializeMobileNav() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileNav = document.getElementById('mobile-nav');
    let isMenuOpen = false;

    if (!hamburgerBtn || !mobileNav) return;

    hamburgerBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        mobileNav.classList.toggle('active');
        hamburgerBtn.classList.toggle('active');
        hamburgerBtn.setAttribute('aria-expanded', isMenuOpen);

        // Prevent body scroll when menu is open
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-menu .nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            hamburgerBtn.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            isMenuOpen = false;
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (isMenuOpen && !mobileNav.contains(e.target) && !hamburgerBtn.contains(e.target)) {
            mobileNav.classList.remove('active');
            hamburgerBtn.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            isMenuOpen = false;
        }
    });
}

// Smooth Scroll Functionality
function initializeSmoothScroll() {
    const allNavLinks = document.querySelectorAll('.nav-link');

    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Remove active class from all links
                allNavLinks.forEach(navLink => navLink.classList.remove('active'));

                // Add active class to clicked link
                link.classList.add('active');

                // Calculate offset for header height
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = targetSection.offsetTop - headerHeight;

                // Smooth scroll with enhanced animation
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Update active navigation link on scroll
function initializeScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const scrollNavLinks = document.querySelectorAll('.nav-link');
    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;

    if (sections.length === 0 || scrollNavLinks.length === 0) return;

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.offsetHeight;

            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        scrollNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Form validation and submission
function initializeFormHandling() {
    const helpForm = document.querySelector('.help-form');
    
    if (!helpForm) return;

    helpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic form validation
        const formData = new FormData(helpForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const query = formData.get('query');

        if (!name || !email || !phone || !query) {
            alert('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Phone validation
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
            alert('Please enter a valid phone number');
            return;
        }

        // Simulate form submission
        const submitBtn = helpForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert('Thank you for your message! We will get back to you soon.');
            helpForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        preloadImages();
        lazyLoadBackgrounds();
        initializeFAQ();
        initializeMobileNav();
        initializeSmoothScroll();
        initializeScrollSpy();
        initializeFormHandling();

        // Apply WebP images if supported
        supportsWebP().then(hasWebPSupport => {
            if (hasWebPSupport) {
                console.log('WebP supported - you can use WebP images for better performance');
            }
        });

        console.log('INNOBOTICS website initialized successfully');
    } catch (error) {
        console.error('Error initializing website:', error);
    }
});

// Error handling for GSAP animations
window.addEventListener('error', (e) => {
    if (e.message.includes('GSAP')) {
        console.warn('GSAP animation error - animations may not work as expected');
    }
}); 