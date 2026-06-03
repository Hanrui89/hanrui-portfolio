const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

const applyFilters = document.getElementById("applyFilters");

if (applyFilters) {
  applyFilters.addEventListener("click", () => {
    const category = document.getElementById("categoryFilter").value.toLowerCase();
    const year = document.getElementById("yearFilter").value.toLowerCase();
    const type = document.getElementById("typeFilter")?.value.toLowerCase() || "all";
    const keyword = document.getElementById("searchInput").value.toLowerCase().trim();

    document.querySelectorAll(".research-card").forEach((card) => {
      const cardCategory = (card.dataset.category || "").toLowerCase();
      const cardYear = (card.dataset.year || "").toLowerCase();
      const cardType = (card.dataset.type || "").toLowerCase();
      const cardText = card.textContent.toLowerCase();

      const categoryMatch = category === "all" || cardCategory.includes(category);
      const yearMatch = year === "all" || cardYear.includes(year);
      const typeMatch = type === "all" || cardType.includes(type);
      const keywordMatch = !keyword || cardText.includes(keyword);

      card.classList.toggle("hidden", !(categoryMatch && yearMatch && typeMatch && keywordMatch));
    });
  });
}
