// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Dashboard Stats Counter Animation
const animateCounters = () => {
    document.querySelectorAll('.stat-num[data-target]').forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString('bn-BD');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString('bn-BD');
            }
        };
        updateCounter();
    });
};

// Typing Effect for Activity
const activityMessages = [
    '✅ নতুন ভর্তি আবেদন - রহিম আহমেদ (৬ষ্ঠ শ্রেণি)',
    '💳 পেমেন্ট সম্পন্ন - ৳৫,০০০ (করিম সাহেব)',
    '📢 নোটিশ প্রকাশিত - বার্ষিক পরীক্ষার সময়সূচি',
    '👨‍🎓 নতুন শিক্ষার্থী যোগ হয়েছে - ফাতেমা খাতুন',
    '📊 মাসিক রিপোর্ট তৈরি সম্পন্ন',
    '✅ উপস্থিতি আপডেট - ৬ষ্ঠ শ্রেণি (৯৫%)'
];

let messageIndex = 0;
let charIndex = 0;
const activityText = document.querySelector('.activity-text');

const typeMessage = () => {
    if (!activityText) return;
    
    const currentMessage = activityMessages[messageIndex];
    
    if (charIndex < currentMessage.length) {
        activityText.textContent = currentMessage.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(typeMessage, 50);
    } else {
        setTimeout(() => {
            charIndex = 0;
            messageIndex = (messageIndex + 1) % activityMessages.length;
            activityText.textContent = '';
            setTimeout(typeMessage, 500);
        }, 3000);
    }
};

// Start animations when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            typeMessage();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// Dashboard Panel Switching
document.querySelectorAll('.sidebar-item[data-panel]').forEach(item => {
    item.addEventListener('click', () => {
        const panelId = item.getAttribute('data-panel');
        
        // Update sidebar active state
        document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        // Show selected panel
        document.querySelectorAll('.dashboard-panel').forEach(p => p.classList.remove('active'));
        const targetPanel = document.getElementById('panel-' + panelId);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }
    });
});

// Form submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    
    // Show success message (in real app, send to server)
    alert('ধন্যবাদ! আপনার মেসেজ পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।');
    contactForm.reset();
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Add animation to all animatable elements
const animatableElements = [
    '.section-header',
    '.service-card',
    '.tech-category',
    '.feature-item',
    '.pricing-card',
    '.contact-item',
    '.phone-wrapper-realistic'
];

animatableElements.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
});

// Phone Resize Handle (Mobile)
const phoneResizeHandle = document.getElementById('phoneResizeHandle');
const phoneFrame = document.getElementById('phoneFrame');

if (phoneResizeHandle && phoneFrame) {
    let isResizing = false;
    let startX, startY, startWidth, startHeight;

    const startResize = (e) => {
        isResizing = true;
        const touch = e.touches ? e.touches[0] : e;
        startX = touch.clientX;
        startY = touch.clientY;
        startWidth = phoneFrame.offsetWidth;
        startHeight = phoneFrame.offsetHeight;
        document.body.style.userSelect = 'none';
    };

    const doResize = (e) => {
        if (!isResizing) return;
        e.preventDefault();
        const touch = e.touches ? e.touches[0] : e;
        const deltaX = touch.clientX - startX;
        const deltaY = touch.clientY - startY;
        
        const newWidth = Math.min(Math.max(startWidth + deltaX, 220), 400);
        const newHeight = Math.min(Math.max(startHeight + deltaY, 450), 800);
        
        phoneFrame.style.width = newWidth + 'px';
        phoneFrame.style.height = newHeight + 'px';
    };

    const stopResize = () => {
        isResizing = false;
        document.body.style.userSelect = '';
    };

    // Touch events
    phoneResizeHandle.addEventListener('touchstart', startResize, { passive: false });
    document.addEventListener('touchmove', doResize, { passive: false });
    document.addEventListener('touchend', stopResize);

    // Mouse events
    phoneResizeHandle.addEventListener('mousedown', startResize);
    document.addEventListener('mousemove', doResize);
    document.addEventListener('mouseup', stopResize);
}
