/* ==========================================
   Basa Tuckshop - Main App (Storefront)
   ========================================== */

var currentCategory = 'all';
var searchQuery = '';

function renderProducts() {
    var products = getProducts();
    var grid = document.getElementById('products-grid');
    var emptyState = document.getElementById('empty-state');

    var filtered = products.filter(function(p) {
        var matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        var matchesSearch = searchQuery === '' ||
            p.name.toLowerCase().indexOf(searchQuery.toLowerCase()) !== -1;
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    grid.style.display = 'grid';
    emptyState.style.display = 'none';

    grid.innerHTML = filtered.map(function(product) {
        return '<div class="product-card ' + (product.inStock ? '' : 'out-of-stock') + '">' +
            '<div class="product-emoji">' + product.emoji + '</div>' +
            '<div class="product-info">' +
                '<span class="product-category-badge ' + product.category + '">' + product.category + '</span>' +
                '<h3 class="product-name">' + product.name + '</h3>' +
                '<div class="product-bottom">' +
                    '<span class="product-price">' + formatPrice(product.price) + '</span>' +
                    '<button class="add-to-cart-btn" onclick="addToCart(' + product.id + ')" ' +
                        (product.inStock ? '' : 'disabled') + ' title="Add to cart">' +
                        '<i class="fas fa-plus"></i>' +
                    '</button>' +
                '</div>' +
            '</div>' +
        '</div>';
    }).join('');
}

function filterByCategory(category, btn) {
    currentCategory = category;
    document.querySelectorAll('.category-tab').forEach(function(tab) {
        tab.classList.remove('active');
    });
    btn.classList.add('active');
    renderProducts();
}

function filterProducts() {
    searchQuery = document.getElementById('search-input').value;
    renderProducts();
}

function addToCart(productId) {
    var products = getProducts();
    var product = products.find(function(p) { return p.id === productId; });
    if (!product || !product.inStock) return;

    var cart = getCart();
    var existing = cart.find(function(item) { return item.id === productId; });

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            qty: 1
        });
    }

    saveCart(cart);
    updateCartBadge();
    renderCartItems();
    showToast(product.name + ' added to cart');
}

function removeFromCart(productId) {
    var cart = getCart();
    cart = cart.filter(function(item) { return item.id !== productId; });
    saveCart(cart);
    updateCartBadge();
    renderCartItems();
}

function updateQty(productId, delta) {
    var cart = getCart();
    var item = cart.find(function(i) { return i.id === productId; });
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(function(i) { return i.id !== productId; });
    }

    saveCart(cart);
    updateCartBadge();
    renderCartItems();
}

function renderCartItems() {
    var cart = getCart();
    var cartItemsEl = document.getElementById('cart-items');
    var cartEmpty = document.getElementById('cart-empty');
    var cartFooter = document.getElementById('cart-footer');

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<div class="cart-empty" id="cart-empty">' +
            '<i class="fas fa-shopping-basket"></i>' +
            '<p>Your cart is empty</p>' +
        '</div>';
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';

    var total = cart.reduce(function(sum, item) {
        return sum + (item.price * item.qty);
    }, 0);

    cartItemsEl.innerHTML = cart.map(function(item) {
        return '<div class="cart-item">' +
            '<div class="cart-item-emoji">' + item.emoji + '</div>' +
            '<div class="cart-item-details">' +
                '<div class="cart-item-name">' + item.name + '</div>' +
                '<div class="cart-item-price">' + formatPrice(item.price * item.qty) + '</div>' +
            '</div>' +
            '<div class="cart-item-qty">' +
                '<button class="qty-btn" onclick="updateQty(' + item.id + ', -1)">-</button>' +
                '<span class="qty-value">' + item.qty + '</span>' +
                '<button class="qty-btn" onclick="updateQty(' + item.id + ', 1)">+</button>' +
            '</div>' +
            '<button class="cart-item-remove" onclick="removeFromCart(' + item.id + ')" title="Remove">' +
                '<i class="fas fa-trash"></i>' +
            '</button>' +
        '</div>';
    }).join('');

    document.getElementById('cart-total-amount').textContent = formatPrice(total);
}

function openCart() {
    renderCartItems();
    document.getElementById('cart-sidebar').classList.add('show');
    document.getElementById('cart-overlay').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cart-sidebar').classList.remove('show');
    document.getElementById('cart-overlay').classList.remove('show');
    document.body.style.overflow = '';
}

function placeOrder() {
    var cart = getCart();
    if (cart.length === 0) return;

    var studentName = document.getElementById('student-name').value.trim();
    var studentClass = document.getElementById('student-class').value.trim();
    var collectionTime = document.getElementById('collection-time').value;

    if (!studentName) {
        showToast('Please enter your name');
        document.getElementById('student-name').focus();
        return;
    }

    if (!studentClass) {
        showToast('Please enter your class');
        document.getElementById('student-class').focus();
        return;
    }

    if (!collectionTime) {
        showToast('Please select a collection time');
        document.getElementById('collection-time').focus();
        return;
    }

    var total = cart.reduce(function(sum, item) {
        return sum + (item.price * item.qty);
    }, 0);

    var order = {
        id: generateOrderId(),
        studentName: studentName,
        studentClass: studentClass,
        collectionTime: collectionTime,
        items: cart.slice(),
        total: total,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    var orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);

    saveCart([]);
    updateCartBadge();
    closeCart();

    document.getElementById('student-name').value = '';
    document.getElementById('student-class').value = '';
    document.getElementById('collection-time').selectedIndex = 0;

    document.getElementById('modal-order-id').textContent = order.id;
    document.getElementById('modal-collection-time').textContent = order.collectionTime;
    document.getElementById('modal-student-name').textContent = order.studentName;
    document.getElementById('order-modal').classList.add('show');
}

function closeModal() {
    document.getElementById('order-modal').classList.remove('show');
}

function showToast(message) {
    var toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('show');
    setTimeout(function() {
        toast.classList.remove('show');
    }, 2500);
}

document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
});
