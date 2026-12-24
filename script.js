// STEP 11: Add alert('Welcome to my website!'); below, test it, then remove it.


// STEP 12: Change the value of this variable and check the Services section on the page
let welcomeOffer = "Special Launch Offer: Free Consultation This Week!";
document.getElementById("offer-banner").textContent = welcomeOffer;

// STEP 13: Modify the threshold number (500) or the messages inside this if / else check
let cartTotal = 600;
let discountThreshold = 500;

if (cartTotal >= discountThreshold) {
  console.log("Discount Applied! Your order qualifies for 10% off.");
} else {
  console.log("Add more items to unlock the 10% discount.");
}

// STEP 14: Change the text or action triggered when the hero button is clicked
const actionBtn = document.getElementById("action-btn");
const statusMsg = document.getElementById("status-msg");

actionBtn.addEventListener("click", function () {
  statusMsg.textContent = "Thanks for clicking! Scroll down to view our services.";
});

// STEP 15: Submit the form empty to test validation, then customize the message and set .style.color to "red"
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const formError = document.getElementById("form-error");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Stops the page from refreshing

  if (nameInput.value.trim() === "" || emailInput.value.trim() === "") {
    formError.textContent = "Please fill in both your Name and Email.";
    // Add formError.style.color = "red"; on the next line!
  } else {
    formError.style.color = "green";
    formError.textContent = "Message sent successfully! Thank you, " + nameInput.value + ".";
    contactForm.reset();
  }
});
