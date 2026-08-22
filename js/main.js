const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// Sparse decorative cherry blossom petals.
// Kept deliberately light so they do not distract from the page.
const petalLayer = document.getElementById('petalLayer');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (petalLayer && !reduceMotion) {
  const totalPetals = 7;

  for (let i = 0; i < totalPetals; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--duration', `${10 + Math.random() * 8}s`);
    petal.style.setProperty('--delay', `${-Math.random() * 14}s`);
    petal.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
    petal.style.setProperty('--spin', `${260 + Math.random() * 420}deg`);
    petal.style.opacity = String(0.35 + Math.random() * 0.35);
    petalLayer.appendChild(petal);
  }
}
