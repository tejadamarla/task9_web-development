const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Reusable functions
function showError(input, message) {
    const error = input.nextElementSibling;
    input.classList.add("error");
    input.classList.remove("success");
    error.textContent = message;
    error.classList.add("visible");
}

function showSuccess(input) {
    const error = input.nextElementSibling;
    input.classList.remove("error");
    input.classList.add("success");
    error.classList.remove("visible");
}

// Validation functions
function validateName() {
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        return false;
    }
    showSuccess(nameInput);
    return true;
}

function validateEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, "Enter a valid email");
        return false;
    }
    showSuccess(emailInput);
    return true;
}

function validatePassword() {
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(passwordInput.value)) {
        showError(passwordInput, "Password must be 6+ chars, 1 uppercase & 1 number");
        return false;
    }
    showSuccess(passwordInput);
    return true;
}

function validateConfirmPassword() {
    if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === "") {
        showError(confirmPasswordInput, "Passwords do not match");
        return false;
    }
    showSuccess(confirmPasswordInput);
    return true;
}

// Real-time validation
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("keyup", validatePassword);
confirmPasswordInput.addEventListener("keyup", validateConfirmPassword);

// Form submission
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const isValid =
        validateName() &
        validateEmail() &
        validatePassword() &
        validateConfirmPassword();

    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
        document.querySelectorAll("input").forEach(input => {
            input.classList.remove("success");
        });
    }
});
