/* ==========================================
   Basa Tuckshop - Admin Panel
   ========================================== */

var currentAdminTab = 'orders';
var adminOrderFilter = 'all';
var editingProductId = null;

function updateStats() {
    var orders = getOrders();
    var products = getProducts();

    var totalOrders = orders.length;
    var pendingOrders = orders.filter(function(o) { return o.status === 'pending'; }).length;
    var revenue = orders.reduce(function(sum, o) { return sum + o.total; }, 0);

    document.getElementById('stat-total-orders').textContent = totalOrders;
    document.getElementById('stat-pending-orders').textContent = pendingOrders;
    document.getElementById('stat-revenue').textContent = formatPrice(revenue);
    document.getElementById('stat-products').textContent = products.length;
}

function switchAdminTab(tab, btn) {
    currentAdminTab = tab;

    document.querySelectorAll('.admin-tab').forEach(function(t) {
        t.classList.remove('active');
    });
    btn.classList.add('active');

    document.getElementById('admin-orders-section').style.display =
        tab === 'orders' ? 'block' : 'none';
    document.getElementById('admin-products-section').style.display =
        tab === 'products' ? 'block' : 'none';
}

function renderAdminOrders() {
    var orders = getOrders();
    var listEl = document.getElementById('admin-orders-list');
    var emptyEl = document.getElementById('admin-orders-empty');

    var filtered = orders.filter(function(o) {
        return adminOrderFilter === 'all' || o.status === adminOrderFilter;
    });

    if (filtered.length === 0) {
        listEl.style.display = 'none';
        emptyEl.style.display = 'block';
        return;
    }

    listEl.style.display = 'flex';
    emptyEl.style.display = 'none';

    listEl.innerHTML = filtered.map(function(order) {
        var itemsHtml = order.items.map(function(item) {
            return '<span class="order-item-chip">' +
                item.emoji + ' ' + item.name + ' x' + item.qty +
            '</span>';
        }).join('');

        var actionsHtml = '';
        switch (order.status) {
            case 'pending':
                actionsHtml = '<button class="status-btn preparing-btn" onclick="updateOrderStatus(\'' + order.id + '\', \'preparing\')">' +
                    '<i class="fas fa-fire"></i> Preparing' +
                '</button>';
                break;
            case 'preparing':
                actionsHtml = '<button class="status-btn ready-btn" onclick="updateOrderStatus(\'' + order.id + '\', \'ready\')">' +
                    '<i class="fas fa-check"></i> Ready' +
                '</button>';
                break;
            case 'ready':
                actionsHtml = '<button class="status-btn collected-btn" onclick="updateOrderStatus(\'' + order.id + '\', \'collected\')">' +
                    '<i class="fas fa-bag-shopping"></i> Collected' +
                '</button>';
                break;
            case 'collected':
                actionsHtml = '<span class="order-status collected"><i class="fas fa-check-circle"></i> Done</span>';
                break;
        }

        return '<div class="admin-order-card">' +
            '<div class="admin-order-info">' +
                '<h3>' + order.id +
                    ' <span class="order-status ' + order.status + '">' + order.status + '</span>' +
                '</h3>' +
                '<div class="admin-order-meta">' +
                    '<strong>' + order.studentName + '</strong> &middot; ' +
                    order.studentClass + ' &middot; ' +
                    order.collectionTime + ' &middot; ' +
                    '<strong>' + formatPrice(order.total) + '</strong> &middot; ' +
                    formatDate(order.createdAt) +
                '</div>' +
                '<div class="admin-order-items">' + itemsHtml + '</div>' +
            '</div>' +
            '<div class="admin-order-actions">' + actionsHtml + '</div>' +
        '</div>';
    }).join('');
}

function updateOrderStatus(orderId, newStatus) {
    var orders = getOrders();
    var order = orders.find(function(o) { return o.id === orderId; });
    if (order) {
        order.status = newStatus;
        saveOrders(orders);
        renderAdminOrders();
        updateStats();
        showToast('Order ' + orderId + ' updated to ' + newStatus);
    }
}

function filterAdminOrders(filter) {
    adminOrderFilter = filter;
    renderAdminOrders();
}

function renderAdminProducts() {
    var products = getProducts();
    var listEl = document.getElementById('admin-products-list');

    listEl.innerHTML = products.map(function(product) {
        var stockBadge = product.inStock ?
            '<span class="stock-badge in-stock">In Stock</span>' :
            '<span class="stock-badge out-of-stock">Out of Stock</span>';

        return '<div class="admin-product-card">' +
            '<div class="admin-product-emoji">' + product.emoji + '</div>' +
            '<div class="admin-product-info">' +
                '<h3>' + product.name + '</h3>' +
                '<span class="price">' + formatPrice(product.price) + '</span> ' +
                '<span class="category">' + product.category + '</span><br>' +
                stockBadge +
            '</div>' +
            '<div class="admin-product-actions">' +
                '<button class="icon-btn" onclick="editProduct(' + product.id + ')" title="Edit">' +
                    '<i class="fas fa-pen"></i>' +
                '</button>' +
                '<button class="icon-btn" onclick="toggleProductStock(' + product.id + ')" title="Toggle stock">' +
                    '<i class="fas fa-boxes-stacked"></i>' +
                '</button>' +
                '<button class="icon-btn delete" onclick="deleteProduct(' + product.id + ')" title="Delete">' +
                    '<i class="fas fa-trash"></i>' +
                '</button>' +
            '</div>' +
        '</div>';
    }).join('');
}

function openProductModal(productId) {
    editingProductId = productId || null;

    if (editingProductId) {
        var products = getProducts();
        var product = products.find(function(p) { return p.id === editingProductId; });
        if (product) {
            document.getElementById('product-modal-title').textContent = 'Edit Product';
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-price').value = product.price;
            document.getElementById('product-category').value = product.category;
            document.getElementById('product-emoji').value = product.emoji;
            document.getElementById('product-stock').checked = product.inStock;
            document.getElementById('product-edit-id').value = product.id;
        }
    } else {
        document.getElementById('product-modal-title').textContent = 'Add New Product';
        document.getElementById('product-form').reset();
        document.getElementById('product-stock').checked = true;
        document.getElementById('product-edit-id').value = '';
    }

    document.getElementById('product-modal').classList.add('show');
    document.getElementById('product-modal-overlay').classList.add('show');
}

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('show');
    document.getElementById('product-modal-overlay').classList.remove('show');
    editingProductId = null;
}

function saveProduct(event) {
    event.preventDefault();

    var products = getProducts();
    var name = document.getElementById('product-name').value.trim();
    var price = parseFloat(document.getElementById('product-price').value);
    var category = document.getElementById('product-category').value;
    var emoji = document.getElementById('product-emoji').value.trim();
    var inStock = document.getElementById('product-stock').checked;
    var editId = document.getElementById('product-edit-id').value;

    if (editId) {
        var product = products.find(function(p) { return p.id === parseInt(editId); });
        if (product) {
            product.name = name;
            product.price = price;
            product.category = category;
            product.emoji = emoji;
            product.inStock = inStock;
        }
        showToast(name + ' updated');
    } else {
        var maxId = products.reduce(function(max, p) { return Math.max(max, p.id); }, 0);
        products.push({
            id: maxId + 1,
            name: name,
            price: price,
            category: category,
            emoji: emoji,
            inStock: inStock
        });
        showToast(name + ' added');
    }

    saveProducts(products);
    renderAdminProducts();
    updateStats();
    closeProductModal();
}

function editProduct(productId) {
    openProductModal(productId);
}

function toggleProductStock(productId) {
    var products = getProducts();
    var product = products.find(function(p) { return p.id === productId; });
    if (product) {
        product.inStock = !product.inStock;
        saveProducts(products);
        renderAdminProducts();
        showToast(product.name + ' is now ' + (product.inStock ? 'in stock' : 'out of stock'));
    }
}

function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    var products = getProducts();
    products = products.filter(function(p) { return p.id !== productId; });
    saveProducts(products);
    renderAdminProducts();
    updateStats();
    showToast('Product deleted');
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
    updateStats();
    renderAdminOrders();
    renderAdminProducts();
});
