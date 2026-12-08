// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Mobile menu =====
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});

navLinks.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// ===== Nav border, active link, back-to-top =====
const nav = document.querySelector(".nav");
const toTop = document.getElementById("to-top");
const sections = document.querySelectorAll("main section[id]");
const menuLinks = document.querySelectorAll(".nav-links a[href^='#']");

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 20);
  toTop.classList.toggle("show", y > 600);

  let current = "";
  sections.forEach(sec => {
    if (y >= sec.offsetTop - 120) current = sec.id;
  });
  menuLinks.forEach(a =>
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`)
  );
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Typing effect =====
const words = ["decisions", "dashboards", "data pipelines", "clean insights", "business value"];
const typed = document.getElementById("typed");
let wordIndex = 0, charIndex = words[0].length, deleting = true;

function type() {
  const word = words[wordIndex];
  typed.textContent = word.slice(0, charIndex);

  if (deleting) {
    charIndex--;
    if (charIndex < 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      charIndex = 0;
    }
  } else {
    charIndex++;
    if (charIndex > words[wordIndex].length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  }
  setTimeout(type, deleting ? 50 : 90);
}
setTimeout(type, 2000);

// ===== Scroll reveal =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== Project filters =====
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");

filters.forEach(btn =>
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    cards.forEach(card => {
      const match = f === "all" || card.dataset.category.split(" ").includes(f);
      card.classList.toggle("hidden", !match);
    });
  })
);

// ===== Copy email =====
const copyBtn = document.getElementById("copy-email");
copyBtn.addEventListener("click", async () => {
  const email = document.getElementById("email-text").textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "Copied!";
  } catch {
    copyBtn.textContent = email;
  }
  setTimeout(() => (copyBtn.textContent = "Copy Email"), 2000);
});
