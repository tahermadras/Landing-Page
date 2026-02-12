/**
 * Hussain Portfolio - Main JavaScript
 * Features: Custom Cursor, GSAP Animations, Dark Mode, Mobile Menu
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Register GSAP ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Initialize all modules
    initCustomCursor();
    initThemeToggle();
    initMobileMenu();
    initNavbarScroll();
    initHeroAnimations();
    initScrollAnimations();
    initSmoothScroll();
    initBackToTop();
    initReelCardEffects();
    initWorkCardEffects();
    initContactModal();
    initContactForm();
});

/**
 * Custom Cursor Module
 * Creates a custom cursor that follows mouse movement
 */
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursor-dot');

    // Check if device supports hover (not touch)
    if (window.matchMedia('(hover: none)').matches || window.innerWidth < 768) {
        if (cursor) cursor.style.display = 'none';
        if (cursorDot) cursorDot.style.display = 'none';
        return;
    }

    if (!cursor || !cursorDot) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;

    // Update mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor with smooth follow
    function animateCursor() {
        // Smooth follow for outer cursor
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';

        // Faster follow for inner dot
        dotX += (mouseX - dotX) * 0.5;
        dotY += (mouseY - dotY) * 0.5;
        cursorDot.style.left = dotX - 2 + 'px';
        cursorDot.style.top = dotY - 2 + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Scale cursor on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .work-card, .reel-card, input, textarea');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.borderColor = '#CCFF00';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = '#CCFF00';
        });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorDot.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorDot.style.opacity = '1';
    });
}

/**
 * Theme Toggle Module
 * Handles dark/light mode switching
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    if (!themeToggle) return;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'light') {
        html.classList.remove('dark');
    } else if (savedTheme === 'dark') {
        html.classList.add('dark');
    } else {
        // Use system preference
        if (systemPrefersDark) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
    }

    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        html.classList.toggle('dark');
        const isDark = html.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        // Update icons
        updateThemeIcons(isDark);

        // Dispatch custom event for other components
        window.dispatchEvent(new CustomEvent('themeChange', { detail: { isDark } }));
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                html.classList.add('dark');
            } else {
                html.classList.remove('dark');
            }
            updateThemeIcons(e.matches);
        }
    });

    function updateThemeIcons(isDark) {
        // Icons are handled by Lucide, but we can add additional logic here if needed
    }
}

/**
 * Mobile Menu Module
 * Handles mobile navigation toggle
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (!mobileMenuBtn || !mobileMenu) return;

    // Open menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    });

    // Close menu
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
    }

    // Close menu when clicking links
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('translate-x-full')) {
            closeMobileMenu();
        }
    });

    function closeMobileMenu() {
        mobileMenu.classList.add('translate-x-full');
        document.body.style.overflow = '';
    }
}

/**
 * Navbar Scroll Module
 * Handles navbar transparency on scroll
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const currentScroll = window.pageYOffset;

                // Add/remove glass effect based on scroll position
                if (currentScroll > 100) {
                    navbar.classList.add('glass');
                } else {
                    navbar.classList.remove('glass');
                }

                // Hide/show navbar on scroll direction
                if (currentScroll > lastScroll && currentScroll > 500) {
                    navbar.style.transform = 'translateY(-100%)';
                } else {
                    navbar.style.transform = 'translateY(0)';
                }

                lastScroll = currentScroll;
                ticking = false;
            });
            ticking = true;
        }
    });

    // Smooth transition for navbar
    navbar.style.transition = 'transform 0.3s ease, background-color 0.3s ease';
}

/**
 * Hero Animations Module
 * GSAP animations for hero section
 */
function initHeroAnimations() {
    if (typeof gsap === 'undefined') return;

    // Hero title animation
    gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.2
    });

    // Hero subtitle animation
    gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.4
    });

    // Hero description animation
    gsap.from('.hero-desc', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.6
    });

    // Hero buttons animation
    gsap.from('.hero-buttons', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.8
    });

    // Hero image animation
    gsap.from('.hero-image-container', {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.5
    });

    // Parallax effect on scroll
    gsap.to('.hero-image-container', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 100,
        ease: 'none'
    });

    // Floating animation for badge
    const floatingBadge = document.querySelector('.animate-float');
    if (floatingBadge) {
        gsap.to(floatingBadge, {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        });
    }
}

/**
 * Scroll Animations Module
 * GSAP ScrollTrigger animations for various sections
 */
