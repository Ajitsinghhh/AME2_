// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link[href^="#"]');

function updateActiveNav() {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Razorpay Payment Link
const RAZORPAY_PAYMENT_LINK = 'https://rzp.io/rzp/amecetexamination2026';

// Google Sheets Web App URL
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbznHv81cGmB1yT2wY82HsS-zzmwQu2KjQnNhfLk-mBEEzGlm2YqUILyZPl0xXR6aJED/exec';

// Function to send data to Google Sheets
async function sendToGoogleSheets(formData, formType) {
    if (!GOOGLE_SHEETS_URL || GOOGLE_SHEETS_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
        console.warn('Google Sheets URL not configured. Please set up Google Apps Script.');
        return false;
    }

    try {
        // Get current date/time in proper format (DD/MM/YYYY HH:MM:SS)
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const formattedTimestamp = `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;

        // Normalize field names for different forms
        const normalizedData = {
            fullName: formData.fullName || formData.contactName || formData.popupFullName || '',
            email: formData.email || formData.contactEmail || formData.popupEmail || '',
            mobile: formData.mobile || formData.contactMobile || formData.popupMobile || '',
            course: formData.course || formData.contactCourse || formData.popupCourse || '',
            qualification: formData.qualification || formData.contactQualification || formData.popupQualification || '',
            state: formData.state || formData.contactState || formData.popupState || '',
            city: formData.city || formData.contactCity || formData.popupCity || '',
            terms: formData.terms || formData.contactTerms || formData.popupTerms || '',
            formType: formType,
            timestamp: formattedTimestamp
        };

        const response = await fetch(GOOGLE_SHEETS_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(normalizedData)
        });

        // With no-cors mode, we can't read the response, but the data should be sent
        console.log('Data sent to Google Sheets:', normalizedData);
        return true;
    } catch (error) {
        console.error('Error sending to Google Sheets:', error);
        return false;
    }
}

// Form Handling
const applyForm = document.getElementById('applyForm');
const contactForm = document.getElementById('contactForm');

if (applyForm) {
    applyForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!data.fullName || !data.email || !data.mobile || !data.course || !data.qualification || !data.state || !data.terms) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Send data to Google Sheets
        await sendToGoogleSheets(data, 'application');
        
        // Show success modal with redirect message
        showSuccessModalWithRedirect();
        
        // Auto-redirect to Razorpay payment after 5 seconds (as fallback)
        setTimeout(() => {
            window.location.href = RAZORPAY_PAYMENT_LINK;
        }, 5000);
        
        // Reset form
        this.reset();
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!data.contactName || !data.contactEmail || !data.contactMobile || !data.contactCourse || !data.contactQualification || !data.contactState || !data.contactTerms) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Send data to Google Sheets
        await sendToGoogleSheets(data, 'contact');
        
        // Show success modal with redirect message
        showSuccessModalWithRedirect();
        
        // Auto-redirect to Razorpay payment after 5 seconds (as fallback)
        setTimeout(() => {
            window.location.href = RAZORPAY_PAYMENT_LINK;
        }, 5000);
        
        // Reset form
        this.reset();
    });
}

// Success Modal
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        // Reset modal content for regular submissions
        const modalText = document.getElementById('modalMessage');
        const continueBtn = document.getElementById('continuePaymentBtn');
        
        if (modalText) {
            modalText.textContent = 'Your details have been submitted successfully. Our counselor will contact you shortly.';
        }
        
        if (continueBtn) {
            continueBtn.style.display = 'none';
        }
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Success Modal with Redirect Message
function showSuccessModalWithRedirect() {
    const modal = document.getElementById('successModal');
    if (modal) {
        // Update modal content for payment redirect
        const modalText = document.getElementById('modalMessage');
        const continueBtn = document.getElementById('continuePaymentBtn');
        
        if (modalText) {
            modalText.textContent = 'Your details have been submitted successfully! Please proceed to payment to complete your application.';
        }
        
        if (continueBtn) {
            continueBtn.style.display = 'inline-block';
        }
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Redirect to Payment
function redirectToPayment() {
    window.location.href = RAZORPAY_PAYMENT_LINK;
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on outside click
const modal = document.getElementById('successModal');
if (modal) {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    if (question) {
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active', !isActive);
        });
    }
});

// Animate on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .course-card, .step-card, .testimonial-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Phone number validation
const phoneInputs = document.querySelectorAll('input[type="tel"]');

phoneInputs.forEach(input => {
    input.addEventListener('input', function(e) {
        // Remove non-numeric characters
        this.value = this.value.replace(/\D/g, '');
    });
});

// Form input animations
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
    
    // Check if input has value on load
    if (input.value) {
        input.parentElement.classList.add('focused');
    }
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (target === 100 ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (target === 100 ? '%' : '+');
        }
    }, 16);
}

// Animate stats when hero section is visible
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach((stat, index) => {
                    const target = index === 0 ? 500 : index === 1 ? 95 : 100;
                    setTimeout(() => {
                        animateCounter(stat, target);
                    }, index * 200);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(heroStats);
}

// Add loading state to buttons
const submitButtons = document.querySelectorAll('button[type="submit"]');

submitButtons.forEach(button => {
    button.addEventListener('click', function() {
        const form = this.closest('form');
        if (form && form.checkValidity()) {
            this.style.opacity = '0.7';
            this.style.pointerEvents = 'none';
            this.textContent = 'Submitting...';
            
            setTimeout(() => {
                this.style.opacity = '1';
                this.style.pointerEvents = 'auto';
                if (this.textContent === 'Submitting...') {
                    this.textContent = this.getAttribute('data-original-text') || 'Submit';
                }
            }, 2000);
        }
    });
    
    // Store original text
    button.setAttribute('data-original-text', button.textContent);
});

// Prevent form submission spam
let isSubmitting = false;

document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        if (isSubmitting) {
            e.preventDefault();
            return false;
        }
        
        isSubmitting = true;
        setTimeout(() => {
            isSubmitting = false;
        }, 3000);
    });
});

// Add smooth reveal animation to sections
const sectionsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        sectionsObserver.observe(section);
    });
    
    // First section should be visible immediately
    if (sections[0]) {
        sections[0].style.opacity = '1';
        sections[0].style.transform = 'translateY(0)';
    }
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Popup Form Modal - Show after 10 seconds
let popupFormShown = false;

function showPopupForm() {
    if (!popupFormShown) {
        const popupModal = document.getElementById('popupFormModal');
        if (popupModal) {
            popupModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            popupFormShown = true;
        }
    }
}

function closePopupForm() {
    const popupModal = document.getElementById('popupFormModal');
    if (popupModal) {
        popupModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Show popup form after 10 seconds
setTimeout(() => {
    showPopupForm();
}, 10000);

// Close popup on outside click
const popupFormModal = document.getElementById('popupFormModal');
if (popupFormModal) {
    popupFormModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closePopupForm();
        }
    });
}

// Popup Form Submission
const popupForm = document.getElementById('popupForm');
if (popupForm) {
    popupForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!data.popupFullName || !data.popupEmail || !data.popupMobile || !data.popupCourse || !data.popupQualification || !data.popupState || !data.popupTerms) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Send data to Google Sheets
        await sendToGoogleSheets(data, 'popup');
        
        // Close popup form
        closePopupForm();
        
        // Show success modal with redirect message
        showSuccessModalWithRedirect();
        
        // Auto-redirect to Razorpay payment after 5 seconds (as fallback)
        setTimeout(() => {
            window.location.href = RAZORPAY_PAYMENT_LINK;
        }, 5000);
        
        // Reset form
        this.reset();
    });
}

