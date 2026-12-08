
const form = document.getElementById("registration-form");
const contributionError = document.getElementById("contribution-error");
const formStatus = document.getElementById("form-status");
const contributionOptions = form.querySelectorAll(
  'input[name="contribution"]'
);

function validateContributions() {
  const selected = [...contributionOptions].some(
    (option) => option.checked
  );

  contributionError.textContent = selected
    ? ""
    : "Please select at least one way to contribute.";

  return selected;
}

contributionOptions.forEach((option) => {
  option.addEventListener("change", () => {
    validateContributions();
    formStatus.textContent = "";
  });
});

form.addEventListener("input", () => {
  formStatus.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  // Built-in HTML validation checks required fields and email format.
  if (!form.reportValidity()) {
    return;
  }

  if (!validateContributions()) {
    contributionError.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
    return;
  }

  // Demo only: no personal information is transmitted or stored.
  formStatus.textContent =
    "Thank you for your interest! Your demo registration is complete. No information has been sent or saved.";

  form.reset();
  contributionError.textContent = "";
});

form.addEventListener("reset", () => {
  contributionError.textContent = "";
  formStatus.textContent = "";
});
