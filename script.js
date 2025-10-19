document.addEventListener('DOMContentLoaded', function() {
    // Variables
    const navbar = document.getElementById('navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');
    const backToTop = document.querySelector('.back-to-top');
    const skillProgress = document.querySelectorAll('.skill-progress');
    const contactForm = document.getElementById('contactForm');
    
    // Sticky Navbar
    function stickyNavbar() {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    }
    
    // Mobile Menu Toggle
    function toggleMenu() {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    }
    
    // Close mobile menu when clicking on a nav link
    function closeMenu() {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    }
    
    // Smooth Scroll for Navigation Links
    function smoothScroll(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetPosition = document.querySelector(targetId).offsetTop - 70;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        closeMenu();
    }
    
    // Back to Top Button
    function scrollFunction() {
        if (window.scrollY > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    }
    
    // Animate Skill Bars
    function animateSkills() {
        skillProgress.forEach(skill => {
            let percent = skill.getAttribute('data-percent') || '0%';
            // ensure percent ends with %
            if (!percent.toString().trim().endsWith('%')) percent = percent + '%';
            // small timeout for nicer stagger
            setTimeout(() => {
                skill.style.width = percent;
            }, 120);
        });
    }
    
    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    }
    
    // Handle scroll events
    function handleScroll() {
        stickyNavbar();
        scrollFunction();
        
        // Check if skills section is in viewport
        const skillsSection = document.getElementById('skills');
        if (isInViewport(skillsSection)) {
            animateSkills();
        }
        
        // Active nav link based on scroll position
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                navLinksItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Form Submission
    function handleFormSubmit(e) {
        e.preventDefault();

        // Get form values
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Basic form validation - require at least message
        if (!message) {
            alert('Please enter your message.');
            return;
        }

        // Here you would typically send the form data to a server
        // For this example, we'll just show a success message
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    }
    
    // Event Listeners
    window.addEventListener('scroll', handleScroll);
    menuToggle.addEventListener('click', toggleMenu);
    
    navLinksItems.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
    
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Initialize
    handleScroll();
    
    // Add some animation to elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.portfolio-item, .contact-item, .skill-category');
        
        elements.forEach(element => {
            if (isInViewport(element) && !element.classList.contains('animated')) {
                element.classList.add('animated');
                element.style.animation = 'fadeInUp 1s ease forwards';
            }
        });
    };
    
    // Run animation check on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Initial check for animations
    setTimeout(animateOnScroll, 500);
});