function redirectTo(page) {
  window.location.href = page;
}

function showMessage(message, type = "error") {
  const messageDiv = document.getElementById("form-message");
  if (!messageDiv) return;

  messageDiv.textContent = message;
  messageDiv.className = `form-message ${type}`;
}

function signIn() {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value;

  if (!email || !password) {
    showMessage("Please enter both email and password.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  if (!isValidPassword(password)) {
    showMessage(
      "Password must be 8+ characters, with 1 uppercase, 1 number, and 1 special character.",
      "error"
    );
    return;
  }

  showMessage("Signed in successfully!", "success");

  setTimeout(() => {
    redirectTo("index.html");
  }, 1000);
}

function goToSignup() {
  redirectTo("signup.html");
}

function goToForgot() {
  redirectTo("forgot-password.html");
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function isValidPassword(password) {
  const re = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  return re.test(password);
}


function register() {
  const firstName = document.getElementById("first-name").value.trim();
  const lastName = document.getElementById("last-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value.trim();

  if (!firstName || !lastName || !email || !password) {
    showMessage("All fields are required.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  if (!isValidPassword(password)) {
    showMessage("Password must be 8+ characters, with 1 uppercase, 1 number, and 1 special character.", "error");
    return;
  }

  const userData = { firstName, lastName, email, password };
  localStorage.setItem("user", JSON.stringify(userData));

  showMessage("Sign up successful! Redirecting to Welcome...", "success");

  setTimeout(() => {
    redirectTo("welcome.html");
  }, 1000);
}

function resetPassword() {
  const email = document.getElementById("forgot-email")?.value.trim();
  const newPassword = document.getElementById("new-password")?.value;
  const confirmPassword = document.getElementById("confirm-password")?.value;

  if (!email) {
    showMessage("Please enter your email.", "error");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  if (!newPassword) {
    showMessage("Please enter your new password.", "error");
    return;
  }

  if (!isValidPassword(newPassword)) {
    showMessage(
      "New password must be at least 8 characters, include 1 uppercase letter, 1 number, and 1 special character.",
      "error"
    );
    return;
  }

  if (!confirmPassword) {
    showMessage("Please confirm your new password.", "error");
    return;
  }

  if (newPassword !== confirmPassword) {
    showMessage("Passwords do not match.", "error");
    return;
  }

  showMessage("Password reset successfully!", "success");

  setTimeout(() => {
    redirectTo("signin.html");
  }, 1000);
}

function goToSignin() {
  window.location.href = "signin.html";
}


