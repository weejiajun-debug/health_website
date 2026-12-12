
"use strict";

// ========================================
// HEALTH FOR ALL — HEALTH HABIT TRACKER
// ========================================

const form = document.getElementById("health-form");
const formMessage = document.getElementById("form-message");

const scoreElement = document.getElementById("score");
const scoreCircle = document.getElementById("score-circle");
const resultMessage = document.getElementById("result-message");

const avgSleepElement = document.getElementById("avg-sleep");
const avgMealsElement = document.getElementById("avg-meals");
const avgWaterElement = document.getElementById("avg-water");

const suggestionsElement = document.getElementById("suggestions");

const DEFAULT_RESULT_MESSAGE =
  "Your journey starts with one small step!";

const DEFAULT_SUGGESTION =
  "Complete the tracker to receive suggestions based on your entries.";


// ========================================
// HELPER FUNCTIONS
// ========================================

function calculateAverage(values) {
  return values.reduce((total, value) => total + value, 0) /
    values.length;
}

function readDailyValues(data, prefix) {
  return [1, 2, 3].map((day) =>
    Number(data.get(`${prefix}${day}`))
  );
}

function addSuggestion(message) {
  const item = document.createElement("li");
  item.textContent = message;
  suggestionsElement.appendChild(item);
}

function displaySuggestions(sleep, meals, water) {
  suggestionsElement.replaceChildren();

  // Sleep suggestions
  if (sleep < 8) {
    addSuggestion(
      "Your average sleep is below 8 hours. Teenagers generally need 8–10 hours of sleep. Try a consistent bedtime and a relaxing bedtime routine."
    );
  } else if (sleep > 10) {
    addSuggestion(
      "Your average sleep is above 10 hours. Sleep needs vary, so consider your age, energy levels and usual routine."
    );
  } else {
    addSuggestion(
      "Your average sleep is within the 8–10 hour range recommended for teenagers. Keep building a restful sleep routine."
    );
  }

  // Meals suggestions
  if (meals < 3) {
    addSuggestion(
      "You recorded fewer than 3 meals per day on average. Try to eat regularly and make sure you have enough food to meet your needs."
    );
  } else if (meals > 3) {
    addSuggestion(
      "You recorded more than 3 meals per day on average. Eating patterns differ; balanced meals and snacks can both be part of a healthy routine."
    );
  } else {
    addSuggestion(
      "You recorded an average of 3 meals per day. Aim for a variety of foods and eat enough to support your body's needs."
    );
  }

  // Water suggestions
  if (water < 6) {
    addSuggestion(
      "You recorded fewer than 6 cups of water per day. Try keeping water nearby and drinking regularly. Your needs may change with activity and hot weather."
    );
  } else if (water > 8) {
    addSuggestion(
      "You recorded more than 8 cups of water per day. Hydration needs vary; drink regularly and consider your thirst, activity and the weather."
    );
  } else {
    addSuggestion(
      "Your recorded water intake averages 6–8 cups per day. Keep drinking regularly and adjust to your thirst, activity and the weather."
    );
  }

  // General well-being reminder
  addSuggestion(
    "Remember to enjoy movement, take breaks and look after your mental well-being. These habits are important too, but are not included in your score."
  );
}

function resetResults() {
  scoreElement.textContent = "--%";

  scoreCircle.style.setProperty("--score-angle", "0deg");

  avgSleepElement.textContent = "-- hours";
  avgMealsElement.textContent = "-- per day";
  avgWaterElement.textContent = "-- cups/day";

  resultMessage.textContent = DEFAULT_RESULT_MESSAGE;
  formMessage.textContent = "";

  suggestionsElement.replaceChildren();
  addSuggestion(DEFAULT_SUGGESTION);
}

function showError(message) {
  formMessage.textContent = message;
}


// ========================================
// FORM SUBMISSION
// ========================================

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "";

    // Check that every required field is valid.
    if (!form.reportValidity()) {
      return;
    }

    const data = new FormData(form);

    const sleepValues = readDailyValues(data, "sleep");
    const mealValues = readDailyValues(data, "meals");
    const waterValues = readDailyValues(data, "water");

    const allValues = [
      ...sleepValues,
      ...mealValues,
      ...waterValues
    ];

    // Reject missing, invalid or negative numbers.
    if (
      allValues.some(
        (value) => !Number.isFinite(value) || value < 0
      )
    ) {
      showError("Please enter valid, non-negative numbers.");
      return;
    }

    // Calculate three-day averages.
    const averageSleep = calculateAverage(sleepValues);
    const averageMeals = calculateAverage(mealValues);
    const averageWater = calculateAverage(waterValues);

    /*
      Educational score out of 100:
      Sleep: up to 40 points, using 8 hours as a comparison point.
      Meals: up to 30 points, using 3 meals as a comparison point.
      Water: up to 30 points, using 6 cups as a comparison point.

      These simplified benchmarks are not universal health targets.
      The score is not a diagnosis or a measure of overall health.
    */

    const sleepPoints = Math.min(averageSleep / 8, 1) * 40;
    const mealPoints = Math.min(averageMeals / 3, 1) * 30;
    const waterPoints = Math.min(averageWater / 6, 1) * 30;

    const score = Math.round(
      sleepPoints + mealPoints + waterPoints
    );

    // Update the score display.
    scoreElement.textContent = `${score}%`;

    scoreCircle.style.setProperty(
      "--score-angle",
      `${score * 3.6}deg`
    );

    // Display averages.
    avgSleepElement.textContent =
      `${averageSleep.toFixed(1)} hours`;

    avgMealsElement.textContent =
      `${averageMeals.toFixed(1)} per day`;

    avgWaterElement.textContent =
      `${averageWater.toFixed(1)} cups/day`;

    // Display an encouraging result message.
    if (score >= 85) {
      resultMessage.textContent =
        "Great effort! Keep nurturing your healthy daily habits.";
    } else if (score >= 60) {
      resultMessage.textContent =
        "You are building habits! Choose a small step that works for you.";
    } else {
      resultMessage.textContent =
        "Every journey starts somewhere. Choose one small habit to focus on first.";
    }

    // Generate suggestions from the recorded averages.
    displaySuggestions(
      averageSleep,
      averageMeals,
      averageWater
    );

    // Confirm that the result is ready.
    formMessage.textContent =
      "Your wellness snapshot has been updated!";
  });

  // ========================================
  // CLEAR FORM AND RESULTS
  // ========================================

  form.addEventListener("reset", () => {
    // Wait until the browser has reset the form fields.
    window.setTimeout(resetResults, 0);
  });
}
