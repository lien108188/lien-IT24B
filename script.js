// NAVIGATION ACTIVE LINK 
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
  link.addEventListener("click", function() {
    navLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});

//  SCROLL REVEAL ANIMATION
window.addEventListener("scroll", reveal);
function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 120;
    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

// TOGGLE MENU (for mobile view) 
const menuIcon = document.querySelector("#menu-icon");
const navMenu = document.querySelector(".nav-menu");

if (menuIcon) {
  menuIcon.addEventListener("click", () => {
    navMenu.classList.toggle("show-menu");
  });
}

//  TESTIMONIAL SLIDER 
let currentSlide = 0;
const slides = document.querySelectorAll(".testimonial");
const totalSlides = slides.length;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = i === index ? "block" : "none";
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

if (slides.length > 0) {
  showSlide(currentSlide);
  setInterval(nextSlide, 4000);
}

//  "MORE MENU" BUTTON
const moreMenuBtn = document.querySelector("#more-menu");
const hiddenMenus = document.querySelectorAll(".menu-item.hidden");

if (moreMenuBtn) {
  moreMenuBtn.addEventListener("click", () => {
    hiddenMenus.forEach(item => item.classList.toggle("hidden"));
    if (moreMenuBtn.textContent === "More Menu") {
      moreMenuBtn.textContent = "Show Less";
    } else {
      moreMenuBtn.textContent = "More Menu";
    }
  });
}

// SCROLL TO TOP BUTTON 
const scrollTopBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});