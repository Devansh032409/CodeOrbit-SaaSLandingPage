/**
 * Main JavaScript for NeuroAI Landing Page
 * Handles UI interactions, scroll animations, and accessibility features.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Loading Screen logic
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800); // Minimum artificial delay for professional feel
    }

    // DOM Elements
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const backToTopBtn = document.getElementById('backToTop');
    const faqItems = document.querySelectorAll('.faq-item');
    const newsletterForm = document.getElementById('newsletterForm');

    // 2. Sticky Navbar & Scroll Effects
    window.addEventListener('scroll', () => {
        // Navbar background
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (window.scrollY > 600) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // 3. Mobile Menu Toggle with Accessibility Support
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            
            if (isExpanded) {
                // Close menu
                navLinks.style.display = 'none';
                mobileMenuBtn.innerHTML = '<i class="ph ph-list" aria-hidden="true"></i>';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            } else {
                // Open menu
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--bg-color)';
                navLinks.style.padding = '2rem';
                navLinks.style.borderBottom = '1px solid var(--glass-border)';
                navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
                mobileMenuBtn.innerHTML = '<i class="ph ph-x" aria-hidden="true"></i>';
                mobileMenuBtn.setAttribute('aria-expanded', 'true');
            }
        });
    }

    // Close mobile menu when clicking a link
    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                    mobileMenuBtn.innerHTML = '<i class="ph ph-list" aria-hidden="true"></i>';
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // Handle window resize for navigation display
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinks && mobileMenuBtn) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.padding = '0';
            navLinks.style.background = 'transparent';
            navLinks.style.borderBottom = 'none';
            navLinks.style.boxShadow = 'none';
            mobileMenuBtn.innerHTML = '<i class="ph ph-list" aria-hidden="true"></i>';
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        } else if (window.innerWidth <= 768 && navLinks && mobileMenuBtn.getAttribute('aria-expanded') === 'false') {
            navLinks.style.display = 'none';
        }
    });

    // 4. Smooth Scrolling for Anchor Links (Enhanced)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                // Calculate position with offset for sticky navbar
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update focus for accessibility after scroll
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus({preventScroll: true});
            }
        });
    });

    // 5. Back to Top Functionality
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 6. FAQ Accordion Logic with ARIA states
    if (faqItems) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all items
                faqItems.forEach(faq => {
                    faq.classList.remove('active');
                    faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                    faq.querySelector('.faq-answer').setAttribute('aria-hidden', 'true');
                });
                
                // Open the clicked one if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                    answer.setAttribute('aria-hidden', 'false');
                }
            });
        });
    }

    // 7. Newsletter Form Submission Prevention (Simulation)
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const button = newsletterForm.querySelector('button');
            
            if (input.value) {
                // Simulate API call
                const originalText = button.textContent;
                button.textContent = 'Subscribing...';
                button.disabled = true;
                
                setTimeout(() => {
                    button.textContent = 'Subscribed!';
                    button.style.background = '#10b981'; // Success green
                    input.value = '';
                    
                    setTimeout(() => {
                        button.textContent = originalText;
                        button.disabled = false;
                        button.style.background = '';
                    }, 3000);
                }, 1500);
            }
        });
    }

    // 8. Scroll Reveal Animation Logic (More robust custom implementation)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // Trigger point offset
        
        revealElements.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };
    
    // Initial check on load
    revealOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);
});
