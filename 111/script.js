// -----------------------------------
// 🎉 Part 1: Event Handling
// -----------------------------------

// Click Event
document.getElementById("clickBtn").addEventListener("click", () => {
  document.getElementById("clickMessage").textContent = "You clicked the button! 🎉";
});

// Mouseover Event
document.getElementById("hoverInput").addEventListener("mouseover", () => {
  document.getElementById("hoverMessage").textContent = "You hovered over the input! 🖱️";
});

// -----------------------------------
// 🎮 Part 2: Interactive Elements
// -----------------------------------

// 1. Light/Dark Mode Toggle
document.getElementById("modeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// 2. Counter
let count = 0;
const countDisplay = document.getElementById("count");

document.getElementById("increase").addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

document.getElementById("decrease").addEventListener("click", () => {
  if (count > 0) {
    count--;
    countDisplay.textContent = count;
  }
});

// 3. FAQ Section
const faqQuestion = document.querySelector(".faq-question");
const faqAnswer = document.querySelector(".faq-answer");

faqQuestion.addEventListener("click", () => {
  faqAnswer.style.display =
    faqAnswer.style.display === "block" ? "none" : "block";
});

// -----------------------------------
// 📋✅ Part 3: Form Validation
// -----------------------------------
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop form from submitting

  let valid = true;

  // Clear previous errors
  document.querySelectorAll(".error").forEach(err => err.textContent = "");
  document.getElementById("formSuccess").textContent = "";

  // Name Validation
  const name = document.getElementById("name").value.trim();
  if (name.length < 2) {
    document.getElementById("nameError").textContent = "Name must be at least 2 characters.";
    valid = false;
  }

  // Email Validation (Regex)
  const email = document.getElementById("email").value.trim();
  const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailRegex.test(email)) {
    document.getElementById("emailError").textContent = "Enter a valid email.";
    valid = false;
  }

  // Password Validation
  const password = document.getElementById("password").value.trim();
  if (password.length < 6) {
    document.getElementById("passwordError").textContent = "Password must be at least 6 characters.";
    valid = false;
  }

  // If valid → Show success message
  if (valid) {
    document.getElementById("formSuccess").textContent = "🎉 Signup successful!";
    document.getElementById("signupForm").reset();
  }
});
