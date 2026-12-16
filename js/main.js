const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const projectFilters = document.querySelectorAll(".project-filters button");
const projectCards = document.querySelectorAll(".project-card");

projectFilters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const filter = filterButton.dataset.filter;

    projectFilters.forEach((button) => {
      button.classList.toggle("active", button === filterButton);
    });

    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const imageDialog = document.querySelector(".image-dialog");
const dialogImage = imageDialog?.querySelector("img");

document.querySelectorAll(".project-image-button").forEach((previewButton) => {
  previewButton.addEventListener("click", () => {
    if (!imageDialog || !dialogImage) return;
    dialogImage.src = previewButton.dataset.preview;
    dialogImage.alt = previewButton.querySelector("img")?.alt ?? "";
    imageDialog.showModal();
  });
});

imageDialog?.querySelector(".dialog-close")?.addEventListener("click", () => {
  imageDialog.close();
});

imageDialog?.addEventListener("click", (event) => {
  if (event.target === imageDialog) imageDialog.close();
});

const backToTop = document.querySelector(".back-to-top");

window.addEventListener(
  "scroll",
  () => {
    backToTop?.classList.toggle("visible", window.scrollY > 240);
  },
  { passive: true },
);

const sections = [...document.querySelectorAll(".panel[id]")];
const navigationLinks = [...document.querySelectorAll(".nav-links a")];

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navigationLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${visible.target.id}`,
      );
    });
  },
  { rootMargin: "-20% 0px -55%", threshold: [0.1, 0.35, 0.6] },
);

sections.forEach((section) => observer.observe(section));
