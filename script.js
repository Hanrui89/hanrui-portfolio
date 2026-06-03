const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

const carouselSlides = document.querySelectorAll(".carousel-slide");
let carouselIndex = 0;

if (carouselSlides.length > 1) {
  setInterval(() => {
    carouselSlides[carouselIndex].classList.remove("active");
    carouselIndex = (carouselIndex + 1) % carouselSlides.length;
    carouselSlides[carouselIndex].classList.add("active");
  }, 3500);
}
