
const packSizes = ["100g", "250g", "500g", "1kg"];

const products = [
    // ALMONDS
    {
        id: 1, name: "California Almonds", category: "Almonds",
      //  <img src="assets/nutties-logo.png" alt="NUTTIES Premium Dry Fruits">
       // image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=700",

       image: "assets/nutties-logo.png",
       prices: [110, 260, 500, 980]
    },
    {
        id: 2, name: "Mamra Almonds", category: "Almonds",
         image: "assets/nutties-logo.png",
        prices: [280, 680, 1300, 2500]
    },
    {
        id: 3, name: "Gurbandi Almonds", category: "Almonds",
         image: "assets/nutties-logo.png",
         prices: [130, 310, 600, 1150]
    },

    // CASHEW
    {
        id: 4, name: "Premium Plain Cashew", category: "Cashew",
       
        image: "assets/nutties-logo.png", 
        prices: [120, 290, 560, 1080]
    },
    {
        id: 5, name: "Salted Cashew", category: "Cashew",
        image: "assets/nutties-logo.png",
         prices: [135, 325, 630, 1220]
    },
    {
        id: 6, name: "Caramel Cashew", category: "Cashew",
      image: "assets/nutties-logo.png",
         prices: [150, 360, 700, 1350]
    },
    {
        id: 7, name: "Chocolate Coated Cashew", category: "Cashew",
        image: "assets/nutties-logo.png",
         prices: [180, 430, 840, 1620]
    },

    // MAKHANA
    {
        id: 8, name: "Plain Makhana", category: "Makhana",
       image: "assets/nutties-logo.png",
         prices: [90, 210, 400, 760]
    },
    {
        id: 9, name: "Salted Makhana", category: "Makhana",
       image: "assets/nutties-logo.png",
         prices: [110, 260, 500, 950]
    },
    {
        id: 10, name: "Peri Peri Makhana", category: "Makhana",
      image: "assets/nutties-logo.png",
         prices: [120, 290, 560, 1080]
    },
    {
        id: 11, name: "Caramel Makhana", category: "Makhana",
       image: "assets/nutties-logo.png",
         prices: [130, 310, 600, 1150]
    },

    // PISTACHIOS
    {
        id: 12, name: "Plain Pistachios", category: "Pistachios",
       image: "assets/nutties-logo.png",
         prices: [170, 410, 800, 1550]
    },
    {
        id: 13, name: "Salted Pistachios", category: "Pistachios",
       image: "assets/nutties-logo.png",
         prices: [180, 435, 850, 1650]
    },
    {
        id: 14, name: "Roasted Pistachios", category: "Pistachios",
       image: "assets/nutties-logo.png",
         prices: [190, 460, 900, 1750]
    },
    {
        id: 15, name: "Pistachio Kernels", category: "Pistachios",
      image: "assets/nutties-logo.png",
         prices: [260, 630, 1230, 2400]
    }
];

let selectedCategory = "Almonds";

let cart = JSON.parse(localStorage.getItem("nutties-cart") || "[]");

function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}

// Display products belonging to the selected category
function displayProducts() {
    const grid = document.getElementById("product-grid");

    let filteredProducts = products.filter(product =>
        selectedCategory === "All" ||
        product.category === selectedCategory
    );

    const searchInput = document.getElementById("search-input");

    if (searchInput && searchInput.value.trim()) {
        const search = searchInput.value.trim().toLowerCase();

        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search)
        );
    }

    if (!filteredProducts.length) {
        grid.innerHTML = "<p>No products found.</p>";
        return;
    }

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">

            <img src="${product.image}"
                 alt="${product.name}"
                 class="product-image">

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <label>Choose Pack Size</label>

                <select
                    id="pack-${product.id}"
                    class="pack-select"
                    onchange="updateProductPrice(${product.id})">

                    ${packSizes.map((size, index) => `
                        <option value="${index}">
                            ${size}
                        </option>
                    `).join("")}

                </select>

                <div class="product-price"
                     id="price-${product.id}">
                    ${formatPrice(product.prices[0])}
                </div>

                <button class="add-button"
                    onclick="addToCart(${product.id})">
                    ADD TO CART
                </button>

            </div>
        </div>
    `).join("");
}

// Update price when pack size changes
function updateProductPrice(id) {
    const product = products.find(p => p.id === id);

    const selectedPack = Number(
        document.getElementById("pack-" + id).value
    );

    document.getElementById("price-" + id).textContent =
        formatPrice(product.prices[selectedPack]);
}

// Add selected product and pack to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);

    const selectedPack = Number(
        document.getElementById("pack-" + id).value
    );

    const pack = packSizes[selectedPack];
    const price = product.prices[selectedPack];

    const cartKey = id + "-" + pack;

    const existingItem = cart.find(item =>
        item.cartKey === cartKey
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            cartKey: cartKey,
            id: id,
            name: product.name,
            category: product.category,
            image: product.image,
            pack: pack,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " (" + pack + ") added to cart!");
}

// Increase or decrease quantity
function changeQuantity(cartKey, amount) {
    const item = cart.find(p => p.cartKey === cartKey);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.cartKey !== cartKey);
    }

    updateCart();
}

// Remove a cart item
function removeFromCart(cartKey) {
    cart = cart.filter(p => p.cartKey !== cartKey);
    updateCart();
}

// Display separate cart cards
function updateCart() {
    const cartItems = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';
    } else {
        cartItems.innerHTML = cart.map(item => {
            const subtotal = item.price * item.quantity;

            total += subtotal;
            count += item.quantity;

            return `
                <div class="cart-item">

                    <img src="${item.image}" alt="${item.name}">

                    <h3>${item.name}</h3>

                    <p>Pack Size: ${item.pack}</p>

                    <p>Price: ${formatPrice(item.price)}</p>

                    <p>Subtotal: ${formatPrice(subtotal)}</p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity('${item.cartKey}', -1)">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity('${item.cartKey}', 1)">
                            +
                        </button>

                    </div>

                    <button class="remove-button"
                        onclick="removeFromCart('${item.cartKey}')">
                        REMOVE ITEM
                    </button>

                </div>
            `;
        }).join("");
    }

    document.getElementById("cart-count").textContent = count;

    document.getElementById("cart-total").textContent =
        total.toLocaleString("en-IN");

    localStorage.setItem("nutties-cart", JSON.stringify(cart));
}

// Category buttons
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", function() {
        selectedCategory = this.dataset.category;

        document.querySelectorAll(".category-card").forEach(card => {
            card.classList.remove("active");
        });

        this.classList.add("active");

        displayProducts();

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Search products
const searchInput = document.getElementById("search-input");

if (searchInput) {
    searchInput.addEventListener("input", displayProducts);
}

// Cart navigation
document.getElementById("cart-jump").addEventListener("click", function() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});

// WhatsApp checkout
document.getElementById("checkout-button").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Replace with your actual WhatsApp business number
    const phone = "9017237774";

    let message = "Hello NUTTIES! I want to place an order.\n\n";

    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        total += subtotal;

        message +=
            item.name + "\n" +
            "Pack: " + item.pack + "\n" +
            "Quantity: " + item.quantity + "\n" +
            "Amount: ₹" + subtotal + "\n\n";
    });

    message += "Total Amount: ₹" + total + "\n";
    message += "Please confirm my order.";

    window.open(
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message),
        "_blank"
    );
});

// Initial display
displayProducts();
updateCart();
