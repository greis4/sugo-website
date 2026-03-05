/* =========================
   SUGO Website - main.js
   (NO CSS edits required)
   Features:
   1) Mobile menu (hamburger)
   2) Dark mode + localStorage (inline)
   3) Scroll observer (adds class only)
   4) Services filter (inline hide/show)
   5) Contact form validation (alerts + optional inline errors)
   ========================= */

// ---------- 1) MOBILE MENU ----------
(() => {
  const navbarLinks = document.querySelectorAll(".nav-menu .nav-link");
  const menuOpenButton = document.querySelector("#menu-open-button");
  const menuCloseButton = document.querySelector("#menu-close-button");

  if (!menuOpenButton || !menuCloseButton) return;

  menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
  });

  menuCloseButton.addEventListener("click", () => menuOpenButton.click());

  navbarLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (document.body.classList.contains("show-mobile-menu")) menuOpenButton.click();
    });
  });
})();

// ---------- 2) DARK MODE + localStorage (no CSS needed) ----------
(() => {
  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.body.dataset.theme = theme;

    // minimal inline styling so you don't touch CSS
    document.body.style.backgroundColor = isDark ? "#0f0f10" : "";
    document.body.style.color = isDark ? "#ffffff" : "";

    localStorage.setItem("theme", theme);
    themeToggle.setAttribute("aria-pressed", String(isDark));
  };

  const saved = localStorage.getItem("theme") || "light";
  applyTheme(saved);

  themeToggle.addEventListener("click", () => {
    const current = document.body.dataset.theme === "dark" ? "dark" : "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });
})();

// ---------- 3) SCROLL REVEAL (adds class only; optional visual) ----------
(() => {
  const revealTargets = document.querySelectorAll("section, .reveal");
  if (!revealTargets.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => io.observe(el));
})();

// ---------- 4) SERVICES FILTER (no CSS needed) ----------
(() => {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".service-card");

  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const cat = card.dataset.category;
        const show = filter === "all" || cat === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });
})();

// ---------- 5) CONTACT FORM VALIDATION (no CSS needed) ----------
(() => {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  const nameEl = form.querySelector("#name") || form.querySelector('input[type="text"]');
  const emailEl = form.querySelector("#email") || form.querySelector('input[type="email"]');
  const subjectEl = form.querySelector("#subject");
  const messageEl = form.querySelector("#message") || form.querySelector("textarea");

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const getVal = (el) => (el ? el.value.trim() : "");

  form.addEventListener("submit", (e) => {
    const errors = [];

    if (nameEl && !getVal(nameEl)) errors.push("Name is required.");
    if (emailEl) {
      const v = getVal(emailEl);
      if (!v) errors.push("Email is required.");
      else if (!isValidEmail(v)) errors.push("Email is not valid.");
    }

    if (subjectEl && !getVal(subjectEl)) errors.push("Subject is required.");
    if (messageEl) {
      const v = getVal(messageEl);
      if (!v) errors.push("Message is required.");
      else if (v.length < 20) errors.push("Message must be at least 20 characters.");
    }

    if (errors.length) {
      e.preventDefault();
      alert(errors.join("\n"));
    }
  });
})
// Back to top button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
if(window.scrollY > 300){
backToTop.style.display = "block";
}else{
backToTop.style.display = "none";
}
});

backToTop.addEventListener("click", () => {
window.scrollTo({
top:0,
behavior:"smooth"
});
});

// Bonus #2: highlight active page in navbar (works with file:// and hosting)
(() => {
  const path = window.location.pathname;
  const currentFile = path.substring(path.lastIndexOf("/") + 1) || "index.html";

  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = (link.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || href.startsWith("http")) return;

    if (href === currentFile) link.classList.add("active");
    else link.classList.remove("active");
  });
})();