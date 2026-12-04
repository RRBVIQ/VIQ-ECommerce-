// ==========================
// LOAD ORDER DETAILS
// ==========================
const orderId = localStorage.getItem("orderID");
const orderAmount = localStorage.getItem("orderAmount");

// DISPLAY DATA
document.getElementById("orderId").innerText = orderId || "N/A";
document.getElementById("orderAmount").innerText = orderAmount || "0";

// (Optional) Clear cart after success
localStorage.removeItem("cart");