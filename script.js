// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Link Lenis to GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);


// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Page Loader Animation
    const tlLoader = gsap.timeline();
    
    tlLoader.to(".loader-logo-wrapper", {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out"
    })
    .to(".loader-line", {
        width: "200px",
        duration: 1,
        ease: "power3.inOut"
    }, "-=0.5")
    .to(".page-loader", {
        yPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
        delay: 0.5
    })
    .from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.2
    }, "-=0.8")
    .from(".hero-subtitle, .hero-desc, .hero-buttons", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2
    }, "-=1")
    .from(".navbar", {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=1.2");

    // 2. Navbar Scroll Effect & Mobile Menu
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 3. Hero Parallax
    gsap.to(".hero-img", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // 4. Magnetic Buttons
    const magneticBtns = document.querySelectorAll(".magnetic-btn");
    
    magneticBtns.forEach((btn) => {
        btn.addEventListener("mousemove", function(e) {
            const position = btn.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            
            const strength = btn.dataset.strength || 20;

            gsap.to(btn, {
                x: x / position.width * strength,
                y: y / position.height * strength,
                duration: 1,
                ease: "power3.out"
            });
        });

        btn.addEventListener("mouseleave", function() {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 1,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    // 5. Generate Particles in Hero
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for(let i=0; i<30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Randomize size, position, and animation
            const size = Math.random() * 4 + 2; // 2px to 6px
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 10 + 10; // 10s to 20s
            const delay = Math.random() * 5;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;

            particlesContainer.appendChild(particle);

            gsap.to(particle, {
                y: "-=100",
                x: "+=50",
                opacity: 0,
                duration: duration,
                delay: delay,
                repeat: -1,
                ease: "none"
            });
        }
    }

    // 6. ScrollTrigger Reveal Animations
    const revealElements = document.querySelectorAll(".reveal-up");
    revealElements.forEach((elem) => {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // 7. Menu Tabs functionality
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuItems = document.querySelectorAll('.menu-item');

    // Initial setup: Show only 'meals'
    menuItems.forEach(item => {
        if(item.dataset.category !== 'meals') {
            item.style.display = 'none';
        }
    });

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            menuTabs.forEach(t => t.classList.remove('active'));
            // Add to clicked
            tab.classList.add('active');
            
            const category = tab.dataset.category;
            
            menuItems.forEach(item => {
                if(item.dataset.category === category) {
                    item.style.display = 'flex';
                    gsap.fromTo(item, {opacity: 0, y: 20}, {opacity: 1, y: 0, duration: 0.5});
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Refresh ScrollTrigger to recalculate heights after menu change
            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 500);
        });
    });

    // 8. Initialize Swiper for Menu Cards
    const swiper = new Swiper('.menu-swiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 30,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // 9. VIP Multi-Step Booking Form Logic
    const nextSteps = document.querySelectorAll('.next-step');
    const prevSteps = document.querySelectorAll('.prev-step');
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-steps .step');
    const progressBar = document.getElementById('progressBar');
    const vipForm = document.getElementById('vipForm');
    const dateInput = document.getElementById('bookingDate');

    // Restrict date selection to today and future dates
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    let currentStep = 1;

    function updateFormSteps() {
        // Update Form Steps
        formSteps.forEach(step => {
            step.classList.remove('active');
            if (parseInt(step.dataset.step) === currentStep) {
                step.classList.add('active');
            }
        });

        // Update Progress Bar
        const progressPercentage = ((currentStep - 1) / (formSteps.length - 1)) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Update Step Indicators
        progressSteps.forEach((step, idx) => {
            step.classList.remove('active', 'completed');
            if (idx < currentStep - 1) {
                step.classList.add('completed');
            } else if (idx === currentStep - 1) {
                step.classList.add('active');
            }
        });
    }

    function validateStep(step) {
        let isValid = true;
        const currentFormStep = document.querySelector(`.form-step[data-step="${step}"]`);
        
        // Validate text/date inputs
        const inputs = currentFormStep.querySelectorAll('input[type="text"], input[type="date"], input[type="tel"]');
        inputs.forEach(input => {
            if (input.required && !input.value) {
                isValid = false;
                input.style.borderColor = 'red';
            } else {
                input.style.borderColor = 'rgba(255,255,255,0.08)';
            }
        });

        // Validate Radio Groups (Pills) if they exist in this step
        if (step === 2) {
            const guestSelected = document.querySelector('input[name="guestCount"]:checked');
            const guestGrid = document.querySelector('.guest-grid');
            if (!guestSelected) {
                isValid = false;
                guestGrid.style.border = '1px solid red';
                guestGrid.style.padding = '5px';
                guestGrid.style.borderRadius = '12px';
            } else {
                guestGrid.style.border = 'none';
                guestGrid.style.padding = '0';
            }

            const timeSelected = document.querySelector('input[name="bookingTime"]:checked');
            const timeGrid = document.querySelector('.time-grid');
            if (!timeSelected) {
                isValid = false;
                timeGrid.style.border = '1px solid red';
                timeGrid.style.padding = '5px';
                timeGrid.style.borderRadius = '12px';
            } else {
                timeGrid.style.border = 'none';
                timeGrid.style.padding = '0';
            }
        }
        
        if (!isValid) alert('Please fill in all required fields.');
        return isValid;
    }

    nextSteps.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                currentStep++;
                updateFormSteps();
            }
        });
    });

    prevSteps.forEach(btn => {
        btn.addEventListener('click', () => {
            currentStep--;
            updateFormSteps();
        });
    });

    // Form Submission to WhatsApp
    vipForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateStep(3)) {
            const experience = document.querySelector('input[name="experience"]:checked').value;
            const date = document.getElementById('bookingDate').value;
            const time = document.querySelector('input[name="bookingTime"]:checked').value;
            const guests = document.querySelector('input[name="guestCount"]:checked').value;
            const name = document.getElementById('guestName').value;
            const phone = document.getElementById('guestPhone').value;
            
            // Get Add-ons
            const addons = Array.from(document.querySelectorAll('.addon-checkbox:checked'))
                                .map(cb => cb.value)
                                .join(', ') || 'None';

            const message = `Hello White House Restaurant! I would like to request a Reservation.

*Experience:* ${experience}
*Date:* ${date}
*Time:* ${time}
*Guests:* ${guests}

*Name:* ${name}
*Phone:* ${phone}
*Premium Add-ons:* ${addons}

Please confirm availability. Thank you!`;

            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/919491129899?text=${encodedMessage}`, '_blank');
        }
    });
});
