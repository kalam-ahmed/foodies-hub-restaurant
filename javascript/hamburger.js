const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const barIcon = hamburger.querySelector("i");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation(); // click bubble stop
  navLinks.classList.toggle("show");

  // Icon toggle
  if (barIcon.classList.contains("fa-bars")) {
    barIcon.classList.remove("fa-bars");
    barIcon.classList.add("fa-xmark");
  } else {
    barIcon.classList.remove("fa-xmark");
    barIcon.classList.add("fa-bars");
  }
});

document.addEventListener("click", (e) => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    navLinks.classList.remove("show");

    // Always reset to bars icon when nav closes
    barIcon.classList.remove("fa-xmark");
    barIcon.classList.add("fa-bars");
  }
});
