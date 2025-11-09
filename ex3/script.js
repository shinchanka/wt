// Experiment 3 - Form Validation using JavaScript

function validateForm() {
  // Get input values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let message = document.getElementById("message").value.trim();
  let errorMsg = document.getElementById("errorMsg");

  // Clear previous error message
  errorMsg.textContent = "";

  // Regex patterns
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  let phonePattern = /^[0-9]{10}$/;

  // Validation logic
  if (name === "") {
    errorMsg.textContent = "⚠️ Name is required!";
    return false;
  }
  else if (!emailPattern.test(email)) {
    errorMsg.textContent = "⚠️ Please enter a valid email (e.g. user@example.com)";
    return false;
  }
  else if (!phonePattern.test(phone)) {
    errorMsg.textContent = "⚠️ Phone number must be 10 digits!";
    return false;
  }
  else if (message === "") {
    errorMsg.textContent = "⚠️ Message cannot be empty!";
    return false;
  }

  // Success message
  alert("✅ Form submitted successfully!");
  return true;
}
