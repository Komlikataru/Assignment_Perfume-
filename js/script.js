// ==================== Global Variables ====================
const galleryImages = [
    'public/product-pink.png',
    'public/product-purple.png',
    'public/product-red.png',
    'public/product-pink.png'
];

let currentImageIndex = 0;

// ==================== Mobile Menu ====================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        nav.classList.toggle('open');
    });

    // Close menu when clicking on a link
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            nav.classList.remove('open');
        });
    });
});

// ==================== Gallery Functionality ====================
function updateGallery() {
    const mainImage = document.getElementById('mainImage');
    mainImage.src = galleryImages[currentImageIndex];

    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === currentImageIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    // Update thumbnails
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumb, index) => {
        if (index === currentImageIndex) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

// Previous button
document.getElementById('prevBtn').addEventListener('click', function() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateGallery();
});

// Next button
document.getElementById('nextBtn').addEventListener('click', function() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateGallery();
});

// Dots
document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', function() {
        currentImageIndex = parseInt(this.getAttribute('data-index'));
        updateGallery();
    });
});

// Thumbnails
document.querySelectorAll('.thumbnail').forEach(thumb => {
    thumb.addEventListener('click', function() {
        currentImageIndex = parseInt(this.getAttribute('data-index'));
        updateGallery();
    });
});

// ==================== Radio Button Functionality ====================
function generateAddToCartLink() {
    const fragranceRadios = document.querySelectorAll('.fragrance-radio');
    const purchaseRadios = document.querySelectorAll('.purchase-radio');
    
    let selectedFragrance = '';
    let selectedPurchase = '';
    
    fragranceRadios.forEach(radio => {
        if (radio.checked) {
            selectedFragrance = radio.value;
        }
    });
    
    purchaseRadios.forEach(radio => {
        if (radio.checked) {
            selectedPurchase = radio.value;
        }
    });
    
    // Generate link based on combinations (9 variations)
    const linkMap = {
        'single-pink-monthly': 'https://shop.gtg.com/pink-monthly',
        'single-pink-quarterly': 'https://shop.gtg.com/pink-quarterly',
        'single-pink-annual': 'https://shop.gtg.com/pink-annual',
        'single-purple-monthly': 'https://shop.gtg.com/purple-monthly',
        'single-purple-quarterly': 'https://shop.gtg.com/purple-quarterly',
        'single-purple-annual': 'https://shop.gtg.com/purple-annual',
        'single-red-monthly': 'https://shop.gtg.com/red-monthly',
        'single-red-quarterly': 'https://shop.gtg.com/red-quarterly',
        'single-red-annual': 'https://shop.gtg.com/red-annual'
    };
    
    const key = `${selectedFragrance}-${selectedPurchase}`;
    const link = linkMap[key] || 'https://shop.gtg.com/cart';
    
    return link;
}

function updateAddToCartButton() {
    const addToCartBtn = document.getElementById('addToCartBtn');
    addToCartBtn.href = generateAddToCartLink();
}

// Listen to fragrance radio changes
document.querySelectorAll('.fragrance-radio').forEach(radio => {
    radio.addEventListener('change', function() {
        updateAddToCartButton();
    });
});

// Listen to purchase radio changes
document.querySelectorAll('.purchase-radio').forEach(radio => {
    radio.addEventListener('change', function() {
        updateAddToCartButton();
    });
});

// Initialize button on load
updateAddToCartButton();

// ==================== Accordion Functionality ====================
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', function() {
        const accordionItem = this.parentElement;
        accordionItem.classList.toggle('open');
    });
});

// ==================== Number Count-Up Animation ====================
function animateCountUp() {
    const statCounts = document.querySelectorAll('.stat-count');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const startTime = Date.now();
                const startValue = 0;
                
                entry.target.classList.add('animated');
                
                function updateCount() {
                    const currentTime = Date.now() - startTime;
                    const progress = Math.min(currentTime / duration, 1);
                    const currentValue = Math.floor(progress * (target - startValue) + startValue);
                    
                    entry.target.textContent = currentValue + '%';
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    }
                }
                
                updateCount();
            }
        });
    }, observerOptions);
    
    statCounts.forEach(count => {
        observer.observe(count);
    });
}

// Call the animation function when DOM is ready
document.addEventListener('DOMContentLoaded', animateCountUp);

// ==================== Smooth Scroll ====================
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

// ==================== Lazy Loading Images ====================
if ('IntersectionObserver' in window) {
    const imageElements = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    imageElements.forEach(img => imageObserver.observe(img));
}

// ==================== Form Validation ====================
document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email && email.includes('@')) {
            alert('Thank you for subscribing!');
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address');
        }
    });
});

// ==================== Button Click Handlers ====================
document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const shopSection = document.getElementById('shop');
        if (shopSection) {
            shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ==================== Window Resize Handler ====================
window.addEventListener('resize', function() {
    // Handle responsive behavior
    if (window.innerWidth > 768) {
        const hamburger = document.getElementById('hamburger');
        const nav = document.getElementById('nav');
        hamburger.classList.remove('active');
        nav.classList.remove('open');
    }
});

console.log('GTG Perfumes website loaded successfully!');
