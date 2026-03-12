const form = document.getElementById('registerForm');
const msg = document.getElementById('formMsg');
const passwordInput = document.getElementById('password');
const strengthMsg = document.getElementById('strengthMsg');


passwordInput.addEventListener('input', function() {
  const val = passwordInput.value;

  if (val.length < 6) {
    strengthMsg.textContent = "Weak";
    strengthMsg.style.color = "red";
  } else if (isStrongPassword(val)) {
    strengthMsg.textContent = "Strong";
    strengthMsg.style.color = "green";
  } else {
    strengthMsg.textContent = "Medium";
    strengthMsg.style.color = "orange";
  }
});


form.addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (username.length < 3) {
    msg.textContent = "Username must be at least 3 characters.";
    msg.style.color = "red";
    return;
  }

  if (!validateEmail(email)) {
    msg.textContent = "Invalid email address.";
    msg.style.color = "red";
    return;
  }

  if (!isStrongPassword(password)) {
    msg.textContent = "Password must be at least 8 characters, with uppercase, lowercase, and a number.";
    msg.style.color = "red";
    return;
  }

  if (password !== confirmPassword) {
    msg.textContent = "Passwords do not match.";
    msg.style.color = "red";
    return;
  }

  window.location.href = "thankyou.html";
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isStrongPassword(pwd) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(pwd);
}
