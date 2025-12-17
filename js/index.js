// 移动端导航栏切换
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarLinks = document.querySelector('.navbar-links');

navbarToggle.addEventListener('click', () => {
  navbarLinks.classList.toggle('active');
  if (navbarLinks.classList.contains('active')) {
    navbarLinks.style.display = 'flex';
    navbarLinks.style.flexDirection = 'column';
    navbarLinks.style.position = 'absolute';
    navbarLinks.style.top = '70px';
    navbarLinks.style.left = '0';
    navbarLinks.style.right = '0';
    navbarLinks.style.backgroundColor = 'var(--white)';
    navbarLinks.style.padding = '30px';
    navbarLinks.style.boxShadow = 'var(--shadow)';
    navbarLinks.style.borderRadius = '0 0 8px 8px';
  } else {
    navbarLinks.style.display = 'none';
  }
});

// 滚动动画效果
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// 为需要动画的元素添加观察
document.querySelectorAll('.section').forEach(section => {
  section.classList.add('fade-out');
  observer.observe(section);
});

// 添加CSS动画样式
const style = document.createElement('style');
style.textContent = `
  .fade-out {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-in {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId !== '#') {
      document.querySelector(targetId).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
