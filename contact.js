// ==========================
// GET CART DATA
// ==========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");
const totalItemsEl = document.getElementById("totalItems");


// ==========================
// RENDER CART
// ==========================
function renderCart() {
  if (!cartItems) return;

  cartItems.innerHTML = "";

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

    totalPriceEl.innerText = "₹0";
    totalItemsEl.innerText = "0";
    return;
  } 
}

const form = document.getElementById("contactForm");
const popup = document.getElementById("successPopup");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  fetch(form.action, {
    method: "POST",
    body: new FormData(form)
  })
  .then(() => {
    popup.style.display = "flex";
    form.reset();
  })
  .catch(() => {
    alert("Something went wrong!");
  });
});

function closePopup() {
  popup.style.display = "none";
}

// ==========================
// CATEGORY REDIRECT
// ==========================
function goToCategory(section) {
  window.location.href = "category.html#" + section;
}

const subForm = document.querySelector(".subscribe-form");
const subPopup = document.getElementById("subscribePopup");

subForm.addEventListener("submit", function(e) {
  e.preventDefault();

  fetch(subForm.action, {
    method: "POST",
    body: new FormData(subForm)
  }).then(() => {
    subPopup.style.display = "flex";
    subForm.reset();
  });
});

function closeSubscribe() {
  subPopup.style.display = "none";
}
// BACKGROUND SLIDER
const slides = document.querySelectorAll(".bg-slider img");
let index = 0;

function changeSlide() {
  slides[index].classList.remove("active");

  index = (index + 1) % slides.length;

  slides[index].classList.add("active");
}

// change every 3 seconds
setInterval(changeSlide, 3000);


// ===== MOBILE MENU =====
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});
