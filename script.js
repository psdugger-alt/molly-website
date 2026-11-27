// ---------- Scroll fades ----------
// Anything with class="reveal" starts hidden (see styles.css) and gets
// "is-visible" the first time 15% of it is on screen.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));


// ---------- Hamburger menu (smaller screens) ----------
const nav = document.querySelector(".nav");
const menuButton = document.querySelector(".nav-toggle");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
document.querySelectorAll(".nav-links a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});


// ---------- Jump to top button ----------
// Shows once you're past the hero; turns cream over dark sections.
const toTop = document.querySelector(".to-top");
const hero = document.querySelector(".hero");
const darkSections = [...document.querySelectorAll(".quote-banner, .services, .footer")];

function updateToTop() {
  toTop.classList.toggle("is-visible", window.scrollY > hero.offsetHeight * 0.8);

  const buttonMiddle = toTop.getBoundingClientRect().top + toTop.offsetHeight / 2;
  const overDark = darkSections.some((section) => {
    const box = section.getBoundingClientRect();
    return buttonMiddle > box.top && buttonMiddle < box.bottom;
  });
  toTop.classList.toggle("on-dark", overDark);
}

window.addEventListener("scroll", updateToTop, { passive: true });
updateToTop();


// ---------- Testimonials: next one every 6 seconds ----------
const slider = document.querySelector("#testimonial-slider");

if (slider) {
  const track = slider.querySelector(".testimonial-track");
  const slides = [...slider.querySelectorAll(".testimonial")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let timer;

  // one dot per testimonial
  const dots = slides.map((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
    dot.addEventListener("click", () => {
      goTo(i);
      start();
    });
    slider.querySelector(".testimonial-dots").appendChild(dot);
    return dot;
  });

  function goTo(index) {
    current = (index + slides.length) % slides.length; // wraps around
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => dot.setAttribute("aria-current", i === current));
    slides.forEach((slide, i) => slide.setAttribute("aria-hidden", i !== current));
  }

  function stop() {
    clearInterval(timer);
  }

  function start() {
    stop();
    if (!reduceMotion) timer = setInterval(() => goTo(current + 1), 6000);
  }

  // pause while hovering or using the dots
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", start);

  // swipe left or right on phones
  let touchStartX = 0;
  slider.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
    stop();
  }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    const distance = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 40) goTo(current + (distance < 0 ? 1 : -1));
    start();
  });

  goTo(0);
  start();
}


// ---------- Contact form ----------
// GitHub Pages can't send email, so for now "Send" opens the visitor's
// email app with their message filled in. To receive messages directly,
// sign up for a form service (e.g. Formspree) and put its address in action="".
const contactForm = document.querySelector(".contact-form");

if (contactForm?.getAttribute("action") === "#") {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const { email, message } = contactForm.elements;
    const subject = encodeURIComponent("Website enquiry");
    const body = encodeURIComponent(`${message.value}\n\nFrom: ${email.value}`);
    window.location.href = `mailto:${contactForm.dataset.email}?subject=${subject}&body=${body}`;
  });
}
