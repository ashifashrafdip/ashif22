const form = document.querySelector("#signin-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");
const showPassword = document.querySelector("#show-password");
const accountLabel = document.querySelector("#account-label");
const avatar = document.querySelector(".avatar");
const stepCopy = document.querySelector("#step-copy");
const toast = document.querySelector("#toast");

const emailStep = document.querySelector('[data-step="email"]');
const passwordStep = document.querySelector('[data-step="password"]');

const messages = {
  emailRequired: "Enter an email or phone number",
  emailInvalid: "Enter a valid email address",
  passwordRequired: "Enter your password",
  passwordShort: "Use 6 characters or more for your password",
};

function updateFilledState(input) {
  input.closest(".field").classList.toggle("is-filled", input.value.trim() !== "");
}

function setFieldError(input, message = "") {
  const field = input.closest(".field");
  const error = field.querySelector(".field-error");

  field.classList.toggle("is-invalid", Boolean(message));
  error.textContent = message;
}

function looksLikeEmailOrPhone(value) {
  const normalized = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[+]?[\d\s().-]{7,}$/;

  return emailPattern.test(normalized) || phonePattern.test(normalized);
}

function validateEmailStep() {
  const value = emailInput.value.trim();

  if (!value) {
    setFieldError(emailInput, messages.emailRequired);
    return false;
  }

  if (!looksLikeEmailOrPhone(value)) {
    setFieldError(emailInput, messages.emailInvalid);
    return false;
  }

  setFieldError(emailInput);
  return true;
}

function validatePasswordStep() {
  const value = passwordInput.value;

  if (!value) {
    setFieldError(passwordInput, messages.passwordRequired);
    return false;
  }

  if (value.length < 6) {
    setFieldError(passwordInput, messages.passwordShort);
    return false;
  }

  setFieldError(passwordInput);
  return true;
}

function setActiveStep(step) {
  const showingPassword = step === "password";

  emailStep.classList.toggle("is-active", !showingPassword);
  emailStep.setAttribute("aria-hidden", String(showingPassword));
  passwordStep.classList.toggle("is-active", showingPassword);
  passwordStep.setAttribute("aria-hidden", String(!showingPassword));
  stepCopy.textContent = showingPassword ? "Welcome" : "to continue to Gmail";

  requestAnimationFrame(() => {
    (showingPassword ? passwordInput : emailInput).focus();
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3600);
}

function continueToPassword() {
  if (!validateEmailStep()) {
    emailInput.focus();
    return;
  }

  const account = emailInput.value.trim();
  accountLabel.textContent = account;
  avatar.textContent = account.charAt(0);
  setActiveStep("password");
}

[emailInput, passwordInput].forEach((input) => {
  updateFilledState(input);

  input.addEventListener("input", () => {
    updateFilledState(input);
    setFieldError(input);
  });
});

nextButton.addEventListener("click", continueToPassword);

emailInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    continueToPassword();
  }
});

backButton.addEventListener("click", () => {
  setActiveStep("email");
});

showPassword.addEventListener("change", () => {
  passwordInput.type = showPassword.checked ? "text" : "password";
  passwordInput.focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validatePasswordStep()) {
    passwordInput.focus();
    return;
  }

  passwordInput.value = "";
  updateFilledState(passwordInput);
  showPassword.checked = false;
  passwordInput.type = "password";
  showToast("Demo only: no sign-in request was sent.");
});
