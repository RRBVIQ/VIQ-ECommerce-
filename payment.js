// // ==========================
// // PAYMENT.JS - FULL CODE
// // ==========================

// // GET TOTALS FROM LOCALSTORAGE
// const subtotal = parseFloat(localStorage.getItem("cartSubtotal")) || 0;
// const shipping = parseFloat(localStorage.getItem("cartShipping")) || 0;
// const total = parseFloat(localStorage.getItem("cartTotal")) || 0;

// // SHOW TOTAL
// const totalEl = document.getElementById("totalAmount");
// if (totalEl) totalEl.innerText = "₹" + total;

// // GENERATE ORDER ID
// const orderID = "ORD" + Date.now();
// localStorage.setItem("orderID", orderID);
// localStorage.setItem("orderAmount", total);

// // GENERATE QR CODE
// function generateQR() {
//   const upiID = "7986987141@ptaxis"; // Your UPI ID
//   const upiLink = `upi://pay?pa=${upiID}&pn=MyStore&am=${total}&cu=INR`;

//   const qrImg = document.getElementById("qrImg");
//   if (qrImg) {
//     qrImg.src =
//       "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
//       encodeURIComponent(upiLink);
//   }
// }
// generateQR();

// // SEND EMAIL USING EMAILJS
// function sendEmail() {
//   if (!window.emailjs) return;

//   emailjs.send("service_id", "template_id", {
//     order_id: orderID,
//     amount: total,
//     to_email: "Sarita.Jaitwani@rrbvisioniiq.onmicrosoft.com"
//   }).then(() => {
//     console.log("Email sent ✅");
//   }).catch((err) => {
//     console.error("Email failed ❌", err);
//   });
// }

// // COMPLETE PAYMENT FUNCTION
// function completePayment() {
//   const statusText = document.getElementById("statusText");
//   if (!statusText) return;

//   if (total === 0) {
//     statusText.innerText = "Cart is empty ❌ Add items first";
//     return;
//   }

//   statusText.innerText = "Processing Payment... ⏳";

//   setTimeout(() => {
//     const success = Math.random() < 0.9; // 90% success rate

//     if (success) {
//       statusText.innerText = "Payment Successful ✅";

//       // Send email
//       sendEmail();

//       // Clear cart
//       localStorage.removeItem("cart");
//       localStorage.removeItem("cartSubtotal");
//       localStorage.removeItem("cartShipping");
//       localStorage.removeItem("cartTotal");

//       // Redirect to success page
//       setTimeout(() => {
//         window.location.href = "success.html";
//       }, 2000);
//     } else {
//       statusText.innerText = "Payment Failed ❌ Try again";
//     }
//   }, 2000);
// }

// // OPTIONAL: AUTO PAYMENT SIMULATION
// function simulatePaymentDetection() {
//   const statusText = document.getElementById("statusText");
//   if (!statusText) return;

//   statusText.innerText = "Waiting for Payment... ⏳";

//   const interval = setInterval(() => {
//     const paymentDone = Math.random() < 0.5; // simulate
//     if (paymentDone) {
//       clearInterval(interval);
//       completePayment();
//     }
//   }, 3000);
// }
// simulatePaymentDetection();




// ==========================
// PAYMENT.JS - FULL CODE
// ==========================

// GET TOTALS FROM LOCALSTORAGE
const subtotal = parseFloat(localStorage.getItem("cartSubtotal")) || 0;
const shipping = parseFloat(localStorage.getItem("cartShipping")) || 0;
const total = parseFloat(localStorage.getItem("cartTotal")) || 0;

// SHOW TOTAL
const totalEl = document.getElementById("totalAmount");
if (totalEl) totalEl.innerText = "₹" + total;

// GENERATE ORDER ID
const orderID = "ORD" + Date.now();
localStorage.setItem("orderID", orderID);
localStorage.setItem("orderAmount", total);

// GENERATE QR CODE
function generateQR() {
  const upiID = "7986987141@ptaxis"; // Your UPI ID
  const upiLink = `upi://pay?pa=${upiID}&pn=MyStore&am=${total}&cu=INR`;

  const qrImg = document.getElementById("qrImg");
  if (qrImg) {
    qrImg.src =
      "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
      encodeURIComponent(upiLink);
  }
}
generateQR();

// SEND EMAIL USING EMAILJS
function sendEmail() {
  if (!window.emailjs) return;

  emailjs.send("service_id", "template_id", {
    order_id: orderID,
    amount: total,
    to_email: "Sarita.Jaitwani@rrbvisioniiq.onmicrosoft.com"
  }).then(() => {
    console.log("Email sent ✅");
  }).catch((err) => {
    console.error("Email failed ❌", err);
  });
}

// ==========================
// COMPLETE PAYMENT FUNCTION
// ==========================
function completePayment() {
  const statusText = document.getElementById("statusText");
  if (!statusText) return;

  // Prevent payment if cart is empty
  if (total === 0) {
    statusText.innerText = "Cart is empty ❌ Add items first";
    return;
  }

  // Wait for user to confirm payment
  statusText.innerText = "Verifying payment... ⏳";

  // Here we simulate checking for real payment
  setTimeout(() => {
    // 🔹 In real world: check payment gateway/API
    // For simulation, ask user to click "Confirm Payment" again after paying via UPI
    const paymentConfirmed = confirm(
      `Have you completed the payment of ₹${total} using your UPI?`
    );

    if (paymentConfirmed) {
      statusText.innerText = "Payment Successful ✅";

      // Send email
      sendEmail();

      // Clear cart
      localStorage.removeItem("cart");
      localStorage.removeItem("cartSubtotal");
      localStorage.removeItem("cartShipping");
      localStorage.removeItem("cartTotal");

      // Redirect to success page
      setTimeout(() => {
        window.location.href = "success.html";
      }, 2000);
    } else {
      statusText.innerText = "Payment not detected ❌ Please try again";
    }
  }, 1500);
}

// ✅ ONLY MANUAL PAYMENT NOW
// User clicks "Confirm Payment" to trigger completePayment