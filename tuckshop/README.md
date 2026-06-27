# Basa Tuckshop - School Ordering System

A web-based tuckshop ordering system for Basa school. Students can browse products, add items to their cart, and place orders for collection during break times.

## Features

- **Product Catalog**: Browse snacks, drinks, meals, sweets, and stationery with search and category filtering
- **Shopping Cart**: Add/remove items, adjust quantities, and checkout with student details
- **Order Tracking**: View order history and track status (Pending, Preparing, Ready, Collected)
- **Admin Panel**: Manage products (add, edit, delete, toggle stock), view/update order statuses, and see revenue stats
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Local Storage**: All data persists in the browser using localStorage

## How to Use

### For Students
1. Open `index.html` in a browser
2. Browse or search for items
3. Click the **+** button to add items to your cart
4. Open the cart, enter your name, class, and select a collection time
5. Click **Place Order** to submit
6. Check **My Orders** to track your order status

### For Admin (Tuckshop Staff)
1. Go to the **Admin** tab
2. View and manage incoming orders - update status from Pending to Preparing to Ready to Collected
3. Add, edit, or remove products from the **Products** tab
4. Monitor total orders, pending orders, and revenue from the dashboard

## Tech Stack

- HTML5, CSS3, JavaScript (vanilla)
- Font Awesome icons
- Google Fonts (Inter)
- No backend required - runs entirely in the browser

## Deployment

This can be deployed as a static site on GitHub Pages, Netlify, or any web server. Simply serve the `tuckshop/` directory.
