// ========================
//  Pratham Kumar — Portfolio
//  JavaScript Interactions
// ========================

// Fade-in on scroll
const fadeEls = document.querySelectorAll('.highlight-card, .timeline-item, .contact-card, .skill-pill');
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// Hero elements fade in on load
window.addEventListener('load', () => {
  const heroEls = document.querySelectorAll('.hero-label, .hero-name, .hero-tagline, .hero-desc, .hero-cta, .hero-photo-wrap');
  heroEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200 + i * 120);
  });
});

// Contact form handler
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  if (success) {
    success.style.display = 'block';
    e.target.reset();
    setTimeout(() => { success.style.display = 'none'; }, 5000);
  }
}

// Duplicate ticker for seamless loop (if ticker not already doubled in HTML)
const ticker = document.querySelector('.ticker');
if (ticker) {
  const clone = ticker.innerHTML;
  ticker.innerHTML = clone + clone;
}
