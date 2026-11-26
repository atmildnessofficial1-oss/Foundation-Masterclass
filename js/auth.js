const registerForm = document.querySelector('#register-form');
if (registerForm) {
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#register-status');
    if (!registerForm.checkValidity()) {
      status.textContent = 'Please complete all required fields.';
      status.className = 'form-status error';
      registerForm.reportValidity();
      return;
    }
    const data = new FormData(registerForm);
    if (data.get('password') !== data.get('confirmPassword')) {
      status.textContent = 'Passwords do not match.';
      status.className = 'form-status error';
      return;
    }
    const email = String(data.get('email')).trim().toLowerCase();
    let accounts = [];
    try { accounts = JSON.parse(localStorage.getItem('mildnessAccounts') || '[]'); } catch {}
    if (accounts.some((account) => account.email === email)) {
      status.textContent = 'An account already exists with this email address.';
      status.className = 'form-status error';
      return;
    }
    accounts.push({
      fullName: String(data.get('fullName')).trim(),
      email,
      phone: String(data.get('phone')).trim(),
      password: String(data.get('password')),
      course: String(data.get('course')),
      pathway: String(data.get('pathway')),
      role: 'student'
    });
    localStorage.setItem('mildnessAccounts', JSON.stringify(accounts));
    status.textContent = 'Account created successfully. Redirecting to login...';
    status.className = 'form-status success';
    setTimeout(() => { window.location.href = 'login.html'; }, 700);
  });
}

const loginForm = document.querySelector('#login-form');
const forgotPassword = document.querySelector('#forgot-password');
if (forgotPassword) {
  forgotPassword.addEventListener('click', (event) => {
    event.preventDefault();
    const status = document.querySelector('#login-status');
    status.textContent = 'Password recovery will be available after account services are connected.';
    status.className = 'form-status';
  });
}
if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#login-status');
    if (!loginForm.checkValidity()) {
      status.textContent = 'Enter your email or username and password.';
      status.className = 'form-status error';
      loginForm.reportValidity();
      return;
    }
    const data = new FormData(loginForm);
    const identity = String(data.get('identity')).trim().toLowerCase();
    const password = String(data.get('password'));
    let accounts = [];
    try { accounts = JSON.parse(localStorage.getItem('mildnessAccounts') || '[]'); } catch {}
    const account = accounts.find((item) => item.email === identity || item.fullName?.toLowerCase() === identity);
    if (account && account.password === password) {
      status.textContent = 'Login successful. Redirecting...';
      status.className = 'form-status success';
      const destinations = { student: 'student/student-dashboard.html', instructor: 'instructor/instructor-dashboard.html', admin: 'admin/admin-dashboard.html' };
      setTimeout(() => { window.location.href = destinations[account.role] || destinations.student; }, 500);
      return;
    }
    status.textContent = 'Invalid account details.';
    status.className = 'form-status error';
  });
}
