document.addEventListener('DOMContentLoaded', () => {
  const togglePasswordBtn = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');
  const eyeIcon = document.getElementById('eyeIcon');
  const loginForm = document.getElementById('loginForm');
  const googleBtn = document.getElementById('googleSignIn');

  // Password visibility toggle
  if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      eyeIcon.classList.toggle('fa-eye', !isPassword);
      eyeIcon.classList.toggle('fa-eye-slash', isPassword);
    });
  }

  // Handle Form Submission -> Navigate to Dashboard (document.html)
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'document.html';
  });

  if (googleBtn) {
    googleBtn.addEventListener('click', () => {
      window.location.href = 'document.html';
    });
  }
});