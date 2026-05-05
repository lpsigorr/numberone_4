// Hamburger menu toggle (basic)
const hamburger = document.querySelector('.hamburger');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
});

// Smooth scroll for buttons
document.querySelector('.btn-secondary')?.addEventListener('click', () => {
  document.querySelector('.services')?.scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('.btn-primary')?.addEventListener('click', () => {
  alert('Formulaire de devis — à intégrer');
});