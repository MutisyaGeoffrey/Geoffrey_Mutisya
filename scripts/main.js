// ===== CURSOR GLOW EFFECT =====
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE NAVIGATION TOGGLE =====
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile nav when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -30px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate skill bars when visible
            const skillFill = entry.target.querySelector('.skill-level-fill');
            if (skillFill) {
                const width = skillFill.getAttribute('data-width');
                skillFill.style.width = width;
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== PARALLAX EFFECT FOR ORBS =====
document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 8;
        const xPos = (x - 0.5) * speed;
        const yPos = (y - 0.5) * speed;
        orb.style.transform = `translate(${xPos}px, ${yPos}px)`;
    });
});

// ===== WALKING ANIMATION SEQUENCE =====
const stepIndicators = document.querySelectorAll('.step-indicator');
let currentStep = 0;

setInterval(() => {
    stepIndicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentStep);
    });
    currentStep = (currentStep + 1) % stepIndicators.length;
}, 800);

// ===== CARD TILT EFFECT =====
document.querySelectorAll('.project-card, .skill-category, .education-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;
        
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    });
});

// ===== IMAGE LOAD ANIMATION =====
const images = document.querySelectorAll('.hero-image, .about-image');
images.forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.8s ease';
    
    img.onload = () => {
        img.style.opacity = '1';
    };
    
    if (img.complete) {
        img.style.opacity = '1';
    }
});

// ===== COUNTER ANIMATION FOR STATS =====
function animateCounter(element, target, suffix = '', duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + suffix;
        }
    }, 16);
}

const statValues = document.querySelectorAll('.hero-stat-value');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const text = entry.target.textContent;
            const num = parseInt(text);
            if (!isNaN(num)) {
                animateCounter(entry.target, num, text.includes('%') ? '%' : '+');
            }
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statValues.forEach(stat => statObserver.observe(stat));

// ===== LOADING OPTIMIZATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

console.log('Portfolio loaded successfully! Built by Geoffrey Mutisya');