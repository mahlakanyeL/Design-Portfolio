/* ==========================================
   Basa Tuckshop - Orders Page
   ========================================== */

var currentFilter = 'all';

function renderOrders() {
    var orders = getOrders();
    var listEl = document.getElementById('orders-list');
    var emptyEl = document.getElementById('orders-empty');

    var filtered = orders.filter(function(order) {
        return currentFilter === 'all' || order.status === currentFilter;
    });

    if (filtered.length === 0) {
        listEl.style.display = 'none';
        emptyEl.style.display = 'block';
        return;
    }

    listEl.style.display = 'flex';
    emptyEl.style.display = 'none';

    listEl.innerHTML = filtered.map(function(order) {
        var statusIcon = '';
        switch (order.status) {
            case 'pending': statusIcon = '<i class="fas fa-clock"></i>'; break;
            case 'preparing': statusIcon = '<i class="fas fa-fire"></i>'; break;
            case 'ready': statusIcon = '<i class="fas fa-check-circle"></i>'; break;
            case 'collected': statusIcon = '<i class="fas fa-bag-shopping"></i>'; break;
        }

        var itemsHtml = order.items.map(function(item) {
            return '<span class="order-item-chip">' +
                item.emoji + ' ' + item.name + ' x' + item.qty +
            '</span>';
        }).join('');

        return '<div class="order-card">' +
            '<div class="order-card-header">' +
                '<div>' +
                    '<div class="order-id">' + order.id + '</div>' +
                    '<div class="order-date">' + formatDate(order.createdAt) + '</div>' +
                '</div>' +
                '<span class="order-status ' + order.status + '">' +
                    statusIcon + ' ' + order.status +
                '</span>' +
            '</div>' +
            '<div class="order-items-list">' + itemsHtml + '</div>' +
            '<div class="order-card-footer">' +
                '<span class="order-total">' + formatPrice(order.total) + '</span>' +
                '<span class="order-collection">' +
                    '<i class="fas fa-clock"></i> ' + order.collectionTime +
                '</span>' +
            '</div>' +
        '</div>';
    }).join('');
}

function filterOrders(filter, btn) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(function(b) {
        b.classList.remove('active');
    });
    btn.classList.add('active');
    renderOrders();
}

document.addEventListener('DOMContentLoaded', function() {
    renderOrders();
});
