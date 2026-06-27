/* ==========================================
   Basa Tuckshop - Product Data & Storage
   ========================================== */

const DEFAULT_PRODUCTS = [
    // Snacks
    { id: 1, name: "Simba Chips", price: 12.00, category: "snacks", emoji: "\uD83E\uDD54", inStock: true },
    { id: 2, name: "Lays Chips", price: 14.00, category: "snacks", emoji: "\uD83C\uDF5F", inStock: true },
    { id: 3, name: "Doritos", price: 16.00, category: "snacks", emoji: "\uD83E\uDED4", inStock: true },
    { id: 4, name: "Popcorn", price: 8.00, category: "snacks", emoji: "\uD83C\uDF7F", inStock: true },
    { id: 5, name: "Biltong", price: 25.00, category: "snacks", emoji: "\uD83E\uDD69", inStock: true },
    { id: 6, name: "Peanuts", price: 10.00, category: "snacks", emoji: "\uD83E\uDD5C", inStock: true },

    // Drinks
    { id: 7, name: "Coca-Cola 500ml", price: 15.00, category: "drinks", emoji: "\uD83E\uDD64", inStock: true },
    { id: 8, name: "Fanta Orange", price: 15.00, category: "drinks", emoji: "\uD83C\uDF4A", inStock: true },
    { id: 9, name: "Water 500ml", price: 8.00, category: "drinks", emoji: "\uD83D\uDCA7", inStock: true },
    { id: 10, name: "Juice Box", price: 10.00, category: "drinks", emoji: "\uD83E\uDDC3", inStock: true },
    { id: 11, name: "Oros Juice", price: 5.00, category: "drinks", emoji: "\uD83C\uDF4B", inStock: true },
    { id: 12, name: "Ice Tea", price: 18.00, category: "drinks", emoji: "\uD83C\uDF75", inStock: true },

    // Meals
    { id: 13, name: "Cheese Burger", price: 35.00, category: "meals", emoji: "\uD83C\uDF54", inStock: true },
    { id: 14, name: "Hot Dog", price: 20.00, category: "meals", emoji: "\uD83C\uDF2D", inStock: true },
    { id: 15, name: "Toasted Sandwich", price: 25.00, category: "meals", emoji: "\uD83E\uDD6A", inStock: true },
    { id: 16, name: "Pie (Beef)", price: 22.00, category: "meals", emoji: "\uD83E\uDD67", inStock: true },
    { id: 17, name: "Vetkoek & Mince", price: 30.00, category: "meals", emoji: "\uD83E\uDED3", inStock: true },
    { id: 18, name: "Gatsby (Half)", price: 40.00, category: "meals", emoji: "\uD83C\uDF2F", inStock: true },
    { id: 19, name: "Pizza Slice", price: 18.00, category: "meals", emoji: "\uD83C\uDF55", inStock: true },
    { id: 20, name: "Bunny Chow", price: 35.00, category: "meals", emoji: "\uD83C\uDF5E", inStock: true },

    // Sweets
    { id: 21, name: "Bar One", price: 12.00, category: "sweets", emoji: "\uD83C\uDF6B", inStock: true },
    { id: 22, name: "Jelly Babies", price: 8.00, category: "sweets", emoji: "\uD83C\uDF6C", inStock: true },
    { id: 23, name: "Lollipop", price: 3.00, category: "sweets", emoji: "\uD83C\uDF6D", inStock: true },
    { id: 24, name: "Chappies Gum", price: 1.00, category: "sweets", emoji: "\uD83E\uDE9F", inStock: true },
    { id: 25, name: "Astros", price: 10.00, category: "sweets", emoji: "\uD83C\uDF6A", inStock: true },
    { id: 26, name: "Ghost Pops", price: 6.00, category: "sweets", emoji: "\uD83D\uDC7B", inStock: true },

    // Stationery
    { id: 27, name: "Blue Pen", price: 5.00, category: "stationery", emoji: "\uD83D\uDD8A\uFE0F", inStock: true },
    { id: 28, name: "Pencil", price: 3.00, category: "stationery", emoji: "\u270F\uFE0F", inStock: true },
    { id: 29, name: "Eraser", price: 4.00, category: "stationery", emoji: "\uD83E\uDEE7", inStock: true },
    { id: 30, name: "Ruler", price: 8.00, category: "stationery", emoji: "\uD83D\uDCCF", inStock: true },
    { id: 31, name: "Highlighter", price: 10.00, category: "stationery", emoji: "\uD83D\uDD8D\uFE0F", inStock: true },
    { id: 32, name: "A4 Exam Pad", price: 25.00, category: "stationery", emoji: "\uD83D\uDDD2\uFE0F", inStock: true },
];

function getProducts() {
    const stored = localStorage.getItem('basa_products');
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem('basa_products', JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
    localStorage.setItem('basa_products', JSON.stringify(products));
}

function getCart() {
    const stored = localStorage.getItem('basa_cart');
    return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
    localStorage.setItem('basa_cart', JSON.stringify(cart));
}

function getOrders() {
    const stored = localStorage.getItem('basa_orders');
    return stored ? JSON.parse(stored) : [];
}

function saveOrders(orders) {
    localStorage.setItem('basa_orders', JSON.stringify(orders));
}

function generateOrderId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = 'BSA-';
    for (let i = 0; i < 5; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

function formatPrice(price) {
    return 'R' + price.toFixed(2);
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return diffMins + ' min ago';
    if (diffHours < 24) return diffHours + 'h ago';

    return date.toLocaleDateString('en-ZA', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce(function(sum, item) { return sum + item.qty; }, 0);
    var badges = document.querySelectorAll('#cart-badge');
    badges.forEach(function(badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

function setupMobileNav() {
    var toggle = document.getElementById('nav-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    if (toggle && mobileNav) {
        toggle.addEventListener('click', function() {
            mobileNav.classList.toggle('show');
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartBadge();
    setupMobileNav();
});
