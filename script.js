// ==========================
// CART LOGIC
// ==========================
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCountEl = document.querySelector(".cart-count");
  if (cartCountEl) {
    cartCountEl.innerText = cart.length;
  }
}
updateCartCount();

document.querySelectorAll(".add-cart").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const card = btn.closest(".card");
    const name = card.querySelector("h3").innerText;
    const price = card.querySelector("p").innerText;
    const img = card.querySelector("img").src;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price, img, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    btn.innerText = "✔ Added";
    btn.style.background = "green";
    setTimeout(() => {
      btn.innerText = "Add to Cart";
      btn.style.background = "#0b2c5f";
    }, 1000);
  });
});

const cartBtn = document.querySelector(".cart");
if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    window.location.href = "cart.html";
  });
}

// ==========================
// SLIDERS
// ==========================

// Background Slider
const slides = document.querySelectorAll(".bg-slider img");
let bgIndex = 0;
if (slides.length > 0) {
  setInterval(() => {
    slides.forEach((slide) => slide.classList.remove("active"));
    bgIndex = (bgIndex + 1) % slides.length;
    slides[bgIndex].classList.add("active");
  }, 3000);
}

// Card Image Slider
document.querySelectorAll(".card-slider").forEach((slider) => {
  const images = slider.querySelectorAll("img");
  const nextBtn = slider.querySelector(".next");
  const prevBtn = slider.querySelector(".prev");
  let currentIndex = 0;

  function showImage(index) {
    images.forEach((img) => img.classList.remove("active"));
    images[index].classList.add("active");
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    });
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
    });
  }
});

// Testimonial Slider
const testimonialSlider = document.getElementById("slider");
if (testimonialSlider) {
  const totalSlides = testimonialSlider.children.length;
  const tName = document.getElementById("name");
  const tText = document.getElementById("text");
  const dots = document.querySelectorAll(".dot");

  const names = ["Arjun Mehta", "Ananya Sharma", "Rahul Verma"];
  const texts = [
    "Amazing quality and fast delivery. Loved it!",
    "Best purchase I've made this year. Highly recommend.",
    "Stylish and comfortable. Totally worth the price.",
  ];

  let index = 0;
  function updateSlider() {
    const slideWidth = testimonialSlider.parentElement.clientWidth;
    testimonialSlider.style.transform = `translateX(-${index * slideWidth}px)`;
    if (tName) tName.innerText = names[index];
    if (tText) tText.innerText = texts[index];
    dots.forEach((d) => d.classList.remove("active"));
    if (dots[index]) dots[index].classList.add("active");
  }

  const nextBtn = document.querySelector(".t-next");
  const prevBtn = document.querySelector(".t-prev");
  if (nextBtn)
    nextBtn.onclick = () => {
      index = (index + 1) % totalSlides;
      updateSlider();
    };
  if (prevBtn)
    prevBtn.onclick = () => {
      index = (index - 1 + totalSlides) % totalSlides;
      updateSlider();
    };

  setInterval(() => {
    index = (index + 1) % totalSlides;
    updateSlider();
  }, 3000);
}

// ==========================
// UI INTERACTION
// ==========================

// View More Products
const viewBtn = document.querySelector(".view-btn");
const hiddenCards = document.querySelectorAll(".hidden");
let expanded = false;
if (viewBtn) {
  viewBtn.addEventListener("click", () => {
    expanded = !expanded;
    hiddenCards.forEach(
      (card) => (card.style.display = expanded ? "block" : "none"),
    );
    viewBtn.innerText = expanded ? "View Less" : "View More";
  });
}

// Category Redirect
function goToCategory(section) {
  window.location.href = "category.html#" + section;
}

// ==========================
// FORMS & POPUPS
// ==========================

// Newsletter Subscription
const subForm = document.querySelector(".subscribe-form");
const subPopup = document.getElementById("subscribePopup");
if (subForm) {
  subForm.addEventListener("submit", function (e) {
    e.preventDefault();
    fetch(subForm.action, {
      method: "POST",
      body: new FormData(subForm),
    }).then(() => {
      if (subPopup) subPopup.style.display = "flex";
      subForm.reset();
    });
  });
}
function closeSubscribe() {
  if (subPopup) subPopup.style.display = "none";
}

// Influencer Form & Dashboard
const influencerForm = document.getElementById("influencerForm");
const influencerPopup = document.getElementById("influencerPopup");
if (influencerForm) {
  influencerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    let name = formData.get("name");
    let code =
      name.toUpperCase().replace(/\s/g, "").slice(0, 5) +
      Math.floor(Math.random() * 1000);

    localStorage.setItem(
      "affiliateUser",
      JSON.stringify({
        referralCode: code,
        earnings: 0,
        clicks: 0,
        signups: 0,
        orders: 0,
      }),
    );

    fetch(this.action, { method: "POST", body: formData });
    if (influencerPopup) influencerPopup.style.display = "flex";

    setTimeout(() => {
      window.location.href = "affiliate.html";
    }, 2000);
    this.reset();
  });
}

function goToDashboard() {
  window.location.href = "affiliate.html";
}

