
const products = [
    {
        id: 1,
        name: "Premium Almonds",
        weight: "500g",
        price: 450,
        image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=600"
    },
    {
        id: 2,
        name: "Premium Cashews",
        weight: "500g",
        price: 550,
        image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=600"
    },
    {
        id: 3,
        name: "Premium Pistachios",
        weight: "500g",
        price: 650,
        image: "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=600"
    },
    {
        id: 4,
        name: "Premium Raisins",
        weight: "500g",
        price: 250,
        image: "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?w=600"
    },
    {
        id: 5,
        name: "Walnuts",
        weight: "500g",
        price: 500,
        image: "https://images.unsplash.com/photo-1515595967223-ada7c7e37b0d?w=600"
    },
    {
        id: 6,
        name: "Premium Dates",
        weight: "500g",
        price: 300,
        image: "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=600"
    },
    {
        id: 7,
        name: "Mixed Dry Fruits",
        weight: "500g",
        price: 600,
        image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=600"
    },
    {
        id: 8,
        name: "Dry Fruit Gift Box",
        weight: "1 Box",
        price: 999,
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600"
    }
];

// Shopping cart
let cart = [];

// Display products
function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h3>${product.name}</h3>

                <p>${product.weight} Pack</p>

                <div class="price">₹${product.price}</div>

                <button onclick="addToCart(${product.id})">
                    ADD TO CART
                </button>
            </div>
        </div>
    `).join("");
}

// Add to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);

    const existingProduct = cart.find(p => p.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to cart!");
}

// Update quantity
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    updateCart();
}

// Remove product
function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

//////////////////////////
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = cart.map(item => {
            const subtotal = item.price * item.quantity;

            total += subtotal;
            count += item.quantity;

            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">

                    <h3>${item.name}</h3>
                    <p>${item.weight} Pack</p>
                    <p>Price: ₹${item.price}</p>
                    <p>Subtotal: ₹${subtotal}</p>

                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>

                    <button class="remove-btn"
                        onclick="removeFromCart(${item.id})">
                        REMOVE ITEM
                    </button>
                </div>
            `;
        }).join("");
    }

    cartCount.textContent = count;
    cartTotal.textContent = total.toLocaleString("en-IN");
}

/////

// Place order through WhatsApp
function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Replace with your WhatsApp number
    const phone = "919XXXXXXXXX";

    let message = "Hello NUTTIES!\nI want to place an order.\n\n";

    let total = 0;

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        message +=
            item.name + " (" + item.weight + ")" +
            "\nQuantity: " + item.quantity +
            "\nPrice: ₹" + subtotal + "\n\n";
    });

    message += "Total Amount: ₹" + total;

    message += "\n\nPlease confirm my order.";

    const whatsappURL =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}

// Start website
displayProducts();
updateCart();
