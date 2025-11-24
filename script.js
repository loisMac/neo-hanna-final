// script.js

// ==============================
// YEAR IN FOOTER
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});


// ==============================
// ✨ INTRO REVEAL ANIMATION
// ==============================
window.addEventListener("load", () => {
  const intro = document.getElementById("introOverlay");
  const hero = document.querySelector(".hero-delayed");

  // Play intro then reveal hero
  setTimeout(() => {
    intro.classList.add("is-hidden");

    setTimeout(() => {
      if (hero) {
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";
      }
    }, 450);

  }, 2300);
});


// ==============================
// ✨ SCROLL REVEAL USING INTERSECTION OBSERVER
// ==============================
const fadeEls = document.querySelectorAll(".fade-in-up");
const staggerEls = document.querySelectorAll(".stagger");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

fadeEls.forEach((el) => observer.observe(el));
staggerEls.forEach((el) => observer.observe(el));


// ==============================
// ✨ MOBILE NAVIGATION
// ==============================
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("is-open");
    nav.classList.toggle("is-open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        navToggle.classList.remove("is-open");
      }
    });
  });
}


// ==============================
// ✨ WORK FILTERS
// ==============================
const filterButtons = document.querySelectorAll(".filter-btn");
const workItems = document.querySelectorAll(".work-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    filterButtons.forEach((b) => b.classList.remove("filter-btn-active"));
    btn.classList.add("filter-btn-active");

    workItems.forEach((item) => {
      const cat = item.getAttribute("data-category");
      item.style.display = filter === "all" || cat === filter ? "" : "none";
    });
  });
});


// ==============================
// ✨ WORK MODAL LOGIC
// ==============================
const modal = document.getElementById("workModal");

if (modal) {
  const title = modal.querySelector(".modal-title");
  const meta = modal.querySelector(".modal-meta");
  const desc = modal.querySelector(".modal-description");

  workItems.forEach((item) => {
    item.addEventListener("click", () => {
      title.textContent = item.dataset.title;
      meta.textContent = item.dataset.meta;
      desc.textContent = item.dataset.description;

      modal.classList.add("is-visible");
      document.body.style.overflow = "hidden";
    });
  });

  modal.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  function closeModal() {
    modal.classList.remove("is-visible");
    document.body.style.overflow = "";
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}


// ==============================
// ✨ PAGE TRANSITION BETWEEN PAGES
// ==============================
const layer = document.querySelector(".page-transition-layer");

if (layer) {
  // Reveal initial page
  requestAnimationFrame(() => layer.classList.remove("is-active"));

  document.querySelectorAll("a[href$='.html']").forEach((link) => {
    link.addEventListener("click", (e) => {
      // Respect CMD/CTRL click
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;

      e.preventDefault();
      const target = link.getAttribute("href");

      layer.classList.add("is-active");

      setTimeout(() => (window.location.href = target), 430);
    });
  });
}


// ==============================
// ✨ OPTIONAL: COMMISSIONS PAGE STAGGER
// ==============================
// Automatically staggers each commission block for nicer pacing
const commissionBlocks = document.querySelectorAll(".commission-detail, .commission-block");

commissionBlocks.forEach((block, i) => {
  block.style.transitionDelay = `${i * 0.09}s`;
});
