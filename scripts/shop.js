// ==========================================================================
// Shop-specific JavaScript for Taste the Diaspora TO
// ==========================================================================

// Initialize shop functionality when DOM is ready
function domReady(callback) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', callback);
    } else {
        callback();
    }
}

domReady(function() {
    initShop();
});

// ==========================================================================
// Shop Initialization
// ==========================================================================

function initShop() {
    initSizeSelector();
    initPayPalButtons();
    initProductTracking();
}

// ==========================================================================
// Size Selector for T-Shirt
// ==========================================================================

function initSizeSelector() {
    const sizeSelector = document.getElementById('tee-size');
    const hiddenSizeInput = document.getElementById('tee-size-hidden');
    
    if (!sizeSelector || !hiddenSizeInput) return;
    
    // Update hidden input when size changes
    sizeSelector.addEventListener('change', function() {
        const selectedSize = this.value;
        hiddenSizeInput.value = selectedSize;
        
        // Track size selection
        trackEvent('product_interaction', 'size_selected', {
            product: 'signature_tee',
            size: selectedSize
        });
        
        console.log('Size selected:', selectedSize);
    });
    
    // Set initial value
    hiddenSizeInput.value = sizeSelector.value;
}

// ==========================================================================
// PayPal Button Enhancement
// ==========================================================================

function initPayPalButtons() {
    const paypalButtons = document.querySelectorAll('.paypal-btn');
    
    paypalButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const form = this.closest('form');
            if (!form) return;
            
            const productName = form.querySelector('input[name="item_name"]')?.value || 'Unknown Product';
            const amount = form.querySelector('input[name="amount"]')?.value || '0';
            const size = form.querySelector('input[name="os0"]')?.value || null;
            
            // Track purchase intent
            trackEvent('purchase_intent', 'paypal_click', {
                product: productName,
                amount: amount,
                size: size,
                currency: 'CAD'
            });
            
            // Add loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<span>Processing...</span>';
            this.disabled = true;
            
            // Re-enable button after a short delay in case user cancels
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 3000);
            
            console.log('PayPal purchase initiated:', {
                product: productName,
                amount: amount,
                size: size
            });
        });
    });
}

// ==========================================================================
// Product Interaction Tracking
// ==========================================================================

function initProductTracking() {
    // Track product card views
    const productCards = document.querySelectorAll('.product-card');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const productTitle = entry.target.querySelector('.product-title')?.textContent || 'Unknown Product';
                    
                    trackEvent('product_view', 'card_viewed', {
                        product: productTitle.toLowerCase().replace(/\s+/g, '_')
                    });
                    
                    // Only track once per session
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '0px 0px -50px 0px'
        });
        
        productCards.forEach(card => observer.observe(card));
    }
    
    // Track image interactions
    const productImages = document.querySelectorAll('.product-image img');
    productImages.forEach(img => {
        img.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productTitle = productCard?.querySelector('.product-title')?.textContent || 'Unknown Product';
            
            trackEvent('product_interaction', 'image_clicked', {
                product: productTitle.toLowerCase().replace(/\s+/g, '_')
            });
        });
    });
    
    // Track feature list interactions
    const featureLists = document.querySelectorAll('.product-features');
    featureLists.forEach(list => {
        list.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productTitle = productCard?.querySelector('.product-title')?.textContent || 'Unknown Product';
            
            trackEvent('product_interaction', 'features_viewed', {
                product: productTitle.toLowerCase().replace(/\s+/g, '_')
            });
        });
    });
}

// ==========================================================================
// Shopping Cart Simulation (for future use)
// ==========================================================================

class ShoppingCart {
    constructor() {
        this.items = [];
        this.loadFromStorage();
    }
    
