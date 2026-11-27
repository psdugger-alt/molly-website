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
