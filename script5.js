
// =================================
// 1. PRODUCT DATA (JAVASCRIPT OBJECTS)
// =================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "High-quality wireless sound",
        price: 1499,
        image: "🎧"
    },

    {
        id: 2,
        name: "Smart Watch",
        description: "Track your daily activities",
        price: 2499,
        image: "⌚"
    },

    {
        id: 3,
        name: "Laptop",
        description: "Powerful performance laptop",
        price: 45999,
        image: "💻"
    },

    {
        id: 4,
        name: "Smartphone",
        description: "Modern smartphone",
        price: 15999,
        image: "📱"
    },

    {
        id: 5,
        name: "Camera",
        description: "Capture beautiful moments",
        price: 12999,
        image: "📷"
    },

    {
        id: 6,
        name: "Bluetooth Speaker",
        description: "Portable powerful speaker",
        price: 1999,
        image: "🔊"
    }
];


// =================================
// 2. SELECT HTML ELEMENTS
// =================================

const productContainer =
    document.getElementById("product-container");

const cartItems =
    document.getElementById("cart-items");

const cartCount =
    document.getElementById("cart-count");

const cartTotal =
    document.getElementById("cart-total");

const checkoutBtn =
    document.getElementById("checkout-btn");

const checkoutModal =
    document.getElementById("checkout-modal");

const closeModal =
    document.getElementById("close-modal");

const orderSummary =
    document.getElementById("order-summary");

const modalTotal =
    document.getElementById("modal-total");

const confirmBtn =
    document.getElementById("confirm-btn");


// =================================
// 3. SHOPPING CART ARRAY
// =================================

let cart = [];


// =================================
// 4. DISPLAY PRODUCTS DYNAMICALLY
// =================================

function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.image;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("div");
        price.className = "product-price";
        price.textContent =
            "₹" + product.price.toLocaleString("en-IN");

        const button = document.createElement("button");

        button.className = "add-btn";

        button.textContent = "Add to Cart";

        button.addEventListener("click", function() {

            addToCart(product.id);

        });

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(price);
        card.appendChild(button);

        productContainer.appendChild(card);

    });

}


// =================================
// 5. ADD PRODUCT TO CART
// =================================

function addToCart(productId) {

    const product = products.find(function(item) {

        return item.id === productId;

    });

    if (!product) {
        return;
    }

    const existingItem = cart.find(function(item) {

        return item.id === productId;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// =================================
// 6. REMOVE PRODUCT FROM CART
// =================================

function removeFromCart(productId) {

    cart = cart.filter(function(item) {

        return item.id !== productId;

    });

    updateCart();

}


// =================================
// 7. UPDATE CART DISPLAY
// =================================

function updateCart() {

    cartItems.innerHTML = "";

    let totalItems = 0;

    let totalPrice = 0;


    if (cart.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-cart";

        emptyMessage.textContent = "Your cart is empty.";

        cartItems.appendChild(emptyMessage);

    }


    cart.forEach(function(item) {

        totalItems += item.quantity;

        totalPrice += item.price * item.quantity;


        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";


        const info = document.createElement("div");

        info.className = "cart-item-info";


        const name = document.createElement("h3");

        name.textContent = item.image + " " + item.name;


        const details = document.createElement("p");

        details.textContent =
            "₹" + item.price.toLocaleString("en-IN") +
            " × " + item.quantity;


        info.appendChild(name);

        info.appendChild(details);


        const removeButton = document.createElement("button");

        removeButton.className = "remove-btn";

        removeButton.textContent = "Remove";


        removeButton.addEventListener("click", function() {

            removeFromCart(item.id);

        });


        cartItem.appendChild(info);

        cartItem.appendChild(removeButton);

        cartItems.appendChild(cartItem);

    });


    // Update Item Count

    cartCount.textContent = totalItems;


    // Update Total Price

    cartTotal.textContent =
        totalPrice.toLocaleString("en-IN");


    // Enable or Disable Checkout

    checkoutBtn.disabled = cart.length === 0;

}


// =================================
// 8. OPEN CHECKOUT MODAL
// =================================

function openCheckout() {

    if (cart.length === 0) {
        return;
    }

    orderSummary.innerHTML = "";

    let total = 0;


    cart.forEach(function(item) {

        const subtotal = item.price * item.quantity;

        total += subtotal;


        const row = document.createElement("div");

        row.className = "order-item";


        const itemName = document.createElement("span");

        itemName.textContent =
            item.name + " × " + item.quantity;


        const itemPrice = document.createElement("strong");

        itemPrice.textContent =
            "₹" + subtotal.toLocaleString("en-IN");


        row.appendChild(itemName);

        row.appendChild(itemPrice);

        orderSummary.appendChild(row);

    });


    modalTotal.textContent =
        total.toLocaleString("en-IN");


    checkoutModal.hidden = false;

}


// =================================
// 9. CLOSE CHECKOUT MODAL
// =================================

function closeCheckout() {

    checkoutModal.hidden = true;

}


// =================================
// 10. CONFIRM ORDER
// =================================

function confirmOrder() {

    if (cart.length === 0) {
        return;
    }

    alert("Thank you! Your order preview is confirmed.");

    cart = [];

    updateCart();

    closeCheckout();

}


// =================================
// 11. EVENT LISTENERS
// =================================

checkoutBtn.addEventListener("click", openCheckout);

closeModal.addEventListener("click", closeCheckout);

confirmBtn.addEventListener("click", confirmOrder);


// Close modal by clicking outside

checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {

        closeCheckout();

    }

});


// Close modal using Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeCheckout();

    }

});


// =================================
// 12. INITIALIZE WEBSITE
// =================================

displayProducts();

updateCart();
