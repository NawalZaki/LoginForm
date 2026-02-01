document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  
  // Form submission handler
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Reset error messages
    emailError.style.display = 'none';
    passwordError.style.display = 'none';
    
    // Get form values
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    // Validation
    let isValid = true;
    
    if (!email) {
      emailError.textContent = 'Email is required';
      emailError.style.display = 'block';
      isValid = false;
    } else if (!validateEmail(email)) {
      emailError.textContent = 'Please enter a valid email';
      emailError.style.display = 'block';
      isValid = false;
    }
    
    if (!password) {
      passwordError.textContent = 'Password is required';
      passwordError.style.display = 'block';
      isValid = false;
    } else if (password.length < 6) {
      passwordError.textContent = 'Password must be at least 6 characters';
      passwordError.style.display = 'block';
      isValid = false;
    }
    
    // If form is valid, submit
    if (isValid) {
      console.log('Form submitted:', { email, password });
      alert('Login successful!');
      // Here you would typically send the data to a server
    }
  });
  
  // Email validation function
  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  // Clear error messages on input change
  emailInput.addEventListener('focus', function() {
    emailError.style.display = 'none';
  });
  
  passwordInput.addEventListener('focus', function() {
    passwordError.style.display = 'none';
  });
});