function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    // Work cards animation
    gsap.utils.toArray('.work-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out'
        });
    });

    // Section labels animation
    gsap.utils.toArray('.section-label').forEach(label => {
        gsap.from(label, {
            scrollTrigger: {
                trigger: label,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out'
        });
    });

    // Section titles animation
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            delay: 0.1,
            ease: 'power3.out'
        });
    });

    // About section animations
    const aboutImage = document.querySelector('.about-image');
    const aboutContent = document.querySelector('.about-content');

    if (aboutImage) {
        gsap.from(aboutImage, {
            scrollTrigger: {
                trigger: aboutImage,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            x: -60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    }

    if (aboutContent) {
        gsap.from(aboutContent, {
            scrollTrigger: {
                trigger: aboutContent,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            x: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    }

    // Large text section animation
    const largeTextSection = document.querySelector('section:has(h2.text-6xl)');
    if (largeTextSection) {
        gsap.utils.toArray(largeTextSection.querySelectorAll('h2')).forEach((text, i) => {
            gsap.from(text, {
                scrollTrigger: {
                    trigger: text,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: 'power3.out'
            });
        });
    }

    // Contact section animation
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        gsap.from(contactSection.querySelectorAll('p, h2, a'), {
            scrollTrigger: {
                trigger: contactSection,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }

    // Motion/Reels section animation
    const reelCard = document.querySelector('.reel-card');
    if (reelCard) {
        gsap.from(reelCard, {
            scrollTrigger: {
                trigger: reelCard,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            scale: 0.9,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    }
}

/**
 * Smooth Scroll Module
 * Handles smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Update URL without jumping
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                }
            }
        });
    });
}

/**
 * Back to Top Module
 * Handles scroll to top functionality
 */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.pointerEvents = 'auto';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.pointerEvents = 'none';
        }
    });

    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Initial state
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.pointerEvents = 'none';
    backToTopBtn.style.transition = 'opacity 0.3s ease';
}

/**
 * Reel Card Effects Module
 * Handles hover effects for reel cards
 */
function initReelCardEffects() {
    const reelCards = document.querySelectorAll('.reel-card');

    reelCards.forEach(card => {
        const img = card.querySelector('img');
        const playBtn = card.querySelector('.play-btn');

        if (!img) return;

        card.addEventListener('mouseenter', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(img, {
                    scale: 1.05,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            } else {
                img.style.transform = 'scale(1.05)';
            }

            if (playBtn) {
                playBtn.style.opacity = '1';
                playBtn.style.transform = 'scale(1)';
            }
        });

        card.addEventListener('mouseleave', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(img, {
                    scale: 1,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            } else {
                img.style.transform = 'scale(1)';
            }

            if (playBtn) {
                playBtn.style.opacity = '0';
                playBtn.style.transform = 'scale(0.8)';
            }
        });

        // Play button click
        if (playBtn) {
            playBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                showToast('Video playback coming soon!');
            });
        }
    });
}

/**
 * Work Card Effects Module
 * Handles interactions for work portfolio cards
 */
function initWorkCardEffects() {
    const workCards = document.querySelectorAll('.work-card');

    workCards.forEach(card => {
        // Click handler
        card.addEventListener('click', () => {
            const workId = card.getAttribute('data-work');
            showToast(`Opening project ${workId}...`);
            // In a real implementation, this would open a modal or navigate to project detail
        });

        // 3D tilt effect on mouse move (desktop only)
        if (window.matchMedia('(hover: hover)').matches) {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            });
        }
    });
}

/**
 * Toast Notification System
 * Shows temporary notifications to the user
 */
function showToast(message, duration = 3000) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <div class="glass px-6 py-3 rounded-full flex items-center space-x-2">
            <i data-lucide="info" class="w-5 h-5 text-neon"></i>
            <span class="text-sm font-medium">${message}</span>
        </div>
    `;

    // Style the toast
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        z-index: 9999;
        opacity: 0;
        transition: all 0.3s ease;
    `;

    document.body.appendChild(toast);

    // Initialize Lucide icon in toast
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Animate in
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    // Animate out and remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, duration);
}

/**
 * Intersection Observer for lazy loading and reveal animations
 */
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with reveal class
document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

/**
 * Preload critical resources
 */
function preloadResources() {
    const criticalImages = [
        'assets/hussain.jpg',
    ];

    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Preload on page load
window.addEventListener('load', preloadResources);

/**
 * Performance optimization: Pause animations when tab is not visible
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations
        document.body.classList.add('animations-paused');
    } else {
        // Resume animations
        document.body.classList.remove('animations-paused');
    }
});

/**
 * Handle reduced motion preference
 */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
}

/**
 * Keyboard navigation enhancement
 */
document.addEventListener('keydown', (e) => {
    // Press 'T' to toggle theme
    if (e.key === 't' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) themeToggle.click();
    }

    // Press '/' to focus search (if search exists)
    if (e.key === '/' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="search"]');
        if (searchInput) searchInput.focus();
    }

    // Press 'Escape' to close modals
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && !mobileMenu.classList.contains('translate-x-full')) {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        }
    }
});

/**
 * Form validation helper
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for performance
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export functions for global access
window.HussainPortfolio = {
    showToast,
    validateEmail,
    debounce,
    throttle
};

/**
 * Contact Modal Module
 * Handles floating contact button and modal form
 */
