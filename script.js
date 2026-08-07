const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');

document.documentElement.classList.add('js');

menu?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});

const revealTargets = document.querySelectorAll('.product-card, .ritual__image, .ritual__copy, .ingredients');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealTargets.forEach((target) => observer.observe(target));
