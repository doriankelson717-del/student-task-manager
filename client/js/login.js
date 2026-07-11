const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.querySelector('input[type="email"]');
  const password = document.querySelector('input[type="password"]');

  if (email.value === "" || password.value === "") {
    alert("Please fill in all fields.");
    return;
  } else if (password.value.length < 8) {
    alert("Password must be at least 8 characters long.");
  } else {
    alert("Login successful!");
    window.location.href = "../pages/dashboard.html";
  }
  
});
