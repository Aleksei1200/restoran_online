// Плавный скролл
document.querySelectorAll('.header__link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const id = link.getAttribute('href').substring(1);
    document.getElementById(id).scrollIntoView({behavior: 'smooth'});
  });
});

// Анимация появления секций при скролле
const reveals = document.querySelectorAll('.reveal');
window.addEventListener('scroll', () => {
  for (let r of reveals) {
    const windowHeight = window.innerHeight;
    const revealTop = r.getBoundingClientRect().top;
    if (revealTop < windowHeight - 100) {
      r.classList.add('active');
    }
  }
});
