/* Aurelle — GSAP scroll animations + newsletter form.
   Animations are skipped when GSAP is unavailable or the visitor prefers reduced motion. */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (window.gsap && window.ScrollTrigger && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);

  // Hero text rises in, one line after another
  gsap.from(".hero .reveal", { y: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12 });

  // Rings float in and rotate slowly
  gsap.from(".ring-a", { scale: 0.7, opacity: 0, rotate: -40, duration: 1.4, ease: "power3.out", delay: 0.2 });
  gsap.from(".ring-b", { scale: 0.6, opacity: 0, rotate: 60, duration: 1.4, ease: "power3.out", delay: 0.4 });
  gsap.to(".sparkle", { scale: 1.6, opacity: 0.4, duration: 1.2, repeat: -1, yoyo: true, stagger: 0.4, ease: "sine.inOut" });

  // Parallax on the hero art while scrolling
  gsap.to(".hero-art", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Section headings and cards fade up when they enter the screen
  gsap.utils.toArray(".section-head, .piece, .craft li, .story-quote, .story-text, .visit").forEach((el) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } });
  });
}

/* Newsletter / fitting request (demo: nothing is sent) */
const form = document.getElementById("signup");
const msg = document.getElementById("signup-msg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    msg.textContent = "Please enter a valid email address.";
    msg.className = "signup-msg err";
    form.email.setAttribute("aria-invalid", "true");
    form.email.focus();
    return;
  }
  form.email.removeAttribute("aria-invalid");
  msg.textContent = `Thank you. We'll send fitting times to ${email}.`;
  msg.className = "signup-msg ok";
  form.reset();
});
