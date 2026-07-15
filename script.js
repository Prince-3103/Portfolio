// =========================================================
//  Portfolio interactions
// =========================================================

// ---- Navbar: add background on scroll ----
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
});

// ---- Mobile menu toggle ----
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  navLinks.classList.toggle("open");
});
// close menu after clicking a link
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menuBtn.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ---- Typing effect in hero ----
// EDIT ME: change these to describe you
const roles = [
  "Web Developer",
  "CS Student",
  "Java & C++ Enthusiast",
  "Problem Solver",
];
const typedEl = document.getElementById("typed");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const current = roles[roleIndex];
  typedEl.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(type, 90);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 45);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, deleting ? 1400 : 350);
  }
}
type();

// ---- Reveal-on-scroll + animate skill bars ----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal, .skill").forEach((el) => observer.observe(el));

// ---- Contact form (front-end only demo validation) ----
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    note.textContent = "Please fill in all fields.";
    note.className = "form-note err";
    return;
  }
  if (!emailOk) {
    note.textContent = "Hmm, that email looks off.";
    note.className = "form-note err";
    return;
  }
  note.textContent = `Thanks, ${name}! Your message has been noted. 🎉`;
  note.className = "form-note ok";
  form.reset();
  // NOTE: this is a static site, so nothing is actually emailed.
  // To receive messages, connect a service like Formspree or EmailJS.
});

// ---- Footer year ----
document.getElementById("year").textContent = new Date().getFullYear();
