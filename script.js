// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

// Expand and collapse project descriptions
document.querySelectorAll(".expand-project").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const isExpanded = card.classList.toggle("expanded");
    button.setAttribute("aria-expanded", String(isExpanded));
    button.firstChild.textContent = isExpanded ? "Close details " : "Explore project ";
    button.querySelector("span").textContent = isExpanded ? "−" : "＋";
  });
});

// Project category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      const show = selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.hidden = !show;
      if (!show) {
        card.classList.remove("expanded");
        const expandButton = card.querySelector(".expand-project");
        expandButton.setAttribute("aria-expanded", "false");
        expandButton.innerHTML = 'Explore project <span>＋</span>';
      }
    });
  });
});

// Update copyright year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Back-to-top control
const backToTop = document.getElementById("back-to-top");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
}
