// =======================
// 🌐 NAVBAR FUNCTIONALITY
// =======================

// Smooth scroll + Hamburger toggle
const navLinks = document.querySelectorAll('.nav-links a');
const navList = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

// Smooth scroll
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    navList.classList.remove('active');
  });
});

// Hamburger menu toggle (mobile)
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navList.classList.toggle('active');
  });
}

// Close menu when clicking outside (mobile)
document.addEventListener('click', (e) => {
  if (navList.classList.contains('active') && 
      !navList.contains(e.target) && 
      !hamburger.contains(e.target)) {
    navList.classList.remove('active');
  }
});

// ===========================
// 🌙 NAVBAR FADE-IN ON SCROLL
// ===========================
const faders = document.querySelectorAll('.fade-in');
function handleFade() {
  faders.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 90) el.classList.add('show');
  });
}
window.addEventListener('scroll', handleFade);
handleFade();

// ==========================
// 🦶 FOOTER YEAR AUTO UPDATE
// ==========================
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Email format check
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// ========== LOGIN FORM ==========
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }

    if (!isValidEmail(email)) {
      alert("Please enter a valid email!");
      return;
    }

    alert("Login successful!");
  });
}

// ========== SIGNUP FORM ==========
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fname = document.getElementById("fname").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!fname || !lname || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    if (!isValidEmail(email)) {
      alert("Please enter a valid email!");
      return;
    }

    alert("Signup successful!");
  });
}