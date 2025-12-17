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

// 价格切换（月付/年付）
const pricingSwitch = document.getElementById('pricing-switch');
const proPrice = document.getElementById('pro-price');
const instPrice = document.getElementById('inst-price');

pricingSwitch.addEventListener('change', () => {
  if (pricingSwitch.checked) {
    // 年付
    proPrice.textContent = '40';
    instPrice.textContent = '3,000';
    document.querySelectorAll('.period')[1].textContent = '/year';
    document.querySelectorAll('.period')[2].textContent = '/year';
  } else {
    // 月付
    proPrice.textContent = '4';
    instPrice.textContent = '250';
    document.querySelectorAll('.period')[1].textContent = '/month';
    document.querySelectorAll('.period')[2].textContent = '/month';
  }
});

// 报价表单提交处理
const quoteForm = document.getElementById('quote-form');

quoteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // 收集表单数据
  const formData = new FormData(quoteForm);
  const data = Object.fromEntries(formData.entries());
  
  // 模拟表单提交
  console.log('Form submitted:', data);
  
  // 显示成功消息
  alert('Thank you for your request! Our sales team will contact you within 2 business days.');
  
  // 重置表单
  quoteForm.reset();
});

// FAQ 折叠功能
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const parent = question.parentElement;
    parent.classList.toggle('active');
  });
});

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