// ============================================
// SMOOTH SCROLL FUNCTIONALITY
// ============================================

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// HERO CIRCLE CLICK HANDLER
// ============================================

const heroCircle = document.getElementById('heroCircle');
if (heroCircle) {
    heroCircle.addEventListener('click', function() {
        const getToKnowSection = document.getElementById('get-to-know');
        if (getToKnowSection) {
            getToKnowSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// ============================================
// OPTIONS CARDS SCROLL FUNCTIONALITY
// ============================================

const optionCards = document.querySelectorAll('.option-card');
optionCards.forEach(card => {
    card.addEventListener('click', function() {
        const targetId = this.getAttribute('data-scroll');
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// SCROLL ANIMATIONS (FADE IN ON SCROLL)
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in animation to sections
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeInObserver.observe(section);
});

// ============================================
// GALLERY ITEM HOVER EFFECT ENHANCEMENT
// ============================================

const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// ============================================
// SCROLL TO TOP ON PAGE LOAD
// ============================================

window.addEventListener('load', function() {
    window.scrollTo(0, 0);
});

// ============================================
// CONTACT INFO COPY TO CLIPBOARD
// ============================================

const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
    item.addEventListener('click', function() {
        const text = this.querySelector('span').textContent;
        
        // Modern clipboard API
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                // Create temporary feedback element
                const feedback = document.createElement('span');
                feedback.textContent = ' (Copied!)';
                feedback.style.color = '#8b7355';
                feedback.style.fontSize = '0.9rem';
                feedback.style.marginLeft = '0.5rem';
                this.appendChild(feedback);
                
                // Remove feedback after 2 seconds
                setTimeout(() => {
                    feedback.remove();
                }, 2000);
            });
        }
    });
});

// ============================================
// HERO CIRCLE PULSE ANIMATION
// ============================================

const pulseCircle = () => {
    if (heroCircle) {
        heroCircle.style.animation = 'pulse 2s infinite';
    }
};

// Add CSS animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            box-shadow: 0 0 0 0 rgba(139, 115, 85, 0.4);
        }
        50% {
            box-shadow: 0 0 0 20px rgba(139, 115, 85, 0);
        }
    }
`;
document.head.appendChild(style);

// Start pulse animation after page load
window.addEventListener('load', pulseCircle);

// ============================================
// PARALLAX EFFECT FOR HERO SECTION
// ============================================

window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection && scrolled < window.innerHeight) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroSection.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});