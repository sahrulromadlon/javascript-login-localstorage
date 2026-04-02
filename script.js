document.addEventListener("DOMContentLoaded", function () {
  // ELEMENT
  const usernameInput = document.getElementById("usernameInput");
  const passwordInput = document.getElementById("passwordInput");
  const loginButton = document.getElementById("loginButton");
  const logoutButton = document.getElementById("logoutButton");
  const admin = document.getElementById("admin");
  const basic = document.getElementById("basic");

  // DEFAULT STATE
  admin.style.display = "none";
  basic.style.display = "none";
  logoutButton.style.display = "none";

  // HELPER FUNCTION
  function show(element) {
    element.style.display = "block";
  }

  function hide(element) {
    element.style.display = "none";
  }

  function hideLoginForm() {
    hide(usernameInput);
    hide(passwordInput);
    hide(loginButton);
  }

  // LOGIN FUNCTION
  window.onLogin = function () {
    const username = usernameInput.value;
    const password = passwordInput.value;

    // VALIDASI
    if (!username || !password) {
      alert("Username dan password wajib diisi!");
      return;
    }

    localStorage.setItem("username", username);

    hideLoginForm();
    show(logoutButton);

    if (username === "admin" && password === "admin123") {
      localStorage.setItem("role", "admin");
      show(admin);
      hide(basic);
    } else {
      localStorage.setItem("role", "basic");
      show(basic);
      hide(admin);
    }
  };

  // CEK SESSION (AUTO LOGIN)
  if (localStorage.getItem("username")) {
    hideLoginForm();
    show(logoutButton);

    if (localStorage.getItem("role") === "admin") {
      show(admin);
      hide(basic);
    } else {
      show(basic);
      hide(admin);
    }
  }

  // LOGOUT
  window.onLogout = function () {
    localStorage.clear();
    location.reload();
  };
});
