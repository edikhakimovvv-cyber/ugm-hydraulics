const drawer = document.querySelector('.drawer');
const menuBtn = document.querySelector('.mobile-menu');
const closeDrawer = () => drawer?.classList.remove('open');

menuBtn?.addEventListener('click', () => {
  drawer?.classList.toggle('open');
});

drawer?.addEventListener('click', (event) => {
  if (event.target === drawer) closeDrawer();
});

document.querySelectorAll('.drawer a').forEach((link) => {
  link.addEventListener('click', closeDrawer);
});

const form = document.querySelector('.contact-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const phone = data.get('phone');
  const service = data.get('service');

  alert(`Спасибо, ${name}! Мы свяжемся по номеру ${phone} и уточним детали по услуге: ${service}.`);
  form.reset();
});
