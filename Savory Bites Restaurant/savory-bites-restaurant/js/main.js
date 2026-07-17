// ===================================
// JAVASCRIPT INTERACTIONS - Final Phase
// ===================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // ===================================
    // EMAILJS INITIALIZATION
    // ===================================
    
    // Initialize EmailJS from config (reads environment variables)
    if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.isConfigured()) {
        emailjs.init(EMAILJS_CONFIG.publicKey);
        console.log('✓ EmailJS initialized from environment variables');
    } else {
        console.warn('⚠ EmailJS not configured. Set VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID, and VITE_EMAILJS_TEMPLATE_ID in .env file.');
    }

    // ===================================
    // MOBILE MENU TOGGLE
    // ===================================
    
    const createMobileMenu = () => {
        const header = document.querySelector('header');
        const nav = document.querySelector('nav');
        
        if (!header || !nav) return;
        
        // Create hamburger menu button
        const menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-toggle';
        menuButton.innerHTML = '☰';
        menuButton.setAttribute('aria-label', 'Toggle navigation menu');
        menuButton.setAttribute('aria-expanded', 'false');
        
        // Insert button before nav
        header.insertBefore(menuButton, nav);
        
        // Add mobile menu styles
        const style = document.createElement('style');
        style.textContent = `
            .mobile-menu-toggle {
                display: none;
                background: none;
                border: none;
                color: white;
                font-size: 1.8rem;
                cursor: pointer;
                padding: 5px 10px;
            }
            
            @media screen and (max-width: 768px) {
                .mobile-menu-toggle {
                    display: block;
                }
                
                nav {
                    width: 100%;
                }
                
                nav ul {
                    flex-direction: column;
                    gap: 10px;
                    display: none;
                }
                
                nav ul.active {
                    display: flex;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Toggle menu on button click
        menuButton.addEventListener('click', () => {
            const navList = nav.querySelector('ul');
            navList.classList.toggle('active');
            menuButton.setAttribute('aria-expanded', 
                menuButton.getAttribute('aria-expanded') === 'false' ? 'true' : 'false'
            );
        });
    };
    
    createMobileMenu();

    // ===================================
    // SMOOTH SCROLLING
    // ===================================
    
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ===================================
    // BACK TO TOP BUTTON
    // ===================================
    
    const createBackToTop = () => {
        const button = document.createElement('button');
        button.textContent = '↑';
        button.className = 'back-to-top';
        button.setAttribute('aria-label', 'Back to top');
        
        const style = document.createElement('style');
        style.textContent = `
            .back-to-top {
                position: fixed;
                bottom: 30px;
                right: 30px;
                background-color: #2E7D32;
                color: white;
                border: none;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                font-size: 1.5rem;
                cursor: pointer;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
                z-index: 999;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            }
            
            .back-to-top.visible {
                opacity: 1;
                visibility: visible;
            }
            
            .back-to-top:hover {
                background-color: #1B5E20;
                transform: translateY(-3px);
            }
            
            @media screen and (max-width: 480px) {
                .back-to-top {
                    bottom: 20px;
                    right: 20px;
                    width: 45px;
                    height: 45px;
                    font-size: 1.3rem;
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(button);
        
        const toggleButton = () => {
            if (window.pageYOffset > 300) {
                button.classList.add('visible');
            } else {
                button.classList.remove('visible');
            }
        };
        
        window.addEventListener('scroll', toggleButton);
        
        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };
    
    createBackToTop();

    // ===================================
    // IMAGE HOVER EFFECTS
    // ===================================
    
    const enhanceImageHovers = () => {
        const images = document.querySelectorAll('.dish-card img, .menu-item img, .gallery-grid img, .chef-card img');
        
        images.forEach(img => {
            img.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.transition = 'transform 0.3s ease';
            });
            
            img.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });
    };
    
    enhanceImageHovers();

    // ===================================
    // BUTTON ANIMATIONS
    // ===================================
    
    const enhanceButtons = () => {
        const buttons = document.querySelectorAll('button, .cta-button');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                ripple.style.position = 'absolute';
                ripple.style.background = 'rgba(255, 255, 255, 0.5)';
                ripple.style.borderRadius = '50%';
                ripple.style.width = '20px';
                ripple.style.height = '20px';
                ripple.style.left = e.pageX - 10 + 'px';
                ripple.style.top = e.pageY - 10 + 'px';
                ripple.style.pointerEvents = 'none';
                ripple.style.animation = 'ripple 0.6s ease-out';
                
                if (!document.querySelector('#ripple-style')) {
                    const style = document.createElement('style');
                    style.id = 'ripple-style';
                    style.textContent = `
                        @keyframes ripple {
                            to {
                                transform: scale(20);
                                opacity: 0;
                            }
                        }
                    `;
                    document.head.appendChild(style);
                }
                
                const buttonPosition = window.getComputedStyle(this).position;
                if (buttonPosition === 'relative' || buttonPosition === 'absolute') {
                    this.style.position = 'relative';
                    this.style.overflow = 'hidden';
                    this.appendChild(ripple);
                    
                    setTimeout(() => ripple.remove(), 600);
                }
            });
        });
    };
    
    enhanceButtons();

    // ===================================
    // CONTACT FORM VALIDATION & EMAILJS
    // ===================================
    
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    
    if (contactForm) {
        // Validation patterns
        const patterns = {
            name: /^[A-Za-z\s]{2,50}$/,
            email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            phone: /^[\d\s\-+()]{10,}$/,
        };
        
        const validateField = (field, pattern) => {
            const value = field.value.trim();
            if (!pattern.test(value)) {
                field.style.borderColor = '#dc3545';
                return false;
            } else {
                field.style.borderColor = '#2E7D32';
                return true;
            }
        };
        
        const showMessage = (text, type) => {
            formMessage.textContent = text;
            formMessage.style.display = 'block';
            if (type === 'success') {
                formMessage.style.backgroundColor = '#d4edda';
                formMessage.style.color = '#155724';
            } else if (type === 'error') {
                formMessage.style.backgroundColor = '#f8d7da';
                formMessage.style.color = '#721c24';
            } else if (type === 'warning') {
                formMessage.style.backgroundColor = '#fff3cd';
                formMessage.style.color = '#856404';
            }
            // Auto-hide after 8 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 8000);
        };
        
        const nameInput = contactForm.querySelector('#name');
        const emailInput = contactForm.querySelector('#email');
        const phoneInput = contactForm.querySelector('#phone');
        const mealInput = contactForm.querySelector('#meal');
        const messageInput = contactForm.querySelector('#message');
        
        // Real-time validation
        if (nameInput) nameInput.addEventListener('blur', () => validateField(nameInput, patterns.name));
        if (emailInput) emailInput.addEventListener('blur', () => validateField(emailInput, patterns.email));
        if (phoneInput) phoneInput.addEventListener('blur', () => validateField(phoneInput, patterns.phone));
        
        // Track submission state to prevent duplicates
        let isSubmitting = false;
        
        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Prevent duplicate submissions
            if (isSubmitting) return;
            
            const isValidName = nameInput ? validateField(nameInput, patterns.name) : false;
            const isValidEmail = emailInput ? validateField(emailInput, patterns.email) : false;
            const isValidPhone = phoneInput ? validateField(phoneInput, patterns.phone) : false;
            const hasMeal = mealInput && mealInput.value.trim().length > 0;
            const hasMessage = messageInput && messageInput.value.trim().length > 0;
            
            if (!isValidName || !isValidEmail || !isValidPhone || !hasMeal || !hasMessage) {
                showMessage('✗ Please complete all required fields correctly.', 'error');
                
                // Highlight empty required fields
                if (!hasMeal && mealInput) {
                    mealInput.style.borderColor = '#dc3545';
                }
                if (!hasMessage && messageInput) {
                    messageInput.style.borderColor = '#dc3545';
                }
                return;
            }
            
            // Check if EmailJS library is loaded
            if (typeof emailjs === 'undefined') {
                showMessage('✗ Email service is not available. Please try again later.', 'error');
                console.error('EmailJS library not loaded.');
                return;
            }
            
            // Check if EmailJS is configured
            if (!EMAILJS_CONFIG.isConfigured()) {
                showMessage(
                    '⚠ Email service is not configured. Please contact the site administrator.',
                    'warning'
                );
                console.warn(
                    'EmailJS credentials missing. To configure:\n' +
                    '1. Copy .env.example to .env\n' +
                    '2. Set VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID\n' +
                    '3. For static hosting, set these as environment variables in your hosting dashboard.'
                );
                return;
            }
            
            // All validations passed — proceed with sending
            isSubmitting = true;
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending order...';
            submitButton.disabled = true;
            
            // Use emailjs.sendForm() to send the form directly
            // Form field names (name, email, phone, meal, message) match EmailJS template variables exactly
            emailjs.sendForm(
                EMAILJS_CONFIG.serviceId,   // service_bbkdqrh
                EMAILJS_CONFIG.templateId,  // template_2g2yt25
                contactForm,                // the <form> element
                EMAILJS_CONFIG.publicKey    // xK28pkxICUIBvzdcd
            )
            .then(function(response) {
                // Success — only reset form on actual success
                showMessage('✓ Your order has been sent successfully!', 'success');
                contactForm.reset();
                
                // Reset border colors
                if (nameInput) nameInput.style.borderColor = '#ddd';
                if (emailInput) emailInput.style.borderColor = '#ddd';
                if (phoneInput) phoneInput.style.borderColor = '#ddd';
                if (mealInput) mealInput.style.borderColor = '#ddd';
                if (messageInput) messageInput.style.borderColor = '#ddd';
                
                console.log('✓ Email sent successfully via EmailJS:', response.status, response.text);
            })
            .catch(function(error) {
                // Real error — show failure message, do NOT reset form
                console.error('✗ EmailJS send failed:', error);
                showMessage(
                    '✗ Unable to send your order. Please try again.',
                    'error'
                );
            })
            .finally(function() {
                // Always re-enable the button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                isSubmitting = false;
            });
        });
        
        // Clear error on input
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.style.borderColor === 'rgb(220, 53, 69)') {
                    this.style.borderColor = '#ddd';
                }
            });
        });
    }

    // ===================================
    // ADDITIONAL INTERACTIONS
    // ===================================
    
    // Highlight navigation on scroll
    const highlightNavOnScroll = () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav a');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (window.pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('class');
                }
            });
            
            navLinks.forEach(link => {
                link.style.color = 'white';
                if (link.getAttribute('href').includes(current)) {
                    link.style.color = '#FFC107';
                }
            });
        });
    };
    
    highlightNavOnScroll();

    // Fade-in animation on scroll
    const fadeInOnScroll = () => {
        const elements = document.querySelectorAll('.dish-card, .feature, .testimonial, .chef-card, .menu-item');
        
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        elements.forEach(element => observer.observe(element));
    };
    
    fadeInOnScroll();

    // ===================================
    // PERFORMANCE OPTIMIZATION
    // ===================================
    
    // Lazy load images
    const lazyLoadImages = () => {
        const images = document.querySelectorAll('img');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    };
    
    lazyLoadImages();

    // ===================================
    // CONSOLE WELCOME MESSAGE
    // ===================================
    
    console.log('✓ Savory Bites Restaurant - JavaScript Loaded Successfully');
    console.log('✓ All interactions initialized');
    console.log('✓ Contact form ready with EmailJS integration');
    console.log('✓ Note: Set EmailJS credentials in .env file (see .env.example)');
});