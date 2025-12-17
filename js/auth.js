// 认证页面交互功能

document.addEventListener('DOMContentLoaded', function() {
  // 密码显示/隐藏切换
  const togglePasswordButtons = document.querySelectorAll('.toggle-password');
  
  togglePasswordButtons.forEach(button => {
    button.addEventListener('click', function() {
      const input = this.parentElement.querySelector('input');
      const icon = this.querySelector('i');
      
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      }
    });
  });

  // 密码强度检查（仅注册页）
  const passwordInput = document.getElementById('password');
  if (passwordInput) {
    passwordInput.addEventListener('input', checkPasswordStrength);
  }

  // 表单提交处理
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  if (signupForm) {
    signupForm.addEventListener('submit', handleSignup);
  }

  // 社交登录按钮点击
  document.querySelectorAll('.btn-social').forEach(button => {
    button.addEventListener('click', function() {
      const platform = this.classList.contains('google') ? 'Google' : 
                      this.classList.contains('orcid') ? 'ORCID' : 'Institution';
      alert(`This would initiate ${platform} authentication. In a real app, this would redirect to ${platform} OAuth.`);
    });
  });
});

// 密码强度检查函数
function checkPasswordStrength() {
  const password = this.value;
  const strengthText = document.getElementById('strengthText');
  const segments = document.querySelectorAll('.strength-segment');
  
  if (!strengthText || !segments.length) return;
  
  // 重置样式
  segments.forEach(segment => {
    segment.style.backgroundColor = '#e1e5eb';
  });
  
  if (password.length === 0) {
    strengthText.textContent = 'Weak';
    strengthText.style.color = '#666';
    return;
  }
  
  let strength = 0;
  
  // 长度检查
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  
  // 复杂度检查
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  
  // 更新UI
  const colors = ['#ff4d4d', '#ff944d', '#ffd24d', '#4dff4d'];
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  
  // 确保strength在0-3范围内
  strength = Math.min(strength, 3);
  
  for (let i = 0; i <= strength; i++) {
    if (segments[i]) {
      segments[i].style.backgroundColor = colors[strength];
    }
  }
  
  strengthText.textContent = labels[strength];
  strengthText.style.color = colors[strength];
}

// 登录表单处理
function handleLogin(e) {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // 简单的验证
  if (!email || !password) {
    showAlert('Please fill in all required fields.', 'error');
    return;
  }
  
  if (!isValidEmail(email)) {
    showAlert('Please enter a valid email address.', 'error');
    return;
  }
  
  // 模拟API调用
  showAlert('Logging in...', 'info');
  
  // 在实际应用中，这里会是API调用
  setTimeout(() => {
    showAlert('Login successful! Redirecting to dashboard...', 'success');
    
    // 在实际应用中，这里会是重定向
    // window.location.href = 'dashboard.html';
  }, 1500);
}

// 注册表单处理
function handleSignup(e) {
  e.preventDefault();
  
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const institution = document.getElementById('institution').value;
  const department = document.getElementById('department').value;
  const terms = document.getElementById('terms').checked;
  
  // 验证
  if (!firstName || !lastName || !email || !password || !confirmPassword || !institution || !department) {
    showAlert('Please fill in all required fields.', 'error');
    return;
  }
  
  if (!isValidEmail(email)) {
    showAlert('Please enter a valid email address.', 'error');
    return;
  }
  
  if (password !== confirmPassword) {
    showAlert('Passwords do not match.', 'error');
    return;
  }
  
  if (password.length < 8) {
    showAlert('Password must be at least 8 characters long.', 'error');
    return;
  }
  
  if (!terms) {
    showAlert('You must agree to the Terms of Service and Privacy Policy.', 'error');
    return;
  }
  
  // 模拟API调用
  showAlert('Creating your account...', 'info');
  
  setTimeout(() => {
    showAlert('Account created successfully! Please check your email to verify your account.', 'success');
    
    // 在实际应用中，这里会是重定向或显示验证消息
    // 可以重定向到验证页面或显示验证说明
  }, 1500);
}

// 辅助函数：验证邮箱格式
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// 辅助函数：显示提示消息
function showAlert(message, type = 'info') {
  // 移除现有的提示
  const existingAlert = document.querySelector('.alert-message');
  if (existingAlert) {
    existingAlert.remove();
  }
  
  // 创建新的提示
  const alert = document.createElement('div');
  alert.className = `alert-message alert-${type}`;
  alert.textContent = message;
  
  // 样式
  alert.style.position = 'fixed';
  alert.style.top = '20px';
  alert.style.right = '20px';
  alert.style.padding = '15px 20px';
  alert.style.borderRadius = '8px';
  alert.style.zIndex = '1000';
  alert.style.fontWeight = '500';
  alert.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
  
  // 根据类型设置颜色
  const colors = {
    success: '#4caf50',
    error: '#f44336',
    info: '#2196f3',
    warning: '#ff9800'
  };
  
  alert.style.backgroundColor = colors[type] || colors.info;
  alert.style.color = 'white';
  
  document.body.appendChild(alert);
  
  // 3秒后自动移除
  setTimeout(() => {
    if (alert.parentNode) {
      alert.style.opacity = '0';
      alert.style.transition = 'opacity 0.3s ease';
      setTimeout(() => {
        if (alert.parentNode) {
          alert.remove();
        }
      }, 300);
    }
  }, 3000);
}