/**
 * ==========================================================================
 * SUNA GROCERIES & FRUITS - SIMPLIFIED JAVASCRIPT
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    console.log('Suna Groceries & Fruits - Website initialized');
    
    // ==========================================
    // 1. NAVIGATION
    // ==========================================
    initNavigation();
    
    // ==========================================
    // 2. HERO SLIDER
    // ==========================================
    initHeroSlider();
    
    // ==========================================
    // 3. PRODUCT ACTIONS
    // ==========================================
    initProductActions();
    
    // ==========================================
    // 4. CART MANAGEMENT
    // ==========================================
    initCartManagement();
    
    // ==========================================
    // 5. FLASH DEALS COUNTDOWN
    // ==========================================
    initFlashDeals();
    
    // ==========================================
    // 6. NEWSLETTER
    // ==========================================
    initNewsletter();
    
    // ==========================================
    // 7. BACK TO TOP
    // ==========================================
    initBackToTop();
    
    // ==========================================
    // 8. TOAST NOTIFICATIONS
    // ==========================================
    initToastNotifications();
    
    // ==========================================
    // 9. SCROLL ANIMATIONS
    // ==========================================
    initScrollAnimations();
    
    // ==========================================
    // 10. FORM VALIDATION
    // ==========================================
    initFormValidation();
    
    // ==========================================
    // 11. WHATSAPP BUTTON
    // ==========================================
    initWhatsAppButton();
});

// ==========================================
// NAVIGATION
// ==========================================
function initNavigation() {
    // Mobile Menu
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });
        
        // Close mobile menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('open');
                hamburger.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // Search Overlay
    const searchToggle = document.getElementById('searchToggle');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    
    if (searchToggle && searchOverlay) {
        searchToggle.addEventListener('click', function() {
            searchOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            setTimeout(function() {
                const input = document.getElementById('searchInput');
                if (input) input.focus();
            }, 300);
        });
        
        if (searchClose) {
            searchClose.addEventListener('click', function() {
                searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        
        searchOverlay.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Sticky Header
    const header = document.getElementById('mainHeader');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 10) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// ==========================================
// HERO SLIDER
// ==========================================
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const progressBar = document.querySelector('.slider-progress .progress-bar');
    
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    let slideInterval = null;
    const slideDelay = 5000;
    
    function goToSlide(index) {
        slides.forEach(function(slide) { slide.classList.remove('active'); });
        dots.forEach(function(dot) { dot.classList.remove('active'); });
        
        slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
        
        currentSlide = index;
        
        if (progressBar) {
            progressBar.style.transition = 'none';
            progressBar.style.width = '0%';
            setTimeout(function() {
                progressBar.style.transition = 'width ' + (slideDelay / 1000) + 's linear';
                progressBar.style.width = '100%';
            }, 50);
        }
    }
    
    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }
    
    function prevSlide() {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
    }
    
    function startAutoSlide() {
        if (slideInterval) clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, slideDelay);
    }
    
    function stopAutoSlide() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            stopAutoSlide();
            setTimeout(startAutoSlide, 5000);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
            stopAutoSlide();
            setTimeout(startAutoSlide, 5000);
        });
    }
    
    dots.forEach(function(dot, index) {
        dot.addEventListener('click', function() {
            goToSlide(index);
            stopAutoSlide();
            setTimeout(startAutoSlide, 5000);
        });
    });
    
    startAutoSlide();
}

// ==========================================
// PRODUCT ACTIONS
// ==========================================
function initProductActions() {
    // Quantity Selectors
    document.querySelectorAll('.quantity-selector').forEach(function(selector) {
        const minusBtn = selector.querySelector('.qty-btn.minus');
        const plusBtn = selector.querySelector('.qty-btn.plus');
        const input = selector.querySelector('.qty-input');
        
        if (minusBtn && plusBtn && input) {
            minusBtn.addEventListener('click', function() {
                let value = parseInt(input.value) || 1;
                if (value > 1) {
                    input.value = value - 1;
                    input.dispatchEvent(new Event('change'));
                }
            });
            
            plusBtn.addEventListener('click', function() {
                let value = parseInt(input.value) || 1;
                const max = parseInt(input.getAttribute('max')) || 10;
                if (value < max) {
                    input.value = value + 1;
                    input.dispatchEvent(new Event('change'));
                }
            });
        }
    });
    
    // Add to Cart
    document.querySelectorAll('.add-to-cart').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productName = this.getAttribute('data-product') || 'Product';
            const price = parseFloat(this.getAttribute('data-price')) || 0;
            const quantityInput = this.closest('.product-actions')?.querySelector('.qty-input');
            const quantity = quantityInput ? parseInt(quantityInput.value) || 1 : 1;
            
            addToCart(productName, price, quantity);
            
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.classList.add('btn-success');
            setTimeout(function() {
                this.innerHTML = originalText;
                this.classList.remove('btn-success');
            }.bind(this), 1500);
        });
    });
    
    // Wishlist
    document.querySelectorAll('.product-wishlist, .btn-wishlist').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon) {
                icon.className = this.classList.contains('active') ? 'fas fa-heart' : 'far fa-heart';
                showToast(
                    this.classList.contains('active') ? 'Added to wishlist!' : 'Removed from wishlist',
                    this.classList.contains('active') ? 'success' : 'info'
                );
            }
        });
    });
    
    // Buy Now
    document.querySelectorAll('.buy-now').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productName = this.getAttribute('data-product') || 'Product';
            const price = parseFloat(this.getAttribute('data-price')) || 0;
            const quantityInput = this.closest('.product-actions')?.querySelector('.qty-input');
            const quantity = quantityInput ? parseInt(quantityInput.value) || 1 : 1;
            
            addToCart(productName, price, quantity);
            window.location.href = 'checkout.html';
        });
    });
}

// ==========================================
// CART MANAGEMENT
// ==========================================
let cart = [];

function initCartManagement() {
    try {
        const savedCart = localStorage.getItem('sunaCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
    } catch (e) {
        cart = [];
    }
    updateCartBadge();
    updateCartPage();
}

function addToCart(productName, price, quantity) {
    if (!productName || price <= 0 || quantity <= 0) {
        showToast('Invalid product', 'error');
        return;
    }
    
    const existingItem = cart.find(function(item) {
        return item.name === productName;
    });
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: Date.now(),
            name: productName,
            price: price,
            quantity: quantity,
            image: 'images/products/default.jpg'
        });
    }
    
    try {
        localStorage.setItem('sunaCart', JSON.stringify(cart));
    } catch (e) {
        console.error('Could not save cart:', e);
    }
    
    updateCartBadge();
    updateCartPage();
    showToast(productName + ' added to cart!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(function(item) {
        return item.id !== productId;
    });
    try {
        localStorage.setItem('sunaCart', JSON.stringify(cart));
    } catch (e) {
        console.error('Could not save cart:', e);
    }
    updateCartBadge();
    updateCartPage();
}

function getCartCount() {
    return cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);
}

function getCartTotal() {
    return cart.reduce(function(total, item) {
        return total + (item.price * item.quantity);
    }, 0);
}

function updateCartBadge() {
    const badges = document.querySelectorAll('#cartBadge, .cart-count');
    const count = getCartCount();
    badges.forEach(function(badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    });
}

function updateCartPage() {
    const cartContainer = document.getElementById('cartItems');
    if (!cartContainer) return;
    
    const totalElement = document.getElementById('cartTotal');
    const subtotalElement = document.getElementById('cartSubtotal');
    const emptyMessage = document.getElementById('emptyCart');
    const itemCount = document.getElementById('cartItemCount');
    
    if (cart.length === 0) {
        if (emptyMessage) emptyMessage.style.display = 'block';
        cartContainer.innerHTML = '';
        if (totalElement) totalElement.textContent = 'KSh 0.00';
        if (subtotalElement) subtotalElement.textContent = 'KSh 0.00';
        if (itemCount) itemCount.textContent = '0 items';
        return;
    }
    
    if (emptyMessage) emptyMessage.style.display = 'none';
    if (itemCount) itemCount.textContent = cart.length + ' items';
    
    let html = '';
    cart.forEach(function(item) {
        html += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='images/default-product.jpg'">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">KSh ${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-selector">
                        <button class="qty-btn minus" data-id="${item.id}">-</button>
                        <input type="number" class="qty-input" value="${item.quantity}" min="1" max="10" data-id="${item.id}">
                        <button class="qty-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="btn btn-danger btn-sm remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="cart-item-subtotal">
                    KSh ${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
        `;
    });
    cartContainer.innerHTML = html;
    
    // Update totals
    const total = getCartTotal();
    const delivery = total > 2000 ? 0 : 200;
    const discount = 0;
    const finalTotal = total + delivery - discount;
    
    if (subtotalElement) subtotalElement.textContent = 'KSh ' + total.toFixed(2);
    if (document.getElementById('cartDelivery')) {
        document.getElementById('cartDelivery').textContent = 'KSh ' + delivery.toFixed(2);
    }
    if (document.getElementById('cartDiscount')) {
        document.getElementById('cartDiscount').textContent = '-KSh ' + discount.toFixed(2);
    }
    if (totalElement) totalElement.textContent = 'KSh ' + finalTotal.toFixed(2);
    
    // Attach event listeners
    cartContainer.querySelectorAll('.qty-btn.minus').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = cart.find(function(i) { return i.id === id; });
            if (item && item.quantity > 1) {
                item.quantity--;
                localStorage.setItem('sunaCart', JSON.stringify(cart));
                updateCartBadge();
                updateCartPage();
            } else if (item) {
                removeFromCart(id);
            }
        });
    });
    
    cartContainer.querySelectorAll('.qty-btn.plus').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const item = cart.find(function(i) { return i.id === id; });
            if (item && item.quantity < 10) {
                item.quantity++;
                localStorage.setItem('sunaCart', JSON.stringify(cart));
                updateCartBadge();
                updateCartPage();
            }
        });
    });
    
    cartContainer.querySelectorAll('.qty-input').forEach(function(input) {
        input.addEventListener('change', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const value = parseInt(this.value) || 1;
            const item = cart.find(function(i) { return i.id === id; });
            if (item && value > 0 && value <= 10) {
                item.quantity = value;
                localStorage.setItem('sunaCart', JSON.stringify(cart));
                updateCartBadge();
                updateCartPage();
            } else if (item) {
                removeFromCart(id);
            }
        });
    });
    
    cartContainer.querySelectorAll('.remove-item').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            removeFromCart(id);
        });
    });
}

// ==========================================
// FLASH DEALS COUNTDOWN
// ==========================================
function initFlashDeals() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!hoursEl || !minutesEl || !secondsEl) return;
    
    const targetTime = new Date();
    targetTime.setHours(targetTime.getHours() + 24);
    targetTime.setMinutes(0);
    targetTime.setSeconds(0);
    
    function updateCountdown() {
        const now = new Date();
        let diff = Math.floor((targetTime - now) / 1000);
        
        if (diff <= 0) {
            targetTime.setDate(targetTime.getDate() + 1);
            diff = Math.floor((targetTime - now) / 1000);
        }
        
        const hours = Math.floor(diff / 3600);
        const minutes = Math.floor((diff % 3600) / 60);
        const seconds = diff % 60;
        
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ==========================================
// NEWSLETTER
// ==========================================
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = document.getElementById('newsletterEmail');
        const consentInput = document.getElementById('newsletterConsent');
        const feedback = document.getElementById('newsletterFeedback');
        
        if (!emailInput || !consentInput || !feedback) return;
        
        const email = emailInput.value.trim();
        const consent = consentInput.checked;
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            feedback.className = 'form-feedback error';
            feedback.textContent = 'Please enter a valid email address';
            return;
        }
        
        if (!consent) {
            feedback.className = 'form-feedback error';
            feedback.textContent = 'Please accept the privacy policy';
            return;
        }
        
        feedback.className = 'form-feedback success';
        feedback.textContent = 'Thank you for subscribing! Check your email for a 10% discount code.';
        emailInput.value = '';
        consentInput.checked = false;
        showToast('Subscribed successfully!', 'success');
    });
}

// ==========================================
// BACK TO TOP
// ==========================================
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
    
    btn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type) {
    const toast = document.getElementById('toastNotification');
    const messageElement = document.getElementById('toastMessage');
    const iconElement = toast?.querySelector('.toast-icon i');
    
    if (!toast || !messageElement) return;
    
    messageElement.textContent = message || 'Notification';
    
    if (iconElement) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        iconElement.className = 'fas ' + (icons[type] || icons.info);
    }
    
    const colors = {
        success: '#43A047',
        error: '#D32F2F',
        warning: '#FBC02D',
        info: '#1976D2'
    };
    toast.style.borderLeftColor = colors[type] || colors.info;
    
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(function() {
        toast.classList.remove('show');
    }, 3000);
}

function initToastNotifications() {
    const toast = document.getElementById('toastNotification');
    const closeBtn = document.getElementById('toastClose');
    
    if (closeBtn && toast) {
        closeBtn.addEventListener('click', function() {
            toast.classList.remove('show');
            clearTimeout(toast._timeout);
        });
    }
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.feature-card, .category-card, .product-card, .testimonial-card, .step-item, .flash-deal-card, .partner-item');
    
    if (elements.length === 0) return;
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // Fallback for already visible elements
    setTimeout(function() {
        elements.forEach(function(element) {
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }, 100);
}

// ==========================================
// FORM VALIDATION
// ==========================================
function initFormValidation() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail')?.value.trim();
            const password = document.getElementById('loginPassword')?.value;
            
            if (!email || !password) {
                showToast('Please fill in all fields', 'error');
                return;
            }
            
            if (password.length < 6) {
                showToast('Password must be at least 6 characters', 'error');
                return;
            }
            
            showToast('Login successful!', 'success');
            setTimeout(function() {
                window.location.href = 'account.html';
            }, 1000);
        });
    }
    
    // Register Form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName')?.value.trim();
            const phone = document.getElementById('registerPhone')?.value.trim();
            const email = document.getElementById('registerEmail')?.value.trim();
            const password = document.getElementById('registerPassword')?.value;
            const confirmPassword = document.getElementById('registerConfirmPassword')?.value;
            
            if (!name || !phone || !email || !password || !confirmPassword) {
                showToast('Please fill in all fields', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('Please enter a valid email address', 'error');
                return;
            }
            
            if (password.length < 6) {
                showToast('Password must be at least 6 characters', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showToast('Passwords do not match', 'error');
                return;
            }
            
            showToast('Registration successful! Please login.', 'success');
            setTimeout(function() {
                window.location.href = 'login.html';
            }, 1500);
        });
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('contactName')?.value.trim();
            const phone = document.getElementById('contactPhone')?.value.trim();
            const email = document.getElementById('contactEmail')?.value.trim();
            const subject = document.getElementById('contactSubject')?.value.trim();
            const message = document.getElementById('contactMessage')?.value.trim();
            
            if (!name || !phone || !email || !subject || !message) {
                showToast('Please fill in all fields', 'error');
                return;
            }
            
            if (message.length < 10) {
                showToast('Message must be at least 10 characters', 'error');
                return;
            }
            
            showToast('Message sent successfully!', 'success');
            this.reset();
        });
    }
}

// ==========================================
// WHATSAPP BUTTON
// ==========================================
function initWhatsAppButton() {
    const btn = document.getElementById('floatingWhatsApp');
    if (!btn) return;
    
    const phoneNumber = '254712345678';
    const message = 'Hello! I would like to place an order from Suna Groceries & Fruits.';
    btn.setAttribute('href', 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(message));
    btn.setAttribute('target', '_blank');
}