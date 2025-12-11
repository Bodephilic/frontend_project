// Product Catalog - Add more products here
const products = [
    { id: 1, name: "Processed Chicken (Whole)", category: "Chicken", price: 12.50, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=300&fit=crop" },
    { id: 2, name: "Frozen Beef Steak (1kg)", category: "Meat", price: 18.00, image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=400&h=300&fit=crop" },
    { id: 3, name: "Premium White Garri (5kg)", category: "Garri", price: 7.00, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop" },
    { id: 4, name: "Spicy Processed Chicken Parts", category: "Chicken", price: 14.00, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop" },
    { id: 5, name: "Frozen Lamb Chops (500g)", category: "Meat", price: 22.00, image: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop" },
    { id: 6, name: "Yellow Garri (2kg)", category: "Garri", price: 3.50, image: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=400&h=300&fit=crop" },
    { id: 7, name: "Chicken Wings (1kg)", category: "Chicken", price: 10.00, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop" },
    { id: 8, name: "Frozen Goat Meat (1kg)", category: "Meat", price: 20.00, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop" },
    { id: 9, name: "Turkey Breast (500g)", category: "Chicken", price: 16.00, image: "https://images.unsplash.com/photo-1633964913295-ceb43826eedb?w=400&h=300&fit=crop" },
    { id: 10, name: "Frozen Pork Chops (1kg)", category: "Meat", price: 15.00, image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=400&h=300&fit=crop" },
    { id: 11, name: "Organic White Garri (10kg)", category: "Garri", price: 13.00, image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&h=300&fit=crop" },
    { id: 12, name: "Chicken Drumsticks (2kg)", category: "Chicken", price: 11.50, image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop" },
];

// Cart State
let cart = [];
let isInitialized = false;

// DOM Elements
const productList = document.getElementById('product-list');
const cartCountSpan = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartBtn = document.getElementById('cart-btn');
const closeModal = document.querySelector('.close-btn');
const cartItemsList = document.getElementById('cart-items');
const cartTotalPriceSpan = document.getElementById('cart-total-price');

// Render Products - Only Once
function renderProducts() {
    if (isInitialized) return; // Prevent multiple renders
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        `;
        productList.appendChild(productCard);
    });
    
    isInitialized = true;
}

// Add to Cart Handler
function handleAddToCart(event) {
    if (!event.target.classList.contains('add-to-cart')) return;
    
    const productId = parseInt(event.target.dataset.id);
    const product = products.find(p => p.id === productId);

    if (product) {
        const cartItem = cart.find(item => item.id === productId);
        
        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        updateCartDisplay();
    }
}

// Update Cart Display
function updateCartDisplay() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountSpan.textContent = totalItems;

    cartItemsList.innerHTML = '';
    let totalCost = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalCost += itemTotal;

        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>$${itemTotal.toFixed(2)}</span>
        `;
        cartItemsList.appendChild(li);
    });

    cartTotalPriceSpan.textContent = totalCost.toFixed(2);
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li>Your cart is empty.</li>';
    }
}

// Event Delegation for Add to Cart
productList.addEventListener('click', handleAddToCart);

// Modal Controls
cartBtn.onclick = () => cartModal.style.display = "block";
closeModal.onclick = () => cartModal.style.display = "none";
window.onclick = (e) => {
    if (e.target === cartModal) cartModal.style.display = "none";
};

// Checkout
document.querySelector('.checkout-btn').addEventListener('click', () => {
    alert('Thank you for your purchase! Checkout logic would be implemented here.');
    cart = [];
    updateCartDisplay();
    cartModal.style.display = "none";
});

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartDisplay();
});