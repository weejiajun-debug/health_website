"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registration-form");
  const contributionError = document.getElementById("contribution-error");
  const formStatus = document.getElementById("form-status");

  // Stop safely if the required HTML elements are missing.
  if (!form || !contributionError || !formStatus) {
    return;
  }

  form.querySelector('button[type="submit"]').disabled = false;

  const contributionOptions = form.querySelectorAll(
    'input[name="contribution"]'
  );

  function getSelectedContributions() {
    return [...contributionOptions].filter(
      (option) => option.checked
    );
  }

  function validateContributions() {
    const selected = getSelectedContributions().length > 0;

    contributionError.textContent = selected
      ? ""
      : "Please select at least one way to contribute.";

    return selected;
  }

  function clearStatus() {
    formStatus.textContent = "";
  }

  // Update validation when a contribution option changes.
  contributionOptions.forEach((option) => {
    option.addEventListener("change", () => {
      validateContributions();
      clearStatus();
    });
  });

  // Clear old confirmation messages when the user edits the form.
  form.addEventListener("input", clearStatus);
  form.addEventListener("change", clearStatus);

  // Validate and process the form.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearStatus();

    // Check required fields and email format.
    if (!form.reportValidity()) {
      return;
    }

    // Require at least one contribution option.
    if (!validateContributions()) {
      contributionError.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      return;
    }

    // Demo only: this form does not send or save information.
    form.reset();
    formStatus.textContent =
      "Thank you for your interest! Your demo registration is complete. No information has been sent or saved.";
  });

  // Clear validation and confirmation messages when the form resets.
  form.addEventListener("reset", () => {
    contributionError.textContent = "";
    formStatus.textContent = "";
  });
});