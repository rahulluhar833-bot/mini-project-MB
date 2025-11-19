 const form = document.getElementById("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  validate();
});

function validate() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  // Clear errors
  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  // Name
  if (name.value.trim() === "") {
    name.nextElementSibling.textContent = "Name is required";
  }

  // Email
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email.value)) {
    email.nextElementSibling.textContent = "Enter a valid email";
  }

  // Password
  if (password.value.length < 6) {
    password.nextElementSibling.textContent = "Minimum 6 characters";
  }
}