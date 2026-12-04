(function () {
  const KEY = "rrbVisioniqOptionalMeasurement";

  function readChoice() {
    const value = localStorage.getItem(KEY);
    return value === "accepted" || value === "declined" ? value : "not-set";
  }

  function applyChoice() {
    const choice = readChoice();
    const enabled = choice === "accepted";
    window.rrbVisioniqOptionalMeasurement = enabled;
    document.documentElement.dataset.optionalMeasurement = enabled ? "accepted" : "declined";

    const status = document.querySelector("[data-consent-status]");
    if (status) {
      const messages = {
        accepted: "Optional measurement is currently enabled.",
        declined: "Optional measurement is currently declined.",
        "not-set": "No choice saved yet. Please select a preference.",
      };
      status.textContent = messages[choice];
      status.dataset.state = choice;
    }

    document.querySelectorAll("[data-consent-choice]").forEach((button) => {
      const active = button.dataset.consentChoice === choice;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("is-selected", active);
    });

    return choice;
  }

  function saveChoice(choice) {
    localStorage.setItem(KEY, choice);
    applyChoice();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const acceptBtn = document.querySelector("[data-consent-accept]");
    const declineBtn = document.querySelector("[data-consent-decline]");
    const saveBtn = document.querySelector("[data-consent-save]");
    const status = document.querySelector("[data-consent-status]");
    const choices = document.querySelectorAll("[data-consent-choice]");

    let selectedChoice = readChoice();
    if (selectedChoice === "not-set") {
      selectedChoice = "declined";
    }

    choices.forEach((button) => {
      button.addEventListener("click", () => {
        selectedChoice = button.dataset.consentChoice;
        button.setAttribute("aria-pressed", "true");
        choices.forEach((other) => {
          if (other !== button) {
            other.setAttribute("aria-pressed", "false");
          }
        });

        if (status) {
          status.textContent = selectedChoice === "accepted"
            ? "Optional measurement selected: Accept optional measurement."
            : "Optional measurement selected: Decline optional measurement.";
          status.dataset.state = selectedChoice;
        }
      });
    });

    if (acceptBtn) {
      acceptBtn.addEventListener("click", () => {
        selectedChoice = "accepted";
        applyChoice();
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener("click", () => {
        selectedChoice = "declined";
        applyChoice();
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const finalChoice = selectedChoice === "accepted" ? "accepted" : "declined";
        saveChoice(finalChoice);
        const message = finalChoice === "accepted"
          ? "Preferences saved. Optional measurement is enabled for this browser."
          : "Preferences saved. Optional measurement remains disabled."
        if (status) {
          status.textContent = message;
          status.dataset.state = finalChoice;
        }
      });
    }

    applyChoice();
    if (!localStorage.getItem(KEY)) {
      if (status) {
        status.textContent = "Please choose whether to accept optional measurement before continuing.";
        status.dataset.state = "not-set";
      }
    }
  });

  window.rrbVisioniqOptionalMeasurement = readChoice() === "accepted";
  window.setOptionalMeasurementPreference = saveChoice;
  window.getOptionalMeasurementPreference = readChoice;
})();
