const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
document.documentElement.classList.add('js');

menu?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.product-card, .ritual-copy').forEach((item) => observer.observe(item));
