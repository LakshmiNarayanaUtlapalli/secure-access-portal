// LoginForm.js — Client-side login form with validation and AJAX submission

(function () {
  'use strict';

  const API_BASE = window.APP_CONFIG?.apiUrl || 'http://localhost:8080/api/v1';

  // DOM Elements
  const loginForm    = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const errorDiv     = document.getElementById('loginError');
  const submitBtn    = document.getElementById('submitBtn');
  const spinner      = document.getElementById('loadingSpinner');

  // ===== CLIENT-SIDE VALIDATION =====
  function validateForm() {
    let isValid = true;
    clearErrors();

    if (!usernameInput.value.trim()) {
      showFieldError(usernameInput, 'Username is required');
      isValid = false;
    } else if (usernameInput.value.length < 3) {
      showFieldError(usernameInput, 'Username must be at least 3 characters');
      isValid = false;
    }

    if (!passwordInput.value) {
      showFieldError(passwordInput, 'Password is required');
      isValid = false;
    } else if (passwordInput.value.length < 8) {
      showFieldError(passwordInput, 'Password must be at least 8 characters');
      isValid = false;
    }

    return isValid;
  }

  function showFieldError(input, message) {
    input.classList.add('is-invalid');
    const feedback = input.nextElementSibling;
    if (feedback && feedback.classList.contains('invalid-feedback')) {
      feedback.textContent = message;
    }
  }

  function clearErrors() {
    document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    if (errorDiv) errorDiv.style.display = 'none';
  }

  // ===== AJAX LOGIN SUBMISSION =====
  function setLoading(loading) {
    submitBtn.disabled = loading;
    spinner.style.display = loading ? 'inline-block' : 'none';
    submitBtn.textContent = loading ? 'Signing in...' : 'Sign In';
  }

  function showError(message) {
    if (errorDiv) {
      errorDiv.textContent = message;
      errorDiv.style.display = 'block';
    }
  }

  async function handleLogin(event) {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: usernameInput.value.trim(),
          password: passwordInput.value,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Invalid credentials');
      }

      const data = await response.json();

      // Store token securely
      sessionStorage.setItem('auth_token', data.token);

      // Check if MFA required
      if (data.mfaRequired) {
        window.location.href = '/mfa-verify.html';
      } else {
        window.location.href = '/dashboard.html';
      }

    } catch (error) {
      showError(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  // ===== DOM MANIPULATION — Real-time validation =====
  usernameInput?.addEventListener('input', function () {
    this.classList.remove('is-invalid');
  });

  passwordInput?.addEventListener('input', function () {
    this.classList.remove('is-invalid');
    // Password strength indicator
    updatePasswordStrength(this.value);
  });

  function updatePasswordStrength(password) {
    const strengthBar = document.getElementById('passwordStrength');
    if (!strengthBar) return;

    const strength = calculateStrength(password);
    const colors = ['#ef4444', '#f59e0b', '#22c55e'];
    const labels = ['Weak', 'Medium', 'Strong'];

    strengthBar.style.width = `${(strength + 1) * 33}%`;
    strengthBar.style.backgroundColor = colors[strength];
    strengthBar.setAttribute('aria-label', labels[strength]);
  }

  function calculateStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return Math.min(score, 2);
  }

  // Event listener
  loginForm?.addEventListener('submit', handleLogin);

})();
