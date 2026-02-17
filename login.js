// ===== PASSWORD SHOW / HIDE =====
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("togglePass");

  if (toggle) {
    toggle.addEventListener("click", function () {
      const pass = document.getElementById("password");

      if (!pass) return;

      if (pass.type === "password") {
        pass.type = "text";
        this.classList.remove("fa-eye");
        this.classList.add("fa-eye-slash");
      } else {
        pass.type = "password";
        this.classList.remove("fa-eye-slash");
        this.classList.add("fa-eye");
      }
    });
  }
});

// ===== LOGIN VALIDATION =====
function login() {
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const error = document.getElementById("error");

  if (!email || !password || !error) return;

  error.innerText = "";

  const emailVal = email.value.trim();
  const passVal = password.value.trim();

  if (emailVal === "" || passVal === "") {
    error.innerText = "Please fill all fields";
    return;
  }

  // ===== DEMO LOGIN =====
  if (emailVal === "admin@gmail.com" && passVal === "123456") {

    // 🔐 SAVE LOGIN STATUS
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", emailVal);

    alert("Login Successful");
    window.location.href = "dashboard.html";

  } else {
    error.innerText = "Invalid email or password";
  }
}

// ===== GOOGLE LOGIN DEMO =====
function googleLogin() {

  // 🔐 SAVE LOGIN STATUS
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("userEmail", "googleuser@gmail.com");

  alert("Google login demo");
  window.location.href = "dashboard.html";
}
