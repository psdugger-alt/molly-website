// Fade sections in as you scroll down to them.
// Anything with class="reveal" starts hidden (see styles.css).
// When it scrolls into view, we add "is-visible" and the CSS fades it in.

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // only fade in once
      }
    });
  },
  {
    threshold: 0.15, // start when 15% of the item is on screen
  }
);

revealItems.forEach((item) => observer.observe(item));


// Hamburger menu: open and close the nav on phones.
const nav = document.querySelector(".nav");
const menuButton = document.querySelector(".nav-toggle");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

// Tap the button: open if closed, close if open
menuButton.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

// Tap a link: close the menu so you can see the section
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Press Escape: close the menu
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
