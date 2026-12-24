// Bakery Menu Items
const products = [
    {id: 1, name: "Chocolate Cake", category: "Cake", price: 500, icon: "🎂"},
    {id: 2, name: "Vanilla Cake", category: "Cake", price: 450, icon: "🍰"},
    {id: 3, name: "Chocolate Pastry", category: "Pastry", price: 100, icon: "🧁"},
    {id: 4, name: "Strawberry Pastry", category: "Pastry", price: 120, icon: "🍓"},
    {id: 5, name: "Butter Cookies", category: "Cookies", price: 150, icon: "🍪"},
    {id: 6, name: "Choco Cookies", category: "Cookies", price: 180, icon: "🍪"}
];

// Load cart from LocalStorage
let cart = JSON.parse(localStorage.getItem("bakeryCart")) || [];

// Display Menu
function displayMenu(items) {
    const menu = document.getElementById("menuItems");

    menu.innerHTML = items.map(item => `
        <div class="card">
            <h1>${item.icon}</h1>
            <h3>${item.name}</h3>
            <p>Category: ${item.category}</p>
            <p>Price: ₹${item.price}</p>
            <button onclick="addToCart(${item.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// Filter Menu
function filterMenu(category) {
    if (category === "All") {
        displayMenu(products);
    } else {
        const filtered = products.filter(
            item => item.category === category
        );

        displayMenu(filtered);
    }
}

// Add to Cart
function addToCart(id) {
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({id: id, quantity: 1});
    }

    saveCart();
}

// Save Cart
function saveCart() {
    localStorage.setItem(
        "bakeryCart",
        JSON.stringify(cart)
    );

    displayCart();
}

// Display Cart
function displayCart() {
    const cartBox = document.getElementById("cartItems");
    let total = 0;

    if (cart.length === 0) {
        cartBox.innerHTML = "<p>Your cart is empty!</p>";
    } else {
        cartBox.innerHTML = cart.map(item => {
            const product = products.find(
                p => p.id === item.id
            );

            const subtotal = product.price * item.quantity;
            total += subtotal;

            return `
                <div class="cart-item">
                    <h3>${product.name}</h3>
                    <p>Price: ₹${product.price}</p>
                    <p>Quantity: ${item.quantity}</p>

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>

                    <p>Subtotal: ₹${subtotal}</p>
                </div>
            `;
        }).join("");
    }

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

// Change Quantity
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart();
}

// Remove Item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

// Form Validation
document.getElementById("orderForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    const message = document.getElementById("message");

    if (!name || !email || !phone || !address) {
        message.style.color = "red";
        message.innerText = "Please fill all the fields!";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.innerText = "Please enter a valid email!";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        message.style.color = "red";
        message.innerText = "Enter a valid 10 digit phone number!";
        return;
    }

    if (cart.length === 0) {
        message.style.color = "red";
        message.innerText = "Please add items to your cart!";
        return;
    }

    message.style.color = "green";
    message.innerText = "Order submitted successfully! Thank you.";

    cart = [];
    localStorage.removeItem("bakeryCart");
    displayCart();

    document.getElementById("orderForm").reset();
});

// Initial Display
displayMenu(products);
displayCart();