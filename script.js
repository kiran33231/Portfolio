document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Mobile menu ---------- */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  });
});

/* ---------- Active nav link on scroll ---------- */
const sections = document.querySelectorAll('main .level, .hero');
const navLinks = document.querySelectorAll('.hud-nav a');
const lpSegs = document.querySelectorAll('.lp-seg');
const sectionIds = ['about', 'skills', 'projects', 'contact'];

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      const idx = sectionIds.indexOf(id);
      if (idx > -1) {
        lpSegs.forEach((seg, i) => seg.classList.toggle('active', i <= idx));
      }
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(s => { if (s.id) navObserver.observe(s); });

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

/* ---------- Hero screen slideshow ---------- */
const slides = document.querySelectorAll('.hero-slide');
let slideIndex = 0;
if (slides.length) {
  setInterval(() => {
    slides[slideIndex].classList.remove('active');
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add('active');
  }, 2600);
}

/* ---------- Modals ---------- */
const openButtons = document.querySelectorAll('.btn-open');
const closeButtons = document.querySelectorAll('[data-close]');

openButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = document.getElementById(btn.dataset.target);
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });
});

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}

closeButtons.forEach(btn => btn.addEventListener('click', closeAllModals));

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeAllModals();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllModals();
});