function renderAffiliateDashboard() {
  const panel = document.getElementById("affiliateDashboardPanel");
  if (!panel) return;

  const user = JSON.parse(localStorage.getItem("affiliateUser")) || {
    name: "Affiliate Partner",
    referralCode: "AFF123",
    earnings: 0,
    clicks: 0,
    signups: 0,
    orders: 0,
    payouts: [],
  };

  const metrics = [
    { id: "aff-earnings", value: `₹${user.earnings}` },
    { id: "aff-clicks", value: user.clicks },
    { id: "aff-signups", value: user.signups },
    { id: "aff-orders", value: user.orders },
  ];

  metrics.forEach((metric) => {
    const el = document.getElementById(metric.id);
    if (el) el.textContent = metric.value;
  });

  const refInput = document.getElementById("aff-refLink");
  if (refInput) {
    refInput.value = `${window.location.origin}/index.html?ref=${user.referralCode}`;
  }

  const tableBody = document.getElementById("aff-earningsTable");
  if (tableBody) {
    const payouts =
      user.payouts && user.payouts.length
        ? user.payouts
        : [
            {
              date: "2025-08-01",
              user: "Rahul",
              order: "ORD-1024",
              commission: "₹120",
            },
            {
              date: "2025-08-12",
              user: "Priya",
              order: "ORD-1128",
              commission: "₹180",
            },
          ];

    tableBody.innerHTML = payouts
      .map(
        (row) => `
          <tr>
            <td>${row.date}</td>
            <td>${row.user}</td>
            <td>${row.order}</td>
            <td>${row.commission}</td>
          </tr>
        `,
      )
      .join("");
  }
}

const affiliateSigninForm = document.getElementById("affiliateSigninForm");
if (affiliateSigninForm) {
  affiliateSigninForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("affiliateEmail").value.trim();
    const password = document.getElementById("affiliatePassword").value.trim();
    const stored = JSON.parse(localStorage.getItem("affiliateUser")) || {
      name: "Affiliate Partner",
      email,
      password,
      referralCode:
        "AFF" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      earnings: 0,
      clicks: 0,
      signups: 0,
      orders: 0,
      payouts: [],
    };

    stored.email = email;
    stored.password = password;
    localStorage.setItem("affiliateUser", JSON.stringify(stored));
    renderAffiliateDashboard();
    document
      .getElementById("affiliateDashboardPanel")
      .scrollIntoView({ behavior: "smooth" });
    affiliateSigninForm.reset();
  });
}

const affiliateSignupForm = document.getElementById("affiliateSignupForm");
if (affiliateSignupForm) {
  affiliateSignupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("affiliateName").value.trim();
    const email = document.getElementById("affiliateSignupEmail").value.trim();
    const password = document
      .getElementById("affiliateSignupPassword")
      .value.trim();
    const phone = document.getElementById("affiliatePhone").value.trim();
    const social = document.getElementById("affiliateSocial").value.trim();

    const user = {
      name,
      email,
      password,
      phone,
      social,
      referralCode:
        "AFF" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      earnings: 0,
      clicks: 0,
      signups: 0,
      orders: 0,
      payouts: [],
    };

    localStorage.setItem("affiliateUser", JSON.stringify(user));
    renderAffiliateDashboard();
    document
      .getElementById("affiliateDashboardPanel")
      .scrollIntoView({ behavior: "smooth" });
    affiliateSignupForm.reset();
  });
}

// ==========================
// TIPS & CONTENT GENERATOR
// ==========================

const fitnessTips = [
  "💧 Drink water regularly",
  "🧘 Practice yoga daily",
  "🥗 Eat clean",
  "💪 Consistency is key",
  "🏃 Stay active",
];
const educationTips = [
  "Learn daily 📚",
  "Stay consistent 💪",
  "Upgrade your skills 🚀",
  "Practice regularly 🎯",
];

function setRandomTips() {
  const fBox = document.getElementById("fitnessTip");
  const eBox = document.getElementById("educationTip");
  if (fBox)
    fBox.innerText =
      fitnessTips[Math.floor(Math.random() * fitnessTips.length)];
  if (eBox)
    eBox.innerText =
      educationTips[Math.floor(Math.random() * educationTips.length)];
}

function generateContent() {
  const output = document.getElementById("contentOutput");
  const productName = document.getElementById("productName")?.value.trim();
  const offerText = document.getElementById("offerText")?.value.trim();
  if (output && productName && offerText) {
    output.innerText = `Caption: Buy ${productName} now! ${offerText}\nDescription: Premium quality ${productName}. ${offerText}.`;
  }
}

// ==========================
// GLOBAL INITIALIZATION
// ==========================

document.addEventListener("DOMContentLoaded", () => {
  console.log("Global initialization...");

  // Sticky Header
  const header = document.querySelector(".header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 50);
    });
  }

  // Mobile Menu Drawer
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.querySelector(".nav");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      navMenu.classList.toggle("active");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
      }
    });

    document.addEventListener("click", (e) => {
      if (
        navMenu.classList.contains("active") &&
        !navMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        navMenu.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.replace("fa-times", "fa-bars");
        }
      }
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.replace("fa-times", "fa-bars");
        }
      });
    });
  }

  // Initial Data
  setRandomTips();
  const dash = document.getElementById("dashboard-section");
  if (dash) dash.style.display = "none";

  if (document.getElementById("affiliateDashboardPanel")) {
    renderAffiliateDashboard();
  }
});

// ==========================
// SEARCH LOGIC
// ==========================
document
  .querySelector("#searchInput")
  ?.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      const query = this.value.toLowerCase().trim();
      const routes = {
        home: "index.html#hero-wrapper",
        category: "category.html#category-section",
        fashion: "category.html#fashion",
        blog: "blog.html#blog-section",
        about: "about.html#hero-section",
        contact: "contact.html#hero-section",
      };

      for (let key in routes) {
        if (query.includes(key)) {
          window.location.href = routes[key];
          return;
        }
      }
      alert("No result found 😢");
    }
  });
