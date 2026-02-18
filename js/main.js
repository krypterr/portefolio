/* ==================== Portfolio - Main JavaScript ==================== */

// ========== DOM Elements ==========
const header = document.getElementById('header');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const themeToggle = document.getElementById('theme-toggle');
const scrollTop = document.getElementById('scroll-top');
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const projectFilters = document.querySelectorAll('.projects__filter');
const projectCards = document.querySelectorAll('.project__card');
const skillsProgress = document.querySelectorAll('.skills__progress');

// ========== Mobile Navigation ==========
function showMenu() {
    navMenu.classList.add('show-menu');
    document.body.style.overflow = 'hidden';
}

function hideMenu() {
    navMenu.classList.remove('show-menu');
    document.body.style.overflow = '';
}

if (navToggle) {
    navToggle.addEventListener('click', showMenu);
}

if (navClose) {
    navClose.addEventListener('click', hideMenu);
}

// Close menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', hideMenu);
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('show-menu') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
        hideMenu();
    }
});

// ========== Active Link on Scroll ==========
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

// ========== Header Scroll Effect ==========
function handleScroll() {
    // Header shadow
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Scroll to top button
    if (window.scrollY > 500) {
        scrollTop.classList.add('show');
    } else {
        scrollTop.classList.remove('show');
    }

    // Update active link
    updateActiveLink();
}

window.addEventListener('scroll', handleScroll);

// ========== Theme Toggle ==========
function getCurrentTheme() {
    return localStorage.getItem('theme') ||
           (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Update icon
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Initialize theme
setTheme(getCurrentTheme());

themeToggle.addEventListener('click', () => {
    const currentTheme = getCurrentTheme();
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// ========== Typing Effect ==========
const typedTextElement = document.querySelector('.typed-text');
const texts = ['Étudiant BUT Informatique', 'Futur RSSI', 'Admin Système', 'Passionné Cybersécurité'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    const currentText = texts[textIndex];

    if (isDeleting) {
        typedTextElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typedTextElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause before deleting
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500; // Pause before typing new word
    }

    setTimeout(typeText, typingSpeed);
}

// Start typing effect
if (typedTextElement) {
    setTimeout(typeText, 1000);
}

// ========== Project Filters ==========
function filterProjects(category) {
    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
            card.classList.add('hidden');
        }
    });
}

projectFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        // Update active filter
        projectFilters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');

        // Filter projects
        const category = filter.getAttribute('data-filter');
        filterProjects(category);
    });
});

// ========== Scroll Animations (Intersection Observer) ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Animate skills progress bars
            if (entry.target.classList.contains('skills__item')) {
                const progressBar = entry.target.querySelector('.skills__progress');
                if (progressBar) {
                    const width = progressBar.style.width;
                    progressBar.style.width = '0';
                    setTimeout(() => {
                        progressBar.style.width = width;
                    }, 100);
                }
            }
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
function initScrollAnimations() {
    const elements = document.querySelectorAll(
        '.about__container, .skills__group, .project__card, .contact__card, .contact__form'
    );

    elements.forEach(el => {
        el.classList.add('fade-in');
        fadeInObserver.observe(el);
    });

    // Observe skills items
    const skillItems = document.querySelectorAll('.skills__item');
    skillItems.forEach(item => {
        item.classList.add('fade-in');
        fadeInObserver.observe(item);
    });
}

// ========== Contact Form ==========
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = 'contact__form-message ' + type;

    setTimeout(() => {
        formMessage.textContent = '';
        formMessage.className = 'contact__form-message';
    }, 5000);
}

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = contactForm.querySelector('#name').value.trim();
        const email = contactForm.querySelector('#email').value.trim();
        const subject = contactForm.querySelector('#subject').value.trim();
        const message = contactForm.querySelector('#message').value.trim();

        // Validation
        if (!name || !email || !subject || !message) {
            showFormMessage('Veuillez remplir tous les champs.', 'error');
            return;
        }

        if (!validateEmail(email)) {
            showFormMessage('Veuillez entrer une adresse email valide.', 'error');
            return;
        }

        // Simulate form submission (replace with actual backend integration)
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            showFormMessage('Message envoyé avec succès ! Je vous répondrai bientôt.', 'success');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// ========== Smooth Scroll for Anchor Links ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========== CSS Animation Keyframes (injected) ==========
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(styleSheet);

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    handleScroll(); // Check initial scroll position
});

// ========== Preloader (optional) ==========
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
