document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('#navMenu .nav-link');

  navItems.forEach(item => {
    item.addEventListener('click', function () {
      // Удаляем класс 'active' у всех li
      navItems.forEach(el => el.classList.remove('active'));

      // Добавляем класс 'active' к нажатому li
      this.classList.add('active');
    });
  });
});

const scrollBtn = document.getElementById('scroll-btn');
const scrollTarget = document.getElementById('projects');

scrollBtn.addEventListener('click', () => {

  scrollTarget.scrollIntoView({ block: 'start' });
});

const sections = document.querySelectorAll('.section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(entries => {
  
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      if (!id) return;

      navLinks.forEach(link => link.classList.remove('active'));

      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}, {
  threshold: 0.6
});

sections.forEach(section => {
    observer.observe(section);
});