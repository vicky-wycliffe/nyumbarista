// Menu tabs
const tabs = document.querySelectorAll('.tab');
const lists = document.querySelectorAll('.menu-list');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    lists.forEach((l) => l.classList.remove('is-active'));
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(tab.dataset.tab).classList.add('is-active');
  });
});

// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// If a photo is missing, show a colored tile instead of a broken image
document.querySelectorAll('.menu-list img').forEach((img) => {
  img.addEventListener('error', () => {
    img.removeAttribute('src');
    img.classList.add('no-photo');
  });
});
