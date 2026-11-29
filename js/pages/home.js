/**
 * SSR — Homepage Controller (index.html)
 * Renders the shared layout and initializes scroll-reveal animations.
 */

import { renderHeader } from "../components/header.js";
import { renderFooter } from "../components/footer.js";

document.addEventListener("DOMContentLoaded", () => {
  renderHeader("home");
  renderFooter();

  initScrollReveal();
});

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-on-scroll');
  
  if (!('IntersectionObserver' in window)) {
    // Fallback: reveal everything immediately
    revealElements.forEach(el => {
      el.classList.add('revealed');
      el.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}
