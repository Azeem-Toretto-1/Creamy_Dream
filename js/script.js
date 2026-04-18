// js/script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navbar.classList.toggle('menu-open');
            // If menu icon needs to change, it can be updated here
            const icon = mobileToggle.querySelector('iconify-icon');
            if (navbar.classList.contains('menu-open')) {
                icon.setAttribute('icon', 'mdi:close');
            } else {
                icon.setAttribute('icon', 'mdi:menu');
            }
        });
    }

    // 2. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-answer').style.maxHeight = null;
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 3. GSAP Animations
    // Register ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Check if prefers-reduced-motion is enabled
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Hero Canvas Sequence
        const canvas = document.getElementById('hero-canvas');
        if (canvas) {
            const context = canvas.getContext('2d');
            const frameCount = 80;
            const currentFrame = index => `hero/Ice_cream_explosion_202604181540_${String(index).padStart(3, '0')}.jpg`;
            
            const images = [];
            const playhead = { frame: 0 };
            
            // Load and draw first frame immediately
            const firstImg = new Image();
            firstImg.src = currentFrame(0);
            firstImg.onload = () => {
                canvas.width = firstImg.width;
                canvas.height = firstImg.height;
                context.drawImage(firstImg, 0, 0);
                
                // If motion is allowed, preload the rest and animate
                if (!prefersReducedMotion) {
                    let loadedImages = 1; // first image already loaded
                    images.push(firstImg);
                    
                    for (let i = 1; i < frameCount; i++) {
                        const img = new Image();
                        img.src = currentFrame(i);
                        images.push(img);
                        img.onload = () => {
                            loadedImages++;
                            if (loadedImages === frameCount) {
                                // Start smooth infinite loop animation once all images are loaded
                                gsap.to(playhead, {
                                    frame: frameCount - 1,
                                    snap: "frame",
                                    ease: "none",
                                    repeat: -1,
                                    duration: 4, // 80 frames over 4 seconds = 20fps for a smooth luxury feel
                                    onUpdate: () => {
                                        if (images[playhead.frame]) {
                                            context.clearRect(0, 0, canvas.width, canvas.height);
                                            context.drawImage(images[playhead.frame], 0, 0);
                                        }
                                    }
                                });
                            }
                        };
                    }
                }
            };
        }

        if (!prefersReducedMotion) {

            // Reveal Elements on Scroll
            const revealElements = document.querySelectorAll('.gsap-reveal');
            
            revealElements.forEach(element => {
                gsap.fromTo(element, 
                    { y: 50, autoAlpha: 0 },
                    {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: element,
                            start: "top 85%", // Triggers when top of element is 85% down viewport
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });
            
            // About image specific animation
            if (document.querySelector('.about-image')) {
                gsap.fromTo('.about-image',
                    { x: -50, autoAlpha: 0 },
                    {
                        x: 0,
                        autoAlpha: 1,
                        duration: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: '.about',
                            start: "top 80%"
                        }
                    }
                );
            }

            // Why Us image specific animation
            if (document.querySelector('.why-image')) {
                gsap.fromTo('.why-image',
                    { x: 50, autoAlpha: 0 },
                    {
                        x: 0,
                        autoAlpha: 1,
                        duration: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: '.why-us',
                            start: "top 80%"
                        }
                    }
                );
            }
        }
    }
});
