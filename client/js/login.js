const form = document.querySelector("form");
const errorMessage = document.querySelector(".error-message")

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.querySelector('input[type="email"]');
  const password = document.querySelector('input[type="password"]');

  if (email.value === "" || password.value === "") {
    errorMessage.textContent = "Please fill in all fields.";

    setTimeout(() => {
      errorMessage.textContent = "";
    },3000);
    
  } else if (password.value.length < 8) {
    errorMessage.textContent = "Password must be at least 8 characters long.";

    setTimeout(() => {
      errorMessage.textContent = "";
    },3000);
  } else {
    window.location.href = "../pages/dashboard.html";
  }
  
});