    addItem(product) {
        const existingItem = this.items.find(item => 
            item.name === product.name && item.size === product.size
        );
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1,
                id: Date.now() + Math.random()
            });
        }
        
        this.saveToStorage();
        this.updateCartDisplay();
        
        trackEvent('cart_interaction', 'item_added', {
            product: product.name,
            price: product.price,
            size: product.size || null
        });
    }
    
    removeItem(itemId) {
        const itemIndex = this.items.findIndex(item => item.id === itemId);
        if (itemIndex > -1) {
            const removedItem = this.items[itemIndex];
            this.items.splice(itemIndex, 1);
            this.saveToStorage();
            this.updateCartDisplay();
            
            trackEvent('cart_interaction', 'item_removed', {
                product: removedItem.name
            });
        }
    }
    
    getTotal() {
        return this.items.reduce((total, item) => {
            return total + (parseFloat(item.price) * item.quantity);
        }, 0);
    }
    
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }
    
    saveToStorage() {
        try {
            localStorage.setItem('tasteTheDiaspora_cart', JSON.stringify(this.items));
        } catch (e) {
            console.warn('Unable to save cart to localStorage:', e);
        }
    }
    
    loadFromStorage() {
        try {
            const saved = localStorage.getItem('tasteTheDiaspora_cart');
            if (saved) {
                this.items = JSON.parse(saved);
            }
        } catch (e) {
            console.warn('Unable to load cart from localStorage:', e);
            this.items = [];
        }
    }
    
    updateCartDisplay() {
        // Update cart counter if it exists
        const cartCounter = document.querySelector('.cart-counter');
        if (cartCounter) {
            const count = this.getItemCount();
            cartCounter.textContent = count;
            cartCounter.style.display = count > 0 ? 'block' : 'none';
        }
        
        // Trigger custom event for other components
        window.dispatchEvent(new CustomEvent('cartUpdated', {
            detail: {
                items: this.items,
                total: this.getTotal(),
                count: this.getItemCount()
            }
        }));
    }
    
    clear() {
        this.items = [];
        this.saveToStorage();
        this.updateCartDisplay();
        
        trackEvent('cart_interaction', 'cart_cleared');
    }
}

// ==========================================================================
// Price Formatting Utilities
// ==========================================================================

function formatPrice(price, currency = 'CAD') {
    const numPrice = parseFloat(price);
    if (isNaN(numPrice)) return price;
    
    return new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: currency
    }).format(numPrice);
}

function formatPriceSimple(price) {
    const numPrice = parseFloat(price);
    if (isNaN(numPrice)) return price;
    
    return `$${numPrice.toFixed(2)} CAD`;
}

// ==========================================================================
// Product Availability Checker (for future use)
// ==========================================================================

function checkProductAvailability(productId, size = null) {
    // This would normally make an API call to check inventory
    // For now, we'll simulate availability
    
    const availability = {
        'signature_tee': {
            'S': true,
            'M': true,
            'L': true,
            'XL': false // Simulate out of stock
        },
        'market_tote': true
    };
    
    if (size && typeof availability[productId] === 'object') {
        return availability[productId][size] || false;
    }
    
    return availability[productId] || true;
}

function updateAvailabilityDisplay() {
    // Update size selector based on availability
    const sizeSelector = document.getElementById('tee-size');
    if (sizeSelector) {
        Array.from(sizeSelector.options).forEach(option => {
            const isAvailable = checkProductAvailability('signature_tee', option.value);
            if (!isAvailable) {
                option.disabled = true;
                option.textContent += ' (Out of Stock)';
            }
        });
    }
    
    // Update buy buttons based on availability
    const buyButtons = document.querySelectorAll('.paypal-btn');
    buyButtons.forEach(button => {
        const form = button.closest('form');
        const productName = form?.querySelector('input[name="item_name"]')?.value;
        const size = form?.querySelector('input[name="os0"]')?.value;
        
        let productId = 'unknown';
        if (productName?.includes('Tee')) productId = 'signature_tee';
        if (productName?.includes('Tote')) productId = 'market_tote';
        
        const isAvailable = checkProductAvailability(productId, size);
        if (!isAvailable) {
            button.disabled = true;
            button.textContent = 'Out of Stock';
            button.classList.add('out-of-stock');
        }
    });
}

// ==========================================================================
// Initialize cart and run availability check
// ==========================================================================

// Create global cart instance
window.shoppingCart = new ShoppingCart();

// Check availability on page load
domReady(function() {
    updateAvailabilityDisplay();
});

// ==========================================================================
// Utility function for tracking (reuse from main.js)
// ==========================================================================

function trackEvent(action, category, data = {}) {
    // Console log for development
    console.log('Shop event tracked:', { action, category, data });
    
    // Call main tracking function if available
    if (typeof window.trackEvent === 'function') {
        window.trackEvent(action, category, data);
    }
    
    // Google Analytics 4 (when implemented)
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            ...data
        });
    }
}

// ==========================================================================
// Export for testing
// ==========================================================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ShoppingCart,
        formatPrice,
        formatPriceSimple,
        checkProductAvailability,
        trackEvent
    };
}