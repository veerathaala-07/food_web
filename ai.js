// 🟢 Login Modal Functions
function openLogin() {
    document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

function validateLogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "password123") {
        alert("✅ Login Successful!");
        closeLogin();
    } else {
        alert("❌ Invalid credentials. Try again!");
    }
}

// 🟢 Food Ordering Functions
let order = [];
let totalPrice = 0;

function addToOrder(item, price) {
    order.push({ item, price });
    totalPrice += price;
    localStorage.setItem('order', JSON.stringify(order));
    updateOrderSummary();
}

function updateOrderSummary() {
    const orderList = document.getElementById('order-list');
    const totalPriceElement = document.getElementById('total-price');
    
    orderList.innerHTML = '';
    let calculatedTotal = 0;
    
    order.forEach(orderItem => {
        const listItem = document.createElement('li');
        listItem.textContent = `${orderItem.item} - RS${orderItem.price}`;
        orderList.appendChild(listItem);
        calculatedTotal += orderItem.price;
    });
    
    totalPriceElement.textContent = calculatedTotal.toFixed(2);
}

function placeOrder() {
    if (order.length === 0) {
        alert('Your order is empty!');
        return;
    }
    
    alert(`Your order has been placed! Total: RS${totalPrice.toFixed(2)}`);
    order = [];
    updateOrderSummary();
    updateCart();
}

document.addEventListener("DOMContentLoaded", function () {
    order = JSON.parse(localStorage.getItem('order')) || [];
    totalPrice = order.reduce((sum, item) => sum + item.price, 0);
    showCategory('fast-food'); // Show Fast Food by default
});

function showCategory(categoryId) {
    // Hide all category sections
    let categories = document.querySelectorAll("main section");
    categories.forEach(category => {
        category.style.display = "none";
    });

    // Show the selected category
    let selectedCategory = document.getElementById(categoryId);
    if (selectedCategory) {
        selectedCategory.style.display = "block";
    }
}