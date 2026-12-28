const header = document.querySelector(".site-header");
const toggle = document.querySelector("#menu-toggle");
const menu = document.querySelector("#menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("hidden", !open);
  updateHeader();
}

// The header needs a background when it covers content or shows the menu.
function updateHeader() {
  const menuOpen = toggle.getAttribute("aria-expanded") === "true";
  header.toggleAttribute("data-solid", window.scrollY > 8 || menuOpen);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

// Mark the link of the section that is in the middle of the screen.
const links = new Map(
  [...document.querySelectorAll(".nav-link")].map((link) => [link.hash.slice(1), link]),
);

const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) links.get(target.id).setAttribute("aria-current", "true");
      else links.get(target.id).removeAttribute("aria-current");
    }
  },
  { rootMargin: "-50% 0px -50% 0px" },
);

for (const id of links.keys()) observer.observe(document.getElementById(id));
