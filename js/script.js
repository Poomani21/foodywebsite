/* ============================================
   Maison Olive — Interactivity
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {

  // Navbar scroll effect
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // Smooth scroll (progressive enhancement over CSS scroll-behavior)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const top = target.getBoundingClientRect().top + window.scrollY - 70;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    });
  });

  // Menu tabs
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".menu-grid");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.cat;
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.querySelector(`.menu-grid[data-panel="${cat}"]`).classList.add("active");
    });
  });

  // Reveal on scroll
  const revealTargets = document.querySelectorAll(
    ".section-head, .dish, .chef-photo, .chef-content, .contact-info, .contact-form, .strip-item"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => io.observe(el));

  // Contact form
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;
    if (!name || !email || !date) {
      msg.textContent = "Please fill in name, email, and date.";
      msg.style.color = "#b8894a";
      return;
    }
    msg.textContent = `Thank you, ${name.split(" ")[0]}! We'll confirm your reservation shortly.`;
    msg.style.color = "#4a5d3a";
    form.reset();
  });

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
});