function initContactModal() {
    const floatingBtn = document.getElementById('floating-contact-btn');
    const modal = document.getElementById('contact-modal');
    
    if (!floatingBtn || !modal) {
        console.log('Contact modal elements not found');
        return;
    }
    
    const modalBackdrop = modal.querySelector('.modal-backdrop');
    const modalClose = document.getElementById('modal-close');
    const modalPanel = modal.querySelector('.modal-panel');
    
    console.log('Contact modal initialized');
    
    // Open modal
    floatingBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Opening contact modal');
        
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Small delay for animation
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
        
        // Focus first input
        setTimeout(() => {
            const firstInput = modal.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 300);
    });
    
    // Close modal function
    function closeModal() {
        console.log('Closing contact modal');
        modal.classList.remove('active');
        
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 300);
    }
    
    // Close button click
    if (modalClose) {
        modalClose.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeModal();
        });
    }
    
    // Backdrop click
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) {
                closeModal();
            }
        });
    }
    
    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    // Prevent modal panel clicks from closing
    if (modalPanel) {
        modalPanel.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

/**
 * Contact Form Module
 * Handles form submission
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) {
        console.log('Contact form not found');
        return;
    }
    
    console.log('Contact form initialized');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        console.log('Form submitted:', data);
        
        // Validation
        if (!data.name || !data.email || !data.message) {
            showToast('Please fill in all required fields', 3000);
            return;
        }
        
        if (!validateEmail(data.email)) {
            showToast('Please enter a valid email address', 3000);
            return;
        }
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;
        
        // Simulate sending (replace with actual API call)
        setTimeout(() => {
            showToast('Message sent successfully! 🎉', 5000);
            form.reset();
            
            // Close modal
            const modal = document.getElementById('contact-modal');
            if (modal) {
                modal.classList.remove('active');
                setTimeout(() => {
                    modal.classList.add('hidden');
                    document.body.style.overflow = '';
                }, 300);
            }
            
            // Reset button
            submitBtn.innerHTML = originalContent;
            submitBtn.disabled = false;
            
            // Reinitialize Lucide icons
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 1500);
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                input.style.borderColor = '#ef4444';
            } else {
                input.style.borderColor = '';
            }
        });
        
        input.addEventListener('focus', () => {
            input.style.borderColor = '';
        });
    });
}

/**
 * Video Player Module
 * Handles showreel video controls
 */
function initVideoPlayer() {
    const video = document.getElementById('showreel-video');
    const muteToggle = document.getElementById('mute-toggle');
    const muteIcon = document.getElementById('mute-icon');
    
    if (!video) {
        console.log('Video element not found');
        return;
    }
    
    console.log('Video element found:', video);
    console.log('Video source:', video.src);
    console.log('Video muted state:', video.muted);
    
    // Ensure video is playing with sound
    const startPlayback = async () => {
        try {
            // First try with sound
            video.muted = false;
            await video.play();
            console.log('Video playing with sound');
            
            // Update icon to show volume is on
            if (muteIcon) {
                muteIcon.setAttribute('data-lucide', 'volume-2');
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }
        } catch (error) {
            console.log('Autoplay with sound prevented:', error);
            
            // Fallback: play muted
            video.muted = true;
            try {
                await video.play();
                console.log('Video playing muted (autoplay policy)');
                
                if (muteIcon) {
                    muteIcon.setAttribute('data-lucide', 'volume-x');
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons();
                    }
                }
            } catch (mutedError) {
                console.log('Muted autoplay also failed:', mutedError);
            }
        }
    };
    
    // Start playback when video is ready
    if (video.readyState >= 2) {
        startPlayback();
    } else {
        video.addEventListener('loadeddata', startPlayback, { once: true });
    }
    
    // Mute/Unmute toggle with proper error handling
    if (muteToggle && muteIcon) {
        muteToggle.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Mute toggle clicked. Current muted state:', video.muted);
            
            // Toggle muted state
            video.muted = !video.muted;
            
            console.log('New muted state:', video.muted);
            
            // Update icon immediately
            const newIconName = video.muted ? 'volume-x' : 'volume-2';
            muteIcon.setAttribute('data-lucide', newIconName);
            
            // Reinitialize Lucide icon
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
            
            // Show toast notification
            showToast(video.muted ? 'Sound muted 🔇' : 'Sound on 🔊', 2000);
            
            // If unmuting and video is paused, try to play
            if (!video.muted && video.paused) {
                try {
                    await video.play();
                } catch (error) {
                    console.log('Failed to play after unmuting:', error);
                }
            }
        });
    }
    
    // Handle video loading errors
    video.addEventListener('error', (e) => {
        console.error('Video loading error:', e);
        showToast('Error loading video. Please check the file path.', 3000);
    });
}

// Call video player init
document.addEventListener('DOMContentLoaded', () => {
    // Delay slightly to ensure video element is fully loaded
    setTimeout(() => {
        initVideoPlayer();
    }, 500);
});

// Console welcome message
console.log('%c Hussain Portfolio ', 'background: #CCFF00; color: #0A0A0A; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
console.log('%c Welcome to my portfolio! 🎨 ', 'font-size: 14px; color: #CCFF00;');
console.log('%c Built with passion and pixels ', 'font-size: 12px; color: #666;');

// End of script.js