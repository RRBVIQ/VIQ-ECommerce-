// ================= BLOG MODAL =================
const modal = document.querySelector(".blog-modal");
const modalTitle = document.querySelector(".modal-title");
const modalText = document.querySelector(".modal-text");
const modalImg = document.querySelector(".modal-img");
const closeBtn = document.querySelector(".close-modal");

const readBtns = document.querySelectorAll(".old-read-btn");

// OPEN MODAL
readBtns.forEach(btn => {
  btn.addEventListener("click", () => {

    modalTitle.innerText = btn.dataset.title;
    modalText.innerText = btn.dataset.content;

    // ✅ force image refresh (fix caching issue)
    modalImg.src = btn.dataset.img + "?t=" + new Date().getTime();

    modal.classList.add("active");
    document.body.classList.add("blur");
  });
});

// CLOSE BUTTON
if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    document.body.classList.remove("blur");
  });
}

// CLICK OUTSIDE CLOSE
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      document.body.classList.remove("blur");
    }
  });
}

// ================= CATEGORY REDIRECT =================
function goToCategory(section) {
  window.location.href = "category.html#" + section;
}

// ================= BACKGROUND SLIDER =================
const slides = document.querySelectorAll(".bg-slider img");
let index = 0;

function changeSlide() {
  if (slides.length === 0) return;

  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}

// run slider
if (slides.length > 0) {
  setInterval(changeSlide, 3000);
}

// ================= POPUP =================
const subPopup = document.getElementById("subscribePopup");

// ================= BLOG FORM (NAME + EMAIL) =================
const mainForm = document.querySelector(".newsletter-form-main");

if (mainForm) {
  mainForm.addEventListener("submit", function(e) {
    e.preventDefault();

    fetch("https://formsubmit.co/Sarita.Jaitwani@rrbvisioniiq.onmicrosoft.com", {
      method: "POST",
      body: new FormData(mainForm)
    })
    .then(() => {
      subPopup.classList.add("active");
      document.body.classList.add("popup-active");
      mainForm.reset();
    })
    .catch(() => {
      alert("Error sending form!");
    });
  });
}

// ================= SIDEBAR FORM =================
const sideForm = document.querySelector(".newsletter-form");

if (sideForm) {
  sideForm.addEventListener("submit", function(e) {
    e.preventDefault();

    fetch(sideForm.action, {
      method: "POST",
      body: new FormData(sideForm)
    })
    .then(() => {
      subPopup.classList.add("active");
      document.body.classList.add("popup-active");
      sideForm.reset();
    });
  });
}

// ================= FOOTER FORM =================
const subForm = document.querySelector(".subscribe-form");

if (subForm) {
  subForm.addEventListener("submit", function(e) {
    e.preventDefault();

    fetch(subForm.action, {
      method: "POST",
      body: new FormData(subForm)
    })
    .then(() => {
      subPopup.classList.add("active");
      document.body.classList.add("popup-active");
      subForm.reset();
    });
  });
}

// ================= CLOSE =================
function closeSubscribe() {
  subPopup.classList.remove("active");
  document.body.classList.remove("popup-active");
}


// ===== MOBILE MENU =====
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});