// Initialize all components
document.addEventListener('DOMContentLoaded', function() {
    initPropertyFilters();
    initMortgageCalculator();
    initNewsletterForm();
    initSmoothScroll();
    initLazyLoading();
    initFormValidation();
    initAnalytics();
});

// Property filtering system
function initPropertyFilters() {
    const filterForm = document.getElementById('propertyFilter');
    if (filterForm) {
        filterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get filter values
            const propertyType = document.getElementById('propertyType').value;
            const bedrooms = document.getElementById('bedrooms').value;
            const priceRange = document.getElementById('priceRange').value;
            
            // Filter properties (AJAX call would go here)
            filterProperties(propertyType, bedrooms, priceRange);
        });
    }
}

function filterProperties(type, beds, price) {
    // Show loading spinner
    document.getElementById('propertyGrid').classList.add('opacity-50');
    
    // Simulate API call
    setTimeout(() => {
        // Filter logic here
        document.getElementById('propertyGrid').classList.remove('opacity-50');
        
        // Show notification
        showNotification('Properties filtered successfully!', 'success');
    }, 1000);
}

// Mortgage Calculator
function initMortgageCalculator() {
    const calcForm = document.getElementById('mortgageCalculator');
    if (calcForm) {
        calcForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const price = parseFloat(document.getElementById('homePrice').value);
            const downPayment = parseFloat(document.getElementById('downPayment').value);
            const interestRate = parseFloat(document.getElementById('interestRate').value) / 100 / 12;
            const loanTerm = parseFloat(document.getElementById('loanTerm').value) * 12;
            
            const loanAmount = price - downPayment;
            const monthlyPayment = (loanAmount * interestRate * Math.pow(1 + interestRate, loanTerm)) / 
                                  (Math.pow(1 + interestRate, loanTerm) - 1);
            
            document.getElementById('monthlyPayment').textContent = 
                '$' + monthlyPayment.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        });
    }
}

// Newsletter subscription
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            // Send to server
            subscribeToNewsletter(email);
        });
    }
}

function subscribeToNewsletter(email) {
    // Show loading
    showNotification('Subscribing...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Successfully subscribed to newsletter!', 'success');
    }, 1500);
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Form validation
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            if (!validateForm(form)) {
                e.preventDefault();
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'This field is required');
            isValid = false;
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
            showError(input, 'Please enter a valid email address');
            isValid = false;
        } else if (input.type === 'tel' && !isValidPhone(input.value)) {
            showError(input, 'Please enter a valid phone number');
            isValid = false;
        } else {
            removeError(input);
        }
    });
    
    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[\d\s-+()]{10,}$/.test(phone);
}

function showError(input, message) {
    const formGroup = input.closest('.form-group') || input.parentElement;
    let error = formGroup.querySelector('.error-message');
    
    if (!error) {
        error = document.createElement('div');
        error.className = 'error-message text-red-500 text-sm mt-1';
        formGroup.appendChild(error);
    }
    
    error.textContent = message;
    input.classList.add('border-red-500');
}

function removeError(input) {
    const formGroup = input.closest('.form-group') || input.parentElement;
    const error = formGroup.querySelector('.error-message');
    
    if (error) {
        error.remove();
    }
    
    input.classList.remove('border-red-500');
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-4 p-4 rounded-lg shadow-xl z-50 animate-slideIn ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        'bg-blue-500'
    } text-white`;
    
    notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="fas ${
                type === 'success' ? 'fa-check-circle' : 
                type === 'error' ? 'fa-exclamation-circle' : 
                'fa-info-circle'
            }"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Analytics tracking
function initAnalytics() {
    // Track page views
    trackPageView(window.location.pathname);
    
    // Track CTA clicks
    document.querySelectorAll('.btn-gold, .cta-button').forEach(btn => {
        btn.addEventListener('click', () => {
            trackEvent('cta_click', btn.textContent.trim());
        });
    });
    
    // Track property views
    document.querySelectorAll('.property-card .view-details').forEach(link => {
        link.addEventListener('click', () => {
            const propertyName = link.closest('.property-card').querySelector('h3').textContent;
            trackEvent('property_view', propertyName);
        });
    });
}

function trackPageView(page) {
    // Send to analytics service
    console.log('Page viewed:', page);
}

function trackEvent(category, action) {
    // Send to analytics service
    console.log('Event tracked:', category, action);
}

// Property search with live filtering
function initLiveSearch() {
    const searchInput = document.getElementById('propertySearch');
    if (searchInput) {
        searchInput.addEventListener('input', debounce((e) => {
            const searchTerm = e.target.value.toLowerCase();
            filterPropertiesLive(searchTerm);
        }, 300));
    }
}

function filterPropertiesLive(searchTerm) {
    const properties = document.querySelectorAll('.property-card');
    
    properties.forEach(property => {
        const title = property.querySelector('h3').textContent.toLowerCase();
        const location = property.querySelector('.location').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || location.includes(searchTerm)) {
            property.style.display = 'block';
        } else {
            property.style.display = 'none';
        }
    });
}

// Debounce function for performance
function debounce(func, wait) {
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

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLiveSearch();
    initPropertyFilters();
    initMortgageCalculator();
    initNewsletterForm();
    initSmoothScroll();
    initLazyLoading();
    initFormValidation();
    initAnalytics();
});