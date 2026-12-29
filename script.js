const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const navIndicator = document.querySelector(".nav-indicator");

function moveNavIndicator(link) {
  if (!link || !navIndicator || window.innerWidth <= 900) return;
  navIndicator.style.width = `${link.offsetWidth}px`;
  navIndicator.style.transform = `translateX(${link.offsetLeft}px)`;
}

moveNavIndicator(document.querySelector(".nav-link.active"));
window.addEventListener("resize", () => {
  moveNavIndicator(document.querySelector(".nav-link.active"));
});

navItems.forEach((link) => {
  link.addEventListener("mouseenter", () => moveNavIndicator(link));
  link.addEventListener("mouseleave", () => {
    moveNavIndicator(document.querySelector(".nav-link.active"));
  });
});

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sections = document.querySelectorAll(".section");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
    moveNavIndicator(document.querySelector(".nav-link.active"));
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

const skillObserver = new IntersectionObserver((entries) => {
  if (!entries[0].isIntersecting) return;
  document.querySelectorAll(".skill-row i").forEach((bar) => {
    bar.style.width = bar.style.getPropertyValue("--level");
  });
  skillObserver.disconnect();
}, { threshold: 0.25 });

const skillsSection = document.querySelector(".skills-section");
skillObserver.observe(skillsSection);

const cursorGlow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});
