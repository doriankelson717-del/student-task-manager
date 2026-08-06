const form = document.querySelector("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");

const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");

const submitBtn = document.getElementById("submitBtn");
const toggleMode = document.getElementById("toggleMode");
const toggleText = document.getElementById("toggleText");
const errorMessage = document.querySelector(".error-message");

let isLogin = true;

toggleMode.addEventListener("click", function (event) {
  event.preventDefault();

  isLogin = !isLogin;

  if (isLogin) {
    // Login Mode
    formTitle.textContent = "Welcome Back";
    formSubtitle.textContent = "Sign in to manage your study tasks";

    username.style.display = "none";

    submitBtn.textContent = "Login";

    toggleText.firstChild.textContent = "Don't have an account?";
    toggleMode.textContent = "Register";
  } else {
    // Register Mode
    formTitle.textContent = "Create Account";
    formSubtitle.textContent = "Register to manage your study tasks";

    username.style.display = "block";

    submitBtn.textContent = "Register";

    toggleText.firstChild.textContent = "Already have an account?";
    toggleMode.textContent = "Login";
  }
});

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (
    email.value === "" ||
    password.value === "" ||
    (!isLogin && username.value.trim() === "")
  ) {
    errorMessage.textContent = "Please fill in all fields.";

    setTimeout(() => {
      errorMessage.textContent = "";
    }, 3000);
  } else if (password.value.length < 8) {
    errorMessage.textContent = "Password must be at least 8 characters long.";

    setTimeout(() => {
      errorMessage.textContent = "";
    }, 3000);
  } else {
    try {
      const endpoint = isLogin
        ? "http://localhost:39000/auth/login"
        : "http://localhost:39000/auth/register";

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          isLogin
            ? {
                email: email.value,
                password: password.value,
              }
            : {
                username: username.value,
                email: email.value,
                password: password.value,
              },
        ),
      });

      const data = await response.json();

      if (!response.ok) {
        errorMessage.textContent = data.message;

        setTimeout(() => {
          errorMessage.textContent = "";
        }, 3000);

        return;
      }

      if (isLogin) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        window.location.href = "../pages/dashboard.html";
      } else {
        alert("Registration successful! Please log in.");

        isLogin = true;

        formTitle.textContent = "Welcome Back";
        formSubtitle.textContent = "Sign in to manage your study tasks";

        username.style.display = "none";

        submitBtn.textContent = "Login";

        toggleText.firstChild.textContent = "Don't have an account? ";
        toggleMode.textContent = "Register";

        form.reset();
      }
    } catch (error) {
      errorMessage.textContent = "Unable to connect to the server";

      setTimeout(() => {
        errorMessage.textContent = "";
      }, 3000);

      console.log(error);
    }
  }
});
