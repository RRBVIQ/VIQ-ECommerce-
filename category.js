
// ==========================
// CART COUNT (TOTAL QTY)
// ==========================
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let totalQty = 0;
  cart.forEach(item => totalQty += item.qty);

  const countEl = document.querySelector(".cart-count");
  if (countEl) countEl.innerText = totalQty;
}
updateCartCount();


// ==========================
// ADD TO CART
// ==========================
document.addEventListener("click", function (e) {

  if (!e.target.classList.contains("add-cart")) return;

  const btn = e.target;
  const card = btn.closest(".category-card");

  const name = card.querySelector("h3").innerText.trim();
  const id = card.getAttribute("data-id") || name;

  let size = "default";
  const sizeRadio = card.querySelector(".size-select input:checked");
  if (sizeRadio) size = sizeRadio.value;

  let color = "default";
  const colorRadio = card.querySelector(".color-select input:checked");
  if (colorRadio) color = colorRadio.value;

  let img = card.querySelector(".product-img").src;
  if (colorRadio && colorRadio.dataset.img) {
    img = colorRadio.dataset.img;
  }

  let weight = "default";
  let price = "";

  const select = card.querySelector(".weight-select, .variant-select");

  if (select) {
    const selectedOption = select.options[select.selectedIndex];
    weight = selectedOption.value;
    price = "₹" + selectedOption.dataset.price;
  } else {
    const priceEl = card.querySelector(".price");
    price = priceEl ? priceEl.innerText : "₹0";
  }

  const finalName = name + " (" + weight + ")";
  const uniqueKey = `${id}-${size}-${color}-${weight}`;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.key === uniqueKey);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      key: uniqueKey,
      id,
      name: finalName,
      price,
      img,
      size,
      color,
      weight,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  btn.innerText = "✔ Added";
  btn.style.background = "green";

  setTimeout(() => {
    btn.innerText = "Add to Cart";
    btn.style.background = "#0b2c5f";
  }, 1000);

});


// ==========================
// CART PAGE REDIRECT
// ==========================
const cartBtn = document.querySelector(".cart");
if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    window.location.href = "cart.html";
  });
}


// ==========================
// SEARCH FILTER
// ==========================
const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    document.querySelectorAll(".category-card").forEach(card => {
      const name = card.getAttribute("data-name") || "";

      card.style.display = name.includes(value) ? "" : "none";
    });
  });
}


// ==========================
// VIEW MORE / LESS
// ==========================
document.querySelectorAll(".category-section").forEach(section => {

  const btn = section.querySelector(".view-btn");
  const hiddenCards = section.querySelectorAll(".hidden");

  let expanded = false;

  if (!btn) return;

  btn.addEventListener("click", () => {
    hiddenCards.forEach(card => {
      card.style.display = expanded ? "none" : "block";
    });

    btn.innerText = expanded ? "View More" : "View Less";
    expanded = !expanded;
  });

});


// ==========================
// SUBSCRIBE FORM
// ==========================
const subForm = document.querySelector(".subscribe-form");
const subPopup = document.getElementById("subscribePopup");

if (subForm) {
  subForm.addEventListener("submit", function(e) {
    e.preventDefault();

    fetch(subForm.action, {
      method: "POST",
      body: new FormData(subForm)
    }).then(() => {
      if (subPopup) subPopup.style.display = "flex";
      subForm.reset();
    });
  });
}

function closeSubscribe() {
  if (subPopup) subPopup.style.display = "none";
}


// ==========================
// BACKGROUND SLIDER
// ==========================
const slides = document.querySelectorAll(".bg-slider img");
let index = 0;

function changeSlide() {
  if (slides.length === 0) return;

  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}

setInterval(changeSlide, 3000);


// ==========================
// VARIANT PRICE UPDATE (FIXED)
// ==========================
document.querySelectorAll(".weight-select, .variant-select").forEach(select => {
  select.addEventListener("change", () => {

    const price = select.options[select.selectedIndex].dataset.price;
    const card = select.closest(".category-card");

    const priceEl = card.querySelector(".price");
    if (priceEl) priceEl.innerText = "₹" + price;

  });
});


// ==========================
// COLOR CHANGE (IMAGE + PRICE)
// ==========================
document.querySelectorAll(".category-card").forEach(card => {

  const radios = card.querySelectorAll(".color-select input");
  if (radios.length === 0) return;

  const mainImg = card.querySelector(".product-img");
  const priceEl = card.querySelector(".price");

  radios.forEach(radio => {
    radio.addEventListener("change", () => {

      if (mainImg && radio.dataset.img) {
        mainImg.src = radio.dataset.img;
      }

      if (priceEl && radio.dataset.price) {
        priceEl.innerText = "₹" + radio.dataset.price;
      }

    });
  });

});


// ==========================
// ADD "VIEW CART" BUTTON NEXT TO EACH "ADD TO CART"
// ==========================
document.querySelectorAll('.category-card').forEach(card => {
  const addBtn = card.querySelector('.add-cart');
  if (!addBtn) return;

  // CREATE VIEW CART BUTTON
  const viewCartBtn = document.createElement('button');
  viewCartBtn.innerText = "View Cart 🛒";
  viewCartBtn.className = "view-cart";
  
  // CLICK EVENT - GO TO CART PAGE
  viewCartBtn.addEventListener('click', () => {
    window.location.href = 'cart.html';
  });

  // ADD BUTTON AFTER "ADD TO CART"
  addBtn.insertAdjacentElement('afterend', viewCartBtn);
});


// ===== MOBILE MENU =====
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});