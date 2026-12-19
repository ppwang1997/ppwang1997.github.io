const filterButtons = document.querySelectorAll(".filter-button");
const publications = document.querySelectorAll(".publication-item");
const navLinks = document.querySelectorAll(".nav a");
const backToTop = document.querySelector(".back-to-top");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    publications.forEach((item) => {
      item.classList.toggle("is-hidden", filter !== "all" && item.dataset.type !== filter);
    });
  });
});

const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const setActiveNav = () => {
  const current = sections.findLast((section) => section.getBoundingClientRect().top < 150);

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", current && link.getAttribute("href") === `#${current.id}`);
  });

  backToTop.classList.toggle("is-visible", window.scrollY > 600);
};

window.addEventListener("scroll", setActiveNav, { passive: true });
window.addEventListener("load", setActiveNav);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector("#year").textContent = new Date().getFullYear();
