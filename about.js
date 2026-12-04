// CART COUNT LOAD
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCountEl = document.querySelector(".cart-count");

  if (cartCountEl) {
    cartCountEl.innerText = cart.length;
  }
}
updateCartCount();

// CART CLICK
const cartBtn = document.querySelector(".cart");

if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    window.location.href = "cart.html";
  });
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

document.addEventListener("DOMContentLoaded", function() {
  const numberCards = document.querySelectorAll('.number-card');
  const numberCardPopup = document.getElementById('numberCardPopup');
  const popupTitle = document.getElementById('popupTitle');
  const popupImage = document.getElementById('popupImage');
  const popupDescription = document.getElementById('popupDescription');

  numberCards.forEach(card => {
    const btn = card.querySelector('.number-btn');
    btn.addEventListener('click', () => {
      // Set title
      popupTitle.textContent = card.querySelector('h3').textContent;

      // Set description from data attribute
      popupDescription.textContent = btn.getAttribute('data-description');

      // Set image
      popupImage.src = card.querySelector('img').src;

      // Show popup
      numberCardPopup.style.display = 'flex';
      document.body.classList.add('modal-open');
    });
  });
});

// Close popup
function closeNumberCardPopup() {
  const numberCardPopup = document.getElementById('numberCardPopup');
  numberCardPopup.style.display = 'none';
  document.body.classList.remove('modal-open');
}

// ===== MOBILE MENU =====
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});