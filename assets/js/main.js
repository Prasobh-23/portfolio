const role = document.querySelector(".role");
const roleText = document.querySelector(".role-text");

function positionRoleCursor() {
  if (role && roleText) {
    role.style.setProperty("--role-text-width", `${roleText.getBoundingClientRect().width}px`);
  }
}

positionRoleCursor();
document.fonts?.ready.then(positionRoleCursor);
window.addEventListener("resize", positionRoleCursor);
if ("ResizeObserver" in window && roleText) {
  new ResizeObserver(positionRoleCursor).observe(roleText);
}

const navLinks = [...document.querySelectorAll(".main-nav a[href^='#']")];
const mainNav = document.querySelector(".main-nav");
const navToggle = document.querySelector(".nav-toggle");
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActiveNav(sectionId) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveNav(link.hash.slice(1));
    mainNav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open navigation");
  });
});

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav?.classList.toggle("is-open", !isOpen);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    mainNav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open navigation");
  }
});

function activateContactAtPageEnd() {
  const distanceToEnd = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
  if (distanceToEnd <= 4) setActiveNav("contact");
}

window.addEventListener("scroll", activateContactAtPageEnd, { passive: true });
window.addEventListener("resize", activateContactAtPageEnd);
activateContactAtPageEnd();

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const distanceToEnd = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
    if (distanceToEnd <= 4) {
      setActiveNav("contact");
      return;
    }
    const visibleSections = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visibleSections.length) setActiveNav(visibleSections[0].target.id);
  }, { rootMargin: "-22% 0px -65% 0px", threshold: 0 });

  navSections.forEach((section) => sectionObserver.observe(section));
} else {
  setActiveNav(window.location.hash.slice(1) || "home");
}
