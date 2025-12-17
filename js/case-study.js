// 1. 移动端导航栏切换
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
    navbarLinks.style.zIndex = '999';
  } else {
    navbarLinks.style.display = 'none';
  }
});

// 2. 视频模态框功能
const videoThumbnails = document.querySelectorAll('.video-thumbnail');
const videoModal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const closeModal = document.querySelector('.close-modal');

// 打开模态框
videoThumbnails.forEach(thumbnail => {
  thumbnail.addEventListener('click', () => {
    const videoUrl = thumbnail.getAttribute('data-video');
    // 处理YouTube链接，添加embed格式
    const embedUrl = videoUrl.replace('watch?v=', 'embed/') + '?autoplay=1';
    modalVideo.src = embedUrl;
    videoModal.style.display = 'flex';
    // 禁止页面滚动
    document.body.style.overflow = 'hidden';
  });
});

// 关闭模态框（按钮）
closeModal.addEventListener('click', () => {
  videoModal.style.display = 'none';
  modalVideo.src = ''; // 清除视频源，防止音频继续播放
  document.body.style.overflow = 'auto'; // 恢复页面滚动
});

// 关闭模态框（点击外部）
videoModal.addEventListener('click', (e) => {
  if (e.target === videoModal) {
    videoModal.style.display = 'none';
    modalVideo.src = '';
    document.body.style.overflow = 'auto';
  }
});

// 3. ROI计算器功能
const roiForm = document.getElementById('roi-form');
const timeSavedEl = document.getElementById('time-saved');
const costSavedEl = document.getElementById('cost-saved');
const collabIncreaseEl = document.getElementById('collab-increase');

// 计算ROI逻辑（基于文档案例中的效率提升数据）
roiForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // 获取表单输入值
  const researchers = parseInt(document.getElementById('researchers').value);
  const publications = parseInt(document.getElementById('publications').value);
  const hoursPerWeek = parseInt(document.getElementById('hours').value);
  const hourlyRate = parseFloat(document.getElementById('hourly-rate').value);
  
  // 核心计算逻辑（参考文档中UC Berkeley案例：40%时间节省，65%合作增长）
  const weeksPerYear = 52;
  const timeSavedPercent = 0.4; // 40%时间节省
  const collabIncreasePercent = 65; // 65%合作增长
  
  // 计算年度总时间（小时）
  const totalAnnualHours = researchers * hoursPerWeek * weeksPerYear;
  // 计算节省的时间
  const timeSaved = Math.round(totalAnnualHours * timeSavedPercent);
  // 计算节省的成本
  const costSaved = timeSaved * hourlyRate;
  // 格式化数字（千分位分隔、保留2位小数）
  const formattedCostSaved = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(costSaved);
  
  // 更新结果显示
  timeSavedEl.textContent = `${timeSaved.toLocaleString()} hours`;
  costSavedEl.textContent = formattedCostSaved;
  collabIncreaseEl.textContent = `${collabIncreasePercent}%`;
  
  // 结果区域动画效果
  const roiResults = document.getElementById('roi-results');
  roiResults.classList.add('animate-result');
  setTimeout(() => {
    roiResults.classList.remove('animate-result');
  }, 1000);
});

// 添加结果动画样式
const style = document.createElement('style');
style.textContent = `
  .animate-result {
    animation: pulse 0.5s ease-in-out;
  }
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.02); box-shadow: 0 0 15px rgba(44, 90, 160, 0.1); }
    100% { transform: scale(1); }
  }
  
  /* 滚动淡入动画 */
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

// 4. 滚动淡入动画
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

// 为所有section添加动画监听
document.querySelectorAll('.section, .case-study-header, .video-testimonials, .roi-calculator, .cta').forEach(section => {
  section.classList.add('fade-out');
  observer.observe(section);
});

// 5. 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId !== '#') {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  });
});

// 6. 窗口大小变化时重置导航栏
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) {
    navbarLinks.style.display = 'flex';
    navbarLinks.style.flexDirection = 'row';
    navbarLinks.style.position = 'static';
    navbarLinks.style.top = 'auto';
    navbarLinks.style.left = 'auto';
    navbarLinks.style.right = 'auto';
    navbarLinks.style.backgroundColor = 'transparent';
    navbarLinks.style.padding = '0';
    navbarLinks.style.boxShadow = 'none';
    navbarLinks.style.borderRadius = '0';
  } else if (!navbarLinks.classList.contains('active')) {
    navbarLinks.style.display = 'none';
  }
});