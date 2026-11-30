const form = document.getElementById("registrationForm");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const successMessage = document.getElementById("successMessage");

const STORAGE_KEY = "savedUsername";

function loadSavedUsername() {
    const savedUsername = localStorage.getItem(STORAGE_KEY);
    if (savedUsername) {
        usernameInput.value = savedUsername;
        validateUsername();
    }
}

function setFieldError(inputElement, errorElement, message) {
    errorElement.textContent = message;

    if (message) {
        inputElement.classList.add("input-error");
        inputElement.classList.remove("input-valid");
    } else {
        inputElement.classList.remove("input-error");
        inputElement.classList.add("input-valid");
    }
}

function validateUsername() {
    const { valueMissing, tooShort } = usernameInput.validity;
    let errorMessage = "";

    if (valueMissing) {
        errorMessage = "Username is required.";
    } else if (tooShort) {
        errorMessage = `Username must be at least ${usernameInput.minLength} characters long.`;
    }

    setFieldError(usernameInput, usernameError, errorMessage);
    return errorMessage === "";
}

function validateEmail() {
    const { valueMissing, typeMismatch } = emailInput.validity;
    let errorMessage = "";

    if (valueMissing) {
        errorMessage = "Email address is required.";
    } else if (typeMismatch) {
        errorMessage = "Please enter a valid email address (e.g., name@example.com).";
    }

    setFieldError(emailInput, emailError, errorMessage);
    return errorMessage === "";
}

function validatePassword() {
    const value = passwordInput.value;
    const { valueMissing, tooShort } = passwordInput.validity;

    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);

    let errorMessage = "";

    if (valueMissing || value.length === 0) {
        errorMessage = "Password is required.";
    } else if (tooShort || value.length < 8) {
        errorMessage = "Password must be at least 8 characters long.";
    } else if (!hasUpperCase || !hasLowerCase || !hasNumber) {
        errorMessage =
            "Password must include an uppercase letter, a lowercase letter, and a number.";
    }

    passwordInput.setCustomValidity(errorMessage);
    setFieldError(passwordInput, passwordError, errorMessage);

    if (confirmPasswordInput.value.length > 0) {
        validateConfirmPassword();
    }

    return errorMessage === "";
}

function validateConfirmPassword() {
    const confirmValue = confirmPasswordInput.value;
    const passwordValue = passwordInput.value;
    let errorMessage = "";

    if (confirmValue.length === 0) {
        errorMessage = "Please confirm your password.";
    } else if (confirmValue !== passwordValue) {
        errorMessage = "Passwords do not match.";
    }

    confirmPasswordInput.setCustomValidity(errorMessage);
    setFieldError(confirmPasswordInput, confirmPasswordError, errorMessage);
    return errorMessage === "";
}

usernameInput.addEventListener("input", validateUsername);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

form.addEventListener("submit", (event) => {
    event.preventDefault();
    successMessage.textContent = "";

    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    const allFields = [
        { input: usernameInput, valid: isUsernameValid },
        { input: emailInput, valid: isEmailValid },
        { input: passwordInput, valid: isPasswordValid },
        { input: confirmPasswordInput, valid: isConfirmPasswordValid },
    ];

    const firstInvalid = allFields.find((field) => !field.valid);
    if (firstInvalid) {
        firstInvalid.input.focus();
        return;
    }

    const cleanUsername = usernameInput.value.trim();
    localStorage.setItem(STORAGE_KEY, cleanUsername);

    successMessage.textContent = `Registration successful! Welcome, ${cleanUsername}.`;
    form.reset();

    [usernameInput, emailInput, passwordInput, confirmPasswordInput].forEach((input) => {
        input.classList.remove("input-valid", "input-error");
    });

    loadSavedUsername();
});

loadSavedUsername();