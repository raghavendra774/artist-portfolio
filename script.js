// ============================================
// MODERN ARTIST PORTFOLIO - SMOOTH ANIMATIONS
// Using AOS + Intersection Observer (Free Tools)
// ============================================

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100,
    delay: 0,
    disable: 'mobile' // Disable on mobile for better performance
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== SMOOTH SCROLL FOR NAVIGATION LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== SKILL BARS ANIMATION =====
const skillObserverOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillItems = entry.target.querySelectorAll('.skill-item');
            
            skillItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('visible');
                    
                    // Animate progress bar
                    const progressBar = item.querySelector('.skill-progress');
                    if (progressBar) {
                        const width = progressBar.style.width;
                        progressBar.style.width = '0';
                        setTimeout(() => {
                            progressBar.style.width = width;
                        }, 100);
                    }
                }, index * 150);
            });
            
            skillObserver.unobserve(entry.target);
        }
    });
}, skillObserverOptions);

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// ===== MASTERPIECE ZOOM EFFECT =====
const masterpieceContainer = document.getElementById('masterpieceZoom');
if (masterpieceContainer) {
    const masterpieceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a class to trigger enhanced zoom when in view
                masterpieceContainer.classList.add('zoom-active');
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px'
    });
    
    masterpieceObserver.observe(masterpieceContainer);
}

const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxYear = document.getElementById('lightboxYear');
const lightboxMedium = document.getElementById('lightboxMedium');
const lightboxDescription = document.getElementById('lightboxDescription');

// Painting data
const paintings = [
    {
        image: 'images/5Tigers2.jpg',
        title: 'Five Tigers',
        year: '2024',
        medium: 'Digital Art',
        description: 'This exceptional piece represents the pinnacle of artistic achievement, showcasing mastery in composition, color theory, and emotional depth. The five tigers symbolize strength, courage, and artistic vision, captured in a moment of powerful beauty.'
    },
    {
        image: 'images/SnapInsta.to_503983179_1226878365407780_2229773594317144965_n.jpg',
        title: 'Creative Vision',
        year: '2024',
        medium: 'Digital Art',
        description: 'A vibrant exploration of creative expression through digital mediums.'
    },
    {
        image: 'images/SnapInsta.to_515536501_632958205811006_157904060191942362_n.jpg',
        title: 'Abstract Dreams',
        year: '2024',
        medium: 'Mixed Media',
        description: 'An abstract composition that blends multiple artistic techniques.'
    },
    {
        image: 'images/SnapInsta.to_515564449_602329422502351_1156378248496495118_n.jpg',
        title: 'Color Symphony',
        year: '2024',
        medium: 'Illustration',
        description: 'A harmonious blend of colors creating visual music.'
    },
    {
        image: 'images/SnapInsta.to_515726993_24904486102488059_2453228310660400589_n.jpg',
        title: 'Modern Expression',
        year: '2024',
        medium: 'Digital Design',
        description: 'Contemporary design principles meet artistic expression.'
    },
    {
        image: 'images/SnapInsta.to_517091632_1006889804664436_844588848480289926_n.jpg',
        title: 'Visual Poetry',
        year: '2024',
        medium: 'Concept Art',
        description: 'Where visual art meets poetic narrative.'
    },
    {
        image: 'images/SnapInsta.to_525324115_682163274830048_6849408299504030852_n.jpg',
        title: 'Artistic Journey',
        year: '2024',
        medium: 'Creative Design',
        description: 'A visual representation of the artistic journey.'
    }
];

let currentPaintingIndex = 0;

function openLightbox(index) {
    currentPaintingIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

function updateLightboxContent() {
    const painting = paintings[currentPaintingIndex];
    if (painting && lightboxImage) {
        lightboxImage.src = painting.image;
        lightboxImage.alt = painting.title;
        if (lightboxTitle) lightboxTitle.textContent = painting.title;
        if (lightboxYear) lightboxYear.textContent = painting.year;
        if (lightboxMedium) lightboxMedium.textContent = painting.medium;
        if (lightboxDescription) lightboxDescription.textContent = painting.description;
    }
}

function showNextPainting() {
    currentPaintingIndex = (currentPaintingIndex + 1) % paintings.length;
    updateLightboxContent();
}

function showPrevPainting() {
    currentPaintingIndex = (currentPaintingIndex - 1 + paintings.length) % paintings.length;
    updateLightboxContent();
}

// Open lightbox when clicking on painting frames
const paintingFrames = document.querySelectorAll('.painting-frame');
paintingFrames.forEach((frame, index) => {
    frame.addEventListener('click', () => {
        const paintingIndex = parseInt(frame.getAttribute('data-painting')) || index;
        openLightbox(paintingIndex);
    });
});

// Lightbox controls
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextPainting);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPrevPainting);
}

// Close lightbox when clicking on backdrop
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNextPainting();
        } else if (e.key === 'ArrowLeft') {
            showPrevPainting();
        }
    }
});

// ===== REMOVE OLD GALLERY PARALLAX (replaced with lightbox) =====
// The old gallery parallax code is no longer needed

// ===== CURSOR FOLLOW EFFECT (OPTIONAL - ELEGANT) =====
let cursor = null;

function createCursor() {
    cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid rgba(212, 175, 55, 0.5);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        display: none;
    `;
    document.body.appendChild(cursor);
}

// Only enable cursor on desktop
if (window.innerWidth > 768) {
    createCursor();
    
    document.addEventListener('mousemove', (e) => {
        if (cursor) {
            cursor.style.display = 'block';
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
        }
    });
    
    // Enlarge cursor on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .painting-frame, .contact-method');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursor) {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.borderColor = 'rgba(212, 175, 55, 0.8)';
            }
        });
        
        el.addEventListener('mouseleave', () => {
            if (cursor) {
                cursor.style.transform = 'scale(1)';
                cursor.style.borderColor = 'rgba(212, 175, 55, 0.5)';
            }
        });
    });
}

// ===== PARALLAX SCROLL EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    }
});

// ===== IMAGE LAZY LOADING WITH FADE IN =====
const imageObserverOptions = {
    threshold: 0.1,
    rootMargin: '50px'
};

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.6s ease';
            
            if (img.complete) {
                img.style.opacity = '1';
            } else {
                img.addEventListener('load', () => {
                    img.style.opacity = '1';
                });
            }
            
            imageObserver.unobserve(img);
        }
    });
}, imageObserverOptions);

// Observe all images
document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ===== BUTTON HOVER EFFECTS =====
const buttons = document.querySelectorAll('.cta-button, .cta-button-secondary, .view-more-btn');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===== CONTACT METHOD ANIMATIONS =====
const contactMethods = document.querySelectorAll('.contact-method');

contactMethods.forEach(method => {
    method.addEventListener('mouseenter', function() {
        const iconWrapper = this.querySelector('.contact-icon-wrapper');
        if (iconWrapper) {
            iconWrapper.style.transform = 'scale(1.1) rotate(5deg)';
        }
    });
    
    method.addEventListener('mouseleave', function() {
        const iconWrapper = this.querySelector('.contact-icon-wrapper');
        if (iconWrapper) {
            iconWrapper.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// ===== SCROLL TO TOP FUNCTIONALITY (OPTIONAL) =====
let scrollToTopBtn = null;

function createScrollToTop() {
    scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--accent-color);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(scrollToTopBtn);
}

createScrollToTop();

window.addEventListener('scroll', () => {
    if (scrollToTopBtn) {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll-heavy functions
const throttledScroll = throttle(() => {
    updateActiveNavLink();
}, 100);

window.addEventListener('scroll', throttledScroll);

// ===== CONSOLE MESSAGE =====
console.log('%c🎨 Artist Portfolio', 'color: #d4af37; font-size: 20px; font-weight: bold;');
console.log('%cCrafted with AOS animations and modern web design', 'color: #666; font-size: 14px;');

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});