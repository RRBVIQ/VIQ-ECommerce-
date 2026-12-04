// ==========================
// CART COUNT JS
// ==========================

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalItems = cart.reduce((acc, item) => acc + (item.qty || 1), 0);
    document.querySelectorAll(".cart-count").forEach(el => {
        el.innerText = totalItems;
    });
}

// Run when page loads
updateCartCount();