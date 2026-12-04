// ==========================
// GET CART DATA
// ==========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let finalTotal = 0;

// ELEMENTS
const cartItems = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");
const totalItemsEl = document.getElementById("totalItems");
const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const totalEl = document.getElementById("total");
const freeMsgEl = document.getElementById("freeDeliveryMsg");
const checkoutBtn = document.querySelector(".checkout-btn");
const emptyBtn = document.getElementById('empty-cart-btn');

// ==========================
// RENDER CART
// ==========================
function renderCart() {
  if (!cartItems) return;

  cartItems.innerHTML = "";
  let subtotal = 0;
  let totalItems = 0;

  // ==========================
  // EMPTY CART
  // ==========================
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <h2>Your cart is empty 😢</h2>
        <p>Add some products to get started!</p>
      </div>
    `;
    updateSummary(0, 0, 0, "Start adding items to unlock FREE delivery");
    return;
  }

  // ==========================
  // LOOP ITEMS
  // ==========================
  cart.forEach((item, index) => {
    if (!item.qty) item.qty = 1;
    const price = parseFloat(item.price.toString().replace(/[^0-9.]/g, "")) || 0;
    subtotal += price * item.qty;
    totalItems += item.qty;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.img || 'placeholder.jpg'}" width="80">
      <div>
        <h3>
          ${item.name}
          ${item.size && item.size !== "default" ? `(${item.size})` : ""}
          ${item.color && item.color !== "default" ? ` - ${item.color}` : ""}
          ${item.weight && item.weight !== "default" ? ` - ${item.weight}` : ""}
        </h3>
        <p>${item.price}</p>
        <div class="quantity">
          <button class="minus" data-index="${index}">-</button>
          <span>${item.qty}</span>
          <button class="plus" data-index="${index}">+</button>
        </div>
      </div>
      <button class="remove" data-index="${index}">Remove</button>
    `;

    cartItems.appendChild(div);
  });

  // ==========================
  // SHIPPING AND TOTAL
  // ==========================
  let shipping = (subtotal > 0 && subtotal < 200) ? 40 : 0;
  finalTotal = subtotal + shipping;

  let freeMsg = "";
  if (subtotal === 0) freeMsg = "Start adding items to unlock FREE delivery";
  else if (subtotal < 200) freeMsg = `Add ₹${200 - subtotal} more to get FREE delivery`;
  else freeMsg = "You got FREE delivery!";

  updateSummary(totalItems, subtotal, shipping, freeMsg);

  // ==========================
  // SAVE CART
  // ==========================
  localStorage.setItem("cart", JSON.stringify(cart));

  // ==========================
  // BUTTON EVENTS
  // ==========================
  document.querySelectorAll(".plus").forEach(btn => {
    btn.onclick = () => {
      const i = btn.dataset.index;
      cart[i].qty++;
      renderCart();
    };
  });

  document.querySelectorAll(".minus").forEach(btn => {
    btn.onclick = () => {
      const i = btn.dataset.index;
      if (cart[i].qty > 1) cart[i].qty--;
      renderCart();
    };
  });

  document.querySelectorAll(".remove").forEach(btn => {
    btn.onclick = () => {
      const i = btn.dataset.index;
      cart.splice(i, 1);
      renderCart();
    };
  });
}

// ==========================
// UPDATE ORDER SUMMARY
// ==========================
function updateSummary(totalItems, subtotal, shipping, freeMsg) {
  if (totalItemsEl) totalItemsEl.innerText = totalItems;
  if (subtotalEl) subtotalEl.innerText = `${subtotal}`;
  if (shippingEl) shippingEl.innerText = shipping === 0 ? "Free" : `${shipping}`;
  if (totalEl) totalEl.innerText = `${finalTotal}`;
  if (totalPriceEl) totalPriceEl.innerText = `${finalTotal}`;
  if (freeMsgEl) freeMsgEl.innerText = freeMsg;
}

// ==========================
// EMPTY CART FUNCTION
// ==========================
function emptyCart() {
  cart = [];
  localStorage.removeItem('cart');
  renderCart();
}

// ==========================
// CHECKOUT BUTTON
// ==========================
if (checkoutBtn) {
  checkoutBtn.onclick = () => {
    if (cart.length === 0) {
      alert("Cart is empty 😢");
      return;
    }

    // CALCULATE SUBTOTAL AND SHIPPING
    let subtotal = 0;
    cart.forEach(item => {
      const price = parseFloat(item.price.toString().replace(/[^0-9.]/g, "")) || 0;
      subtotal += price * (item.qty || 1);
    });

    let shipping = (subtotal > 0 && subtotal < 200) ? 40 : 0;
    let total = subtotal + shipping;

    // SAVE TO LOCALSTORAGE
    localStorage.setItem("cartSubtotal", subtotal);
    localStorage.setItem("cartShipping", shipping);
    localStorage.setItem("cartTotal", total);

    // GO TO PAYMENT PAGE
    window.location.href = "payment.html";
  };
}

// ==========================
// EMPTY CART BUTTON EVENT
// ==========================
if (emptyBtn) {
  emptyBtn.addEventListener('click', () => {
    emptyCart();
    alert("Your cart is now empty!");
  });
}

// ==========================
// ADD TO CART FUNCTION
// ==========================
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingIndex = cart.findIndex(
    item => item.id === product.id && item.color === product.color && item.size === product.size
  );

  if (existingIndex > -1) {
    cart[existingIndex].qty += product.qty || 1;
  } else {
    cart.push({ ...product, qty: product.qty || 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// ==========================
// INITIAL LOAD
// ==========================
renderCart();