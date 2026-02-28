// --- Mock Data for Products ---
const products = [
    {
        id: 1,
        name: "HP Omen 15 RGB Backlit Keyboard Replacement",
        brand: "HP",
        category: "keyboard",
        price: 45.99,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=600",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Dell XPS 15 9500 Motherboard (i7-10750H, GTX 1650 Ti)",
        brand: "Dell",
        category: "motherboard",
        price: 349.00,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
        badge: "Premium"
    },
    {
        id: 3,
        name: "Asus ROG Zephyrus G14 120Hz IPS Display Panel",
        brand: "Asus",
        category: "screen",
        price: 120.50,
        image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&q=80&w=600",
        badge: "High Refresh"
    },
    {
        id: 4,
        name: "Extended Precision Gaming Mouse Pad - HP Omen Edition",
        brand: "HP",
        category: "mousepad",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1615663245857-ac1e653ea318?auto=format&fit=crop&q=80&w=600",
        badge: "Accessory"
    },
    {
        id: 5,
        name: "Dell Alienware M15 R3 CherryMX Mechanical Keyboard",
        brand: "Dell",
        category: "keyboard",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600",
        badge: "New"
    },
    {
        id: 6,
        name: "Asus Prime B450M-A II Motherboard (AM4)",
        brand: "Asus",
        category: "motherboard",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=600",
        badge: "Value"
    }
];

// --- State ---
let cart = [];

// --- DOM Elements ---
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartDrawer = document.getElementById('cart-drawer');
const overlay = document.getElementById('overlay');
const cartBadge = document.getElementById('cart-badge');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const navbar = document.getElementById('navbar');

// --- Functions ---

// 1. Render Products
function renderProducts(filterCategory = 'all') {
    productGrid.innerHTML = '';
    
    const filteredProducts = filterCategory === 'all' 
        ? products 
        : products.filter(p => p.category === filterCategory);

    // Staggered animation effect
    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="product-image-container">
                <span class="part-badge">${product.badge}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="brand-tag">${product.brand}</div>
            <h3>${product.name}</h3>
            <div class="product-card-footer">
                <span class="price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Add to Cart">
                    <i class='bx bx-plus'></i>
                </button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// 2. Filter Handling
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Render filtered
        const category = btn.getAttribute('data-filter');
        renderProducts(category);
    });
});

// 3. Cart Functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    
    // Animate cart button
    cartBtn.classList.add('bump');
    setTimeout(() => cartBtn.classList.remove('bump'), 300);
    
    // Optional: Auto open cart
    // openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty.</div>';
    } else {
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                    <div class="cart-item-actions">
                        <div class="qty-controls">
                            <button onclick="updateQuantity(${item.id}, -1)"><i class='bx bx-minus'></i></button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)"><i class='bx bx-plus'></i></button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})"><i class='bx bx-trash'></i></button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(el);
        });
    }
    
    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
}

// 4. Cart Drawer Toggle
function openCart() {
    cartDrawer.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

// 5. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});

// Add CSS keyframe for bump animation dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes bump {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
    .bump {
        animation: bump 0.3s ease-out;
    }
`;
document.head.appendChild(style);
