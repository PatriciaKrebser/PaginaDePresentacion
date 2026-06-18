document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MOBILE NAVIGATION MENU
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileToggle.classList.toggle('open');
            mobileToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close mobile menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.classList.remove('open');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ==========================================================================
       NAVBAR SCROLL BACKGROUND EFFECT
       ========================================================================== */
    const navbar = document.querySelector('.navbar-container');
    
    const checkScroll = () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Run once on load

    /* ==========================================================================
       SCROLL SPY (ACTIVE NAVIGATION LINK ON SCROLL)
       ========================================================================== */
    const sections = document.querySelectorAll('section');

    const scrollSpy = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);
    scrollSpy(); // Run once on load

    /* ==========================================================================
       CONTACT FORM INTERACTION & TOAST NOTIFICATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const btnSubmit = document.getElementById('btn-submit');
    const toast = document.getElementById('toast');

    if (contactForm && btnSubmit && toast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btnText = btnSubmit.querySelector('.btn-text');
            const btnLoader = btnSubmit.querySelector('.btn-loader');

            // Show Loader and disable button
            btnSubmit.disabled = true;
            if (btnText && btnLoader) {
                btnText.classList.add('hidden');
                btnLoader.classList.remove('hidden');
            }

            // Simulate sending form data (e.g. 1.5 seconds)
            setTimeout(() => {
                // Reset submit button state
                btnSubmit.disabled = false;
                if (btnText && btnLoader) {
                    btnText.classList.remove('hidden');
                    btnLoader.classList.add('hidden');
                }

                // Clear input fields
                contactForm.reset();

                // Show Success Toast
                toast.classList.add('show');

                // Hide Toast after 4 seconds
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 4000);

            }, 1500);
        });
    }
});
