// Initialize Lucide Icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Loader ---
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000); // Give a 1s artificial delay to show the premium loader

    // --- 2. Header & Left Sidebar Menu ---
    const header = document.getElementById('header');
    const menuBtn = document.getElementById('menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const navLinks = document.getElementById('nav-links');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    menuBtn.addEventListener('click', () => {
        navLinks.classList.add('active');
    });
    
    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    }

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- 2b. Theme Toggle (Light/Dark Mode) ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    // Check localStorage for saved theme
    const savedTheme = localStorage.getItem('tvk-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('tvk-theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.setAttribute('data-lucide', 'moon');
        } else {
            themeIcon.setAttribute('data-lucide', 'sun');
        }
        lucide.createIcons(); // Re-render the icon
    }

    // --- 3. Language Toggle (English / Tamil) ---
    const langToggleCheckbox = document.getElementById('lang-toggle-checkbox');
    const langTextEn = document.getElementById('lang-text-en');
    const langTextTa = document.getElementById('lang-text-ta');
    let currentLang = 'en';

    // Elements with data-en and data-ta attributes
    const translatableElements = document.querySelectorAll('[data-en][data-ta]');

    langToggleCheckbox.addEventListener('change', (e) => {
        currentLang = e.target.checked ? 'ta' : 'en';
        
        if (currentLang === 'en') {
            langTextEn.classList.add('active');
            langTextTa.classList.remove('active');
        } else {
            langTextEn.classList.remove('active');
            langTextTa.classList.add('active');
        }
        
        // Update document font if needed based on language
        if (currentLang === 'ta') {
            document.body.style.fontFamily = 'var(--font-tamil), var(--font-body)';
        } else {
            document.body.style.fontFamily = 'var(--font-body)';
        }

        translatableElements.forEach(el => {
            // Special handling for input placeholders vs regular text
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = el.getAttribute(`data-${currentLang}`);
            } else {
                el.innerHTML = el.getAttribute(`data-${currentLang}`);
            }
        });
        // Re-initialize icons if they were inside translated elements
        lucide.createIcons();
    });

    // --- 4. Enhanced Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 4.5 3D Tilt Effect for Cards ---
    const tiltElements = document.querySelectorAll('.glass-card, .leader-card, .service-card');
    
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
            const rotateY = ((x - centerX) / centerX) * 10;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            // Adding a small timeout to let the CSS transition handle the reset smoothly
        });
    });

    // --- 5. Counters Animation ---
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current).toLocaleString();
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target.toLocaleString();
                            if(target > 1000) {
                                counter.innerText += '+';
                            }
                        }
                    };
                    updateCounter();
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }
    const memberSection = document.getElementById('membership');
    if (memberSection) {
        counterObserver.observe(memberSection);
    }

    // --- 6. Back to Top Button ---
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- 7. Active Navigation Link highlighting ---
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Offset for fixed header
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });
});
// --- Modal Functions ---
function openGrievanceModal() {
    const modal = document.getElementById('grievanceModal');
    if (modal) {
        modal.classList.add('show');
        // Prevent body scrolling
        document.body.style.overflow = 'hidden';
    }
}

function closeGrievanceModal() {
    const modal = document.getElementById('grievanceModal');
    if (modal) {
        modal.classList.remove('show');
        // Restore body scrolling
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside of it
window.addEventListener('click', (e) => {
    const grievanceModal = document.getElementById('grievanceModal');
    const registrationModal = document.getElementById('registrationModal');
    if (e.target === grievanceModal) {
        closeGrievanceModal();
    }
    if (e.target === registrationModal) {
        closeRegistrationModal();
    }
});

function openRegistrationModal() {
    const modal = document.getElementById('registrationModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        lucide.createIcons();
    }
}

function closeRegistrationModal() {
    const modal = document.getElementById('registrationModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// --- Membership Portal Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const membershipLoginForm = document.getElementById('membershipLoginForm');
    if (membershipLoginForm) {
        membershipLoginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Login successful! Welcome to the TVK Member Portal.");
            membershipLoginForm.reset();
        });
    }

    const forgotLink = document.querySelector('.forgot-link');
    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            alert("A password reset link has been sent to your registered mobile number.");
        });
    }

    const registerBtn = document.querySelector('.login-footer .btn');
    if (registerBtn) {
        registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openRegistrationModal();
        });
    }

    // Handle Registration Form via AJAX
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = `<i data-lucide="loader" class="animate-spin" style="width:20px;height:20px;"></i> <span>Processing...</span>`;
            lucide.createIcons();

            const formData = new FormData(this);

            fetch('register.php', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if (!response.ok) throw new Error("Network response was not ok");
                return response.json();
            })
            .then(data => {
                if (data.status === 'success') {
                    alert(`Registration Successful! Your Member ID is: ${data.member_id}`);
                    this.reset();
                    closeRegistrationModal();
                } else {
                    alert(`Error: ${data.message}`);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert("An error occurred. Please ensure your local server is running (e.g. XAMPP) and the database is configured.");
            })
            .finally(() => {
                btn.innerHTML = originalText;
                lucide.createIcons();
            });
        });
    }
});
