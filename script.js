// ===================================
// Eagle Rise Apparel
// Shopping Cart
// ===================================

let cart = 0;
let total = 0;

// Add product to cart
function addToCart(price) {

    cart++;
    total += price;

    // Update cart count
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
        cartCount.textContent = cart;
    }

    // Update total price
    const cartTotal = document.getElementById("cart-total");
    if (cartTotal) {
        cartTotal.textContent = total.toLocaleString();
    }

    // Success message
    alert(
        "✅ Product Added Successfully!\n\n" +
        "Items in Cart: " + cart +
        "\nTotal: ₦" + total.toLocaleString()
    );
}

// Proceed to checkout
function checkout() {

    if (cart === 0) {
        alert("🛒 Your cart is empty.");
        return;
    }

    window.location.href = "checkout.html";
}

// Contact on WhatsApp
function orderWhatsApp() {

    const phone = "2348142417827";

    const message =
        "Hello Eagle Rise Apparel,%0A%0A" +
        "I would like to place an order.%0A" +
        "Items: " + cart + "%0A" +
        "Total: ₦" + total.toLocaleString();

    window.open(
        "https://wa.me/" + phone + "?text=" + message,
        "_blank"
    );
}