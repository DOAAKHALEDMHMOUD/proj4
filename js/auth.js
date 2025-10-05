window.onload = function () {
  let userInfo = document.querySelector("#user_info");
  let userSpan = document.querySelector("#user");
  let authButtons = document.querySelector("#auth_buttons");
  let logoutBtn = document.querySelector("#logout_btn");
  let username = localStorage.getItem("username");

  if (username) {
    if (userInfo) userInfo.style.display = "flex";  // عرض معلومات المستخدم
    if (authButtons) authButtons.style.display = "none";  // إخفاء زراري Login/Register
    if (userSpan) userSpan.innerHTML = username;
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      // مسح بيانات المستخدم
      localStorage.removeItem("username");
      localStorage.removeItem("password");
      localStorage.removeItem("email");

      // مسح السلة والمفضلة
      localStorage.removeItem("cart");
      localStorage.removeItem("favorites");

      // رجوع للصفحة الرئيسية
      window.location = "index.html";
    });
  }
};

// تسجيل مستخدم جديد
let registerForm = document.querySelector("#register_form");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let username = document.querySelector("#reg_username").value.trim();
    let password = document.querySelector("#reg_password").value.trim();
    let email = document.querySelector("#email").value.trim();

    if (username && password && email) {
      localStorage.setItem("username", username);
      localStorage.setItem("password", password);
      localStorage.setItem("email", email);

      alert("Registered successfully! Now login.");
      window.location = "login.html";
    } else {
      alert("Please fill all fields.");
    }
  });
}

// تسجيل الدخول
let loginForm = document.querySelector("#login_form");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let email = document.querySelector("#email").value.trim();
    let password = document.querySelector("#password").value.trim();

    let savedemail = localStorage.getItem("email");
    let savedPassword = localStorage.getItem("password");

    if (email === savedemail && password === savedPassword) {
      alert("Login successful!");
      window.location = "index.html";
    } else {
      alert("Invalid email or password!");
    }
  });
}