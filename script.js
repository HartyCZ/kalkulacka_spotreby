const passengersInput = document.querySelector("#passengers");
const minusButton = document.querySelector("#passengers-minus");
const plusButton = document.querySelector("#passengers-plus");

function updatePassengerButtons() {
  const value = Number(passengersInput.value) || 1;
  minusButton.disabled = value <= Number(passengersInput.min);
  plusButton.disabled = value >= Number(passengersInput.max);
  [minusButton, plusButton].forEach((button) => {
    if (button.disabled) {
      button.classList.remove("is-hovered", "is-pressed");
      button.style.setProperty("background", "#94a3b8", "important");
      button.style.setProperty("background-image", "none", "important");
      button.style.setProperty("opacity", "0.45", "important");
      button.style.setProperty("box-shadow", "none", "important");
      button.style.setProperty("transform", "none", "important");
    } else {
      button.style.removeProperty("background");
      button.style.removeProperty("background-image");
      button.style.removeProperty("opacity");
      button.style.removeProperty("box-shadow");
      button.style.removeProperty("transform");
    }
  });
}

minusButton.addEventListener("click", (event) => {
  event.stopPropagation();
  passengersInput.value = Math.max(Number(passengersInput.min), (Number(passengersInput.value) || 1) - 1);
  updatePassengerButtons();
});

plusButton.addEventListener("click", (event) => {
  event.stopPropagation();
  passengersInput.value = Math.min(Number(passengersInput.max), (Number(passengersInput.value) || 1) + 1);
  updatePassengerButtons();
});

[minusButton, plusButton].forEach((button) => {
  button.addEventListener("pointerenter", () => {
    if (!button.disabled) button.classList.add("is-hovered");
  });

  button.addEventListener("pointerleave", () => {
    button.classList.remove("is-hovered");
    button.classList.remove("is-pressed");
  });

  button.addEventListener("pointerdown", () => {
    if (button.disabled) return;
    [minusButton, plusButton].forEach((counterButton) => {
      counterButton.classList.remove("is-pressed");
    });
    button.classList.add("is-pressed");
  });

  button.addEventListener("pointerup", () => {
    button.classList.remove("is-pressed");
  });

  button.addEventListener("pointercancel", () => {
    button.classList.remove("is-pressed");
  });
});

passengersInput.addEventListener("input", updatePassengerButtons);
updatePassengerButtons();

document.querySelectorAll(".passenger-counter, .number-counter").forEach((counter) => {
  counter.addEventListener("click", (event) => {
    if (!event.target.closest("button, input")) {
      event.preventDefault();
    }
  });
});

document.querySelectorAll(".number-counter").forEach((counter) => {
  const input = counter.querySelector("input");
  const counterButtons = counter.querySelectorAll("[data-change]");
  const minusButton = Array.from(counterButtons).find(
    (button) => Number(button.dataset.change) < 0
  );
  const plusButton = Array.from(counterButtons).find(
    (button) => Number(button.dataset.change) > 0
  );

  function updateNumberCounterButtons() {
    const minimum = input.min === "" ? null : Number(input.min);
    const maximum = input.max === "" ? null : Number(input.max);
    const enteredValue = input.value.trim() === "" ? NaN : Number(input.value);
    const placeholderValue = Number(input.placeholder);
    const currentValue = Number.isNaN(enteredValue)
      ? (Number.isNaN(placeholderValue) ? minimum : placeholderValue)
      : enteredValue;

    minusButton.disabled = minimum !== null && currentValue <= minimum;
    plusButton.disabled = maximum !== null && currentValue >= maximum;
    [minusButton, plusButton].forEach((button) => {
      if (button.disabled) {
        button.classList.remove("is-hovered", "is-pressed");
        button.style.setProperty("background", "#94a3b8", "important");
        button.style.setProperty("background-image", "none", "important");
        button.style.setProperty("opacity", "0.45", "important");
        button.style.setProperty("box-shadow", "none", "important");
        button.style.setProperty("transform", "none", "important");
      } else {
        button.style.removeProperty("background");
        button.style.removeProperty("background-image");
        button.style.removeProperty("opacity");
        button.style.removeProperty("box-shadow");
        button.style.removeProperty("transform");
      }
    });
  }

  counter.querySelectorAll("[data-counter]").forEach((button) => {
    button.addEventListener("pointerenter", () => {
      if (!button.disabled) button.classList.add("is-hovered");
    });

    button.addEventListener("pointerleave", () => {
      button.classList.remove("is-hovered");
      button.classList.remove("is-pressed");
    });

    button.addEventListener("pointerdown", (event) => {
      if (button.disabled) return;
      counter.querySelectorAll("[data-counter]").forEach((counterButton) => {
        counterButton.classList.remove("is-pressed");
      });
      button.classList.add("is-pressed");
      event.stopPropagation();
    });

    button.addEventListener("pointerleave", () => {
      button.classList.remove("is-pressed");
    });

    button.addEventListener("pointerup", () => {
      button.classList.remove("is-pressed");
    });

    button.addEventListener("pointercancel", () => {
      button.classList.remove("is-pressed");
    });

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const step = Number(button.dataset.change);
      const minimum = input.min === "" ? null : Number(input.min);
      const maximum = input.max === "" ? null : Number(input.max);
      const enteredValue = input.value.trim() === "" ? NaN : Number(input.value);
      const placeholderValue = Number(input.placeholder);
      const baseValue = Number.isNaN(enteredValue)
        ? (Number.isNaN(placeholderValue) ? (minimum ?? 0) : placeholderValue)
        : enteredValue;
      let nextValue = baseValue + step;

      if (minimum !== null) nextValue = Math.max(minimum, nextValue);
      if (maximum !== null) nextValue = Math.min(maximum, nextValue);

      input.value = nextValue.toFixed(1).replace(/\.0$/, "");
      updateNumberCounterButtons();
    });
  });

  input.addEventListener("input", updateNumberCounterButtons);
  updateNumberCounterButtons();
});

const tripForm = document.querySelector("#trip");
const resultSection = document.querySelector("#result");
const resultDistance = document.querySelector("#result-distance");
const resultLiters = document.querySelector("#result-liters");
const resultEnergyLabel = document.querySelector("#result-energy-label");
const resultEnergyUnit = document.querySelector("#result-energy-unit");
const resultTotal = document.querySelector("#result-total");
const resultPerson = document.querySelector("#result-person");
const resultPersonRow = document.querySelector("#result-person-row");
const routeNameInput = document.querySelector("#route-name");
const roundTripInput = document.querySelector("#round-trip");
const consumptionInput = document.querySelector("#consumption");
const saveCarProfileButton = document.querySelector("#save-car-profile");
const loadCarProfileButton = document.querySelector("#load-car-profile");
const carProfileStatus = document.querySelector("#car-profile-status");
const saveRouteButton = document.querySelector("#save-route");
const copyResultButton = document.querySelector("#copy-result");
const saveStatus = document.querySelector("#save-status");
const copyStatus = document.querySelector("#copy-status");
const savedRoutesSection = document.querySelector("#saved-routes");
const savedRouteList = document.querySelector("#saved-route-list");
const deleteAllRoutesButton = document.querySelector("#delete-all-routes");
const savedRoutesStatus = document.querySelector("#saved-routes-status");
const olderRoutesMenu = document.querySelector("#older-routes");
const olderRoutesSummary = document.querySelector("#older-routes-summary");
const olderRouteList = document.querySelector("#older-route-list");
const confirmationOverlay = document.querySelector("#confirmation-overlay");
const confirmationTitle = document.querySelector("#confirmation-title");
const confirmationMessage = document.querySelector("#confirmation-message");
const cancelConfirmationButton = document.querySelector("#cancel-confirmation");
const acceptConfirmationButton = document.querySelector("#accept-confirmation");
const themeToggleButton = document.querySelector("#theme-toggle");
const themeStatus = document.querySelector("#theme-status");
const fuelTypeButtons = document.querySelectorAll(".fuel-type-option");
const consumptionLabel = document.querySelector("#consumption-label");
const fuelPriceLabel = document.querySelector("#fuel-price-label");
const fuelPriceInput = document.querySelector("#fuel-price");
const resetFormButton = document.querySelector("#reset-form");
const feedbackOpenButton = document.querySelector("#feedback-open");
const feedbackPrompt = document.querySelector("#feedback-prompt");
const closeFeedbackPromptButton = document.querySelector("#close-feedback-prompt");
const feedbackOverlay = document.querySelector("#feedback-overlay");
const feedbackForm = document.querySelector("#feedback-form");
const feedbackEmailInput = document.querySelector("#feedback-email-address");
const feedbackMessage = document.querySelector("#feedback-message");
const feedbackStatus = document.querySelector("#feedback-status");
const closeFeedbackButton = document.querySelector("#close-feedback");
const cancelFeedbackButton = document.querySelector("#cancel-feedback");
const feedbackSubmitButton = document.querySelector("#feedback-submit");
const maxSavedRoutes = 3;
let currentTrip = null;
let savedRoutes = [];
let confirmationAction = null;
let confirmationReturnFocus = null;
let feedbackPromptShowTimer;
let feedbackPromptHideTimer;
let feedbackPromptCloseTimer;
let feedbackPromptDismissed = false;
let resetConfirmed = false;

let savedCarConsumptions = {};
let selectedFuelType = "benzin";

const fuelTypeConfig = {
  nafta: {
    name: "Nafta",
    consumptionLabel: "Spotřeba (l / 100 km):",
    priceLabel: "Cena nafty (Kč / l):",
    consumptionMin: 3,
    consumptionPlaceholder: 3,
    consumptionStep: 0.1,
    priceMin: 36,
    pricePlaceholder: 36.5,
    priceStep: 0.1,
  },
  benzin: {
    name: "Benzín",
    consumptionLabel: "Spotřeba (l / 100 km):",
    priceLabel: "Cena benzínu (Kč / l):",
    consumptionMin: 4,
    consumptionPlaceholder: 4,
    consumptionStep: 0.1,
    priceMin: 36,
    pricePlaceholder: 36.5,
    priceStep: 0.1,
  },
  elektro: {
    name: "Elektro",
    consumptionLabel: "Spotřeba (kWh / 100 km):",
    priceLabel: "Cena elektřiny (Kč / kWh):",
    consumptionMin: 13,
    consumptionPlaceholder: 13,
    consumptionStep: 1,
    priceMin: 1,
    pricePlaceholder: 8,
    priceStep: 0.1,
  },
};

function formatConsumption(value) {
  return String(value).replace(".", ",");
}

function applySavedCarConsumption() {
  const savedValue = savedCarConsumptions[selectedFuelType];
  loadCarProfileButton.disabled = savedValue === undefined;
  if (savedValue === undefined) {
    consumptionInput.value = "";
    carProfileStatus.textContent = "Moje auto: není nastaveno";
    saveCarProfileButton.textContent = "Uložit jako Moje auto";
    return;
  }
  consumptionInput.value = String(savedValue);
  const unit = selectedFuelType === "elektro" ? "kWh/100 km" : "l/100 km";
  carProfileStatus.textContent = `Moje auto: ${formatConsumption(savedValue)} ${unit}`;
  saveCarProfileButton.textContent = "Aktualizovat Moje auto";
}

loadCarProfileButton.addEventListener("click", () => {
  applySavedCarConsumption();
  consumptionInput.dispatchEvent(new Event("input", { bubbles: true }));
});

try {
  savedCarConsumptions = JSON.parse(localStorage.getItem("fuelCalculatorCarConsumptions") || "{}");
  if (!savedCarConsumptions || typeof savedCarConsumptions !== "object") {
    savedCarConsumptions = {};
  }

  const legacyConsumption = Number(localStorage.getItem("fuelCalculatorCarConsumption"));
  if (Number.isFinite(legacyConsumption) && legacyConsumption >= 4 && savedCarConsumptions.nafta === undefined) {
    savedCarConsumptions.nafta = legacyConsumption;
  }
} catch (error) {
  carProfileStatus.textContent = `Profil auta se nepodařilo načíst: ${error.message}`;
}

applySavedCarConsumption();

saveCarProfileButton.addEventListener("click", () => {
  const enteredValue = consumptionInput.value.trim() === ""
    ? Number(consumptionInput.placeholder)
    : Number(consumptionInput.value);

  if (!Number.isFinite(enteredValue) || enteredValue < Number(consumptionInput.min)) {
    carProfileStatus.textContent = `Zadej spotřebu alespoň ${consumptionInput.min} l/100 km.`;
    consumptionInput.focus();
    return;
  }

  try {
    savedCarConsumptions[selectedFuelType] = enteredValue;
    localStorage.setItem("fuelCalculatorCarConsumptions", JSON.stringify(savedCarConsumptions));
    consumptionInput.value = String(enteredValue);
    const unit = selectedFuelType === "elektro" ? "kWh/100 km" : "l/100 km";
    carProfileStatus.textContent = `Moje auto: ${formatConsumption(enteredValue)} ${unit}`;
    saveCarProfileButton.textContent = "Aktualizovat Moje auto";
    loadCarProfileButton.disabled = false;
  } catch (error) {
    carProfileStatus.textContent = `Profil auta se nepodařilo uložit: ${error.message}`;
  }
});

function applyFuelType(fuelType, persist = true) {
  const config = fuelTypeConfig[fuelType];
  if (!config) return;

  const fuelTypeChanged = selectedFuelType !== fuelType;
  selectedFuelType = fuelType;
  document.body.dataset.fuelType = fuelType;
  fuelTypeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.fuelType === fuelType));
  });

  consumptionLabel.textContent = config.consumptionLabel;
  fuelPriceLabel.textContent = config.priceLabel;
  consumptionInput.min = String(config.consumptionMin);
  consumptionInput.step = String(config.consumptionStep);
  consumptionInput.placeholder = String(config.consumptionPlaceholder);
  fuelPriceInput.min = String(config.priceMin);
  fuelPriceInput.step = String(config.priceStep);
  fuelPriceInput.placeholder = String(config.pricePlaceholder);
  if (selectedFuelType === "elektro") {
    resultEnergyLabel.textContent = "Spotřebovaná elektřina:";
    resultEnergyUnit.textContent = "kWh";
  } else {
    resultEnergyLabel.textContent = "Spotřebované palivo:";
    resultEnergyUnit.textContent = "l";
  }

  const consumptionMinusButton = consumptionInput.parentElement.querySelector('[data-change="-0.5"], [data-change="-1"]');
  const consumptionPlusButton = consumptionInput.parentElement.querySelector('[data-change="0.5"], [data-change="1"]');
  if (consumptionMinusButton) {
    consumptionMinusButton.dataset.change = String(-config.consumptionStep);
  }
  if (consumptionPlusButton) {
    consumptionPlusButton.dataset.change = String(config.consumptionStep);
  }

  const fuelPriceMinusButton = fuelPriceInput.parentElement.querySelector('[data-change="-0.1"]');
  const fuelPricePlusButton = fuelPriceInput.parentElement.querySelector('[data-change="0.1"]');
  if (fuelPriceMinusButton) fuelPriceMinusButton.dataset.change = "-0.1";
  if (fuelPricePlusButton) fuelPricePlusButton.dataset.change = "0.1";

  applySavedCarConsumption();
  if (fuelTypeChanged) fuelPriceInput.value = "";
  consumptionInput.dispatchEvent(new Event("input", { bubbles: true }));
  fuelPriceInput.dispatchEvent(new Event("input", { bubbles: true }));

  if (fuelTypeChanged && !resultSection.classList.contains("hidden") && !calculateTrip()) {
    currentTrip = null;
    resultSection.classList.add("hidden");
    saveRouteButton.disabled = true;
  }

  if (persist) {
    try {
      localStorage.setItem("fuelCalculatorFuelType", fuelType);
    } catch (error) {
      carProfileStatus.textContent = `Druh pohonu se nepodařilo uložit: ${error.message}`;
    }
  }
}

fuelTypeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyFuelType(button.dataset.fuelType);
  });
});

let initialFuelType = "benzin";
try {
  const storedFuelType = localStorage.getItem("fuelCalculatorFuelType");
  if (fuelTypeConfig[storedFuelType]) {
    initialFuelType = storedFuelType;
  }
} catch (error) {
  carProfileStatus.textContent = `Druh pohonu se nepodařilo načíst: ${error.message}`;
}
applyFuelType(initialFuelType, false);

function applyTheme(theme, persist = false) {
  document.body.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggleButton.dataset.theme = theme;
  themeToggleButton.setAttribute("aria-pressed", String(isDark));
  themeToggleButton.title = isDark
    ? "Přepnout na světlý režim"
    : "Přepnout na tmavý režim";

  if (persist) {
    try {
      localStorage.setItem("fuelCalculatorTheme", theme);
      themeStatus.textContent = "";
    } catch (error) {
      themeStatus.textContent = `Režim se nepodařilo uložit: ${error.message}`;
    }
  }
}

let initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";

try {
  const savedTheme = localStorage.getItem("fuelCalculatorTheme");
  if (savedTheme === "light" || savedTheme === "dark") {
    initialTheme = savedTheme;
  }
} catch (error) {
  themeStatus.textContent = `Nastavení režimu se nepodařilo načíst: ${error.message}`;
}

applyTheme(initialTheme);
themeToggleButton.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme, true);
});

function createSavedRouteItem(route, index, className = "") {
  const item = document.createElement("li");
  const title = document.createElement("strong");
  const details = document.createElement("span");
  const deleteButton = document.createElement("button");
  const passengerWord = route.passengers === 1
    ? "osoba"
    : route.passengers >= 2 && route.passengers <= 4
      ? "osoby"
      : "osob";
  const routeDistance = route.roundTrip
    ? `${route.distance} km (tam i zpět)`
    : `${route.distance} km`;
  const fuelName = fuelTypeConfig[route.fuelType]?.name;

  item.className = className;
  title.textContent = route.name;
  const energyUnit = route.fuelType === "elektro" ? "kWh" : "l";
  const fuelPrefix = fuelName ? `${fuelName} · ` : "";
  details.textContent = `${fuelPrefix}${routeDistance} · ${route.liters} ${energyUnit}\n${route.total} Kč · ${route.passengers} ${passengerWord}`;
  deleteButton.type = "button";
  deleteButton.className = "delete-route";
  deleteButton.dataset.routeIndex = String(index);
  deleteButton.setAttribute("aria-label", `Smazat trasu ${route.name}`);
  deleteButton.textContent = "×";
  item.append(title, details, deleteButton);
  return item;
}

function renderSavedRoutes() {
  savedRouteList.replaceChildren();
  olderRouteList.replaceChildren();

  const newestFirst = savedRoutes
    .map((route, index) => ({ route, index }))
    .reverse();
  if (newestFirst.length > 0) {
    savedRouteList.append(createSavedRouteItem(newestFirst[0].route, newestFirst[0].index, "route-latest"));
  }

  const olderRoutes = newestFirst.slice(1, maxSavedRoutes);
  olderRoutes.forEach(({ route, index }) => {
    olderRouteList.append(createSavedRouteItem(route, index));
  });

  olderRoutesSummary.textContent = `Zobrazit další trasy (${olderRoutes.length})`;
  olderRoutesMenu.classList.toggle("hidden", olderRoutes.length === 0);
  savedRoutesSection.classList.toggle("hidden", savedRoutes.length === 0);
}

function persistRouteChanges(updatedRoutes, errorLabel) {
  try {
    localStorage.setItem("fuelCalculatorRoutes", JSON.stringify(updatedRoutes));
    savedRoutes = updatedRoutes;
    renderSavedRoutes();
    return true;
  } catch (error) {
    savedRoutesStatus.textContent = `${errorLabel}: ${error.message}`;
    return false;
  }
}

try {
  const storedRoutes = JSON.parse(localStorage.getItem("fuelCalculatorRoutes") || "[]");
  if (!Array.isArray(storedRoutes)) {
    throw new TypeError("Uložená data nemají očekávaný formát.");
  }
  savedRoutes = storedRoutes.slice(-maxSavedRoutes);
  renderSavedRoutes();
  if (storedRoutes.length > maxSavedRoutes) {
    try {
      localStorage.setItem("fuelCalculatorRoutes", JSON.stringify(savedRoutes));
    } catch (error) {
      saveStatus.textContent = `Limit uložených tras se nepodařilo uložit: ${error.message}`;
    }
  }
} catch (error) {
  saveStatus.textContent = `Uložené trasy se nepodařilo načíst: ${error.message}`;
}

document.querySelector("#close-result").addEventListener("click", () => {
  resultSection.classList.add("hidden");
});

copyResultButton.addEventListener("click", async () => {
  if (!currentTrip) return;

  if (!navigator.clipboard?.writeText) {
    copyStatus.textContent = "Kopírování není v tomto prohlížeči dostupné.";
    return;
  }

  const tripLabel = currentTrip.roundTrip ? "Zpáteční cesta" : "Cesta";
  const fuelName = fuelTypeConfig[currentTrip.fuelType]?.name;
  const energyLabel = currentTrip.fuelType === "elektro" ? "Spotřebovaná elektřina" : "Spotřebované palivo";
  const energyUnit = currentTrip.fuelType === "elektro" ? "kWh" : "l";
  const summary = `${tripLabel}${fuelName ? ` (${fuelName})` : ""}: ${currentTrip.distance} km · ${energyLabel}: ${currentTrip.liters} ${energyUnit} · Celkem: ${currentTrip.total} Kč · Na osobu: ${currentTrip.perPerson} Kč`;

  try {
    await navigator.clipboard.writeText(summary);
    copyStatus.textContent = "Výsledek byl zkopírován do schránky.";
  } catch (error) {
    copyStatus.textContent = `Výsledek se nepodařilo zkopírovat: ${error.message}`;
  }
});

function saveCurrentRoute() {
  if (!currentTrip) return;

  const route = {
    ...currentTrip,
    name: routeNameInput.value.trim() || `Trasa ${new Date().toLocaleDateString("cs-CZ")}`,
  };

  const updatedRoutes = [...savedRoutes, route].slice(-maxSavedRoutes);

  if (persistRouteChanges(updatedRoutes, "Trasu se nepodařilo uložit")) {
    saveStatus.textContent = "Trasa byla uložena.";
    saveRouteButton.disabled = true;
    resultSection.classList.add("hidden");
  }
}

function closeConfirmation(restoreFocus = true) {
  confirmationOverlay.classList.add("hidden");
  confirmationAction = null;
  const returnFocus = confirmationReturnFocus;
  confirmationReturnFocus = null;
  if (restoreFocus) returnFocus?.focus();
}

function showConfirmation(title, message, confirmText, action, returnFocus) {
  confirmationTitle.textContent = title;
  confirmationMessage.textContent = message;
  acceptConfirmationButton.textContent = confirmText;
  acceptConfirmationButton.classList.toggle(
    "confirm-danger",
    confirmText.startsWith("Smazat") || confirmText === "Obnovit"
  );
  confirmationAction = action;
  confirmationReturnFocus = returnFocus;
  confirmationOverlay.classList.remove("hidden");
  cancelConfirmationButton.focus();
}

function confirmDeleteRoute(index, returnFocus) {
  const route = savedRoutes[index];
  if (!route) return;

  showConfirmation(
    "Smazat trasu?",
    `Opravdu chceš smazat trasu „${route.name}“?`,
    "Smazat trasu",
    () => {
      const updatedRoutes = savedRoutes.filter((_, routeIndex) => routeIndex !== index);
      if (persistRouteChanges(updatedRoutes, "Trasu se nepodařilo smazat")) {
        savedRoutesStatus.textContent = "Trasa byla smazána.";
      }
    },
    returnFocus
  );
}

function handleDeleteRouteClick(event) {
  const button = event.target.closest(".delete-route");
  if (!button) return;

  confirmDeleteRoute(Number(button.dataset.routeIndex), button);
}

saveRouteButton.addEventListener("click", () => {
  if (!currentTrip) return;

  if (savedRoutes.length >= maxSavedRoutes) {
    showConfirmation(
      "Uložit novou trasu?",
      "Máš uložené 3 trasy. Nejstarší trasa se nahradí novou.",
      "Pokračovat",
      saveCurrentRoute,
      saveRouteButton
    );
    return;
  }

  saveCurrentRoute();
});

savedRouteList.addEventListener("click", handleDeleteRouteClick);
olderRouteList.addEventListener("click", handleDeleteRouteClick);

deleteAllRoutesButton.addEventListener("click", () => {
  showConfirmation(
    "Smazat všechny trasy?",
    `Opravdu chceš smazat všech ${savedRoutes.length} uložených tras?`,
    "Smazat všechny",
    () => {
      if (persistRouteChanges([], "Trasy se nepodařilo smazat")) {
        savedRoutesStatus.textContent = "";
      }
    },
    deleteAllRoutesButton
  );
});

cancelConfirmationButton.addEventListener("click", () => {
  closeConfirmation();
});

acceptConfirmationButton.addEventListener("click", () => {
  const action = confirmationAction;
  closeConfirmation(false);
  action?.();
});

confirmationOverlay.addEventListener("click", (event) => {
  if (event.target === confirmationOverlay) {
    closeConfirmation();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!feedbackOverlay.classList.contains("hidden")) {
    closeFeedback();
  } else if (!confirmationOverlay.classList.contains("hidden")) {
    closeConfirmation();
  }
});

function closeFeedback() {
  feedbackOverlay.classList.add("hidden");
  feedbackOpenButton.focus();
}

function hideFeedbackPrompt(animate = true) {
  feedbackPromptDismissed = true;
  window.clearTimeout(feedbackPromptShowTimer);
  window.clearTimeout(feedbackPromptHideTimer);
  window.clearTimeout(feedbackPromptCloseTimer);
  if (feedbackPrompt.contains(document.activeElement)) {
    feedbackOpenButton.focus();
  }
  feedbackPrompt.setAttribute("aria-hidden", "true");

  if (feedbackPrompt.classList.contains("hidden")) return;

  if (!animate) {
    feedbackPrompt.classList.add("hidden");
    feedbackPrompt.classList.remove("is-closing");
    return;
  }

  feedbackPrompt.classList.add("is-closing");
  feedbackPromptCloseTimer = window.setTimeout(() => {
    feedbackPrompt.classList.add("hidden");
    feedbackPrompt.classList.remove("is-closing");
  }, 250);
}

function showFeedbackPrompt() {
  if (feedbackPromptDismissed) return;
  feedbackPrompt.classList.remove("hidden");
  feedbackPrompt.setAttribute("aria-hidden", "false");
  feedbackPromptHideTimer = window.setTimeout(hideFeedbackPrompt, 10000);
}

if ("IntersectionObserver" in window) {
  const feedbackPromptObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      feedbackPromptObserver.disconnect();
      feedbackPromptShowTimer = window.setTimeout(showFeedbackPrompt, 500);
    }
  });
  feedbackPromptObserver.observe(feedbackOpenButton);
} else {
  feedbackPromptShowTimer = window.setTimeout(showFeedbackPrompt, 500);
}

closeFeedbackPromptButton.addEventListener("click", () => {
  feedbackOpenButton.focus();
  hideFeedbackPrompt();
});

feedbackOpenButton.addEventListener("click", () => {
  hideFeedbackPrompt(false);
  feedbackStatus.textContent = "";
  feedbackOverlay.classList.remove("hidden");
  feedbackEmailInput.focus();
});

feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = feedbackEmailInput.value.trim();
  const message = feedbackMessage.value.trim();
  if (!email || !message) {
    feedbackStatus.textContent = "Vyplň e-mail i zprávu.";
    (!email ? feedbackEmailInput : feedbackMessage).focus();
    return;
  }

  feedbackSubmitButton.disabled = true;
  feedbackSubmitButton.textContent = "Odesílám…";
  feedbackStatus.textContent = "Odesílám zprávu…";

  try {
    const response = await fetch("https://formsubmit.co/ajax/wextemko@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email,
        _replyto: email,
        _subject: "Tip na zlepšení kalkulačky spotřeby paliva",
        message,
      }),
    });
    const result = await response.json();

    if (!response.ok || (result?.success !== true && result?.success !== "true")) {
      throw new Error(result?.message || "FormSubmit zprávu nepřijal.");
    }

    feedbackForm.reset();
    feedbackStatus.textContent = "Děkujeme, zpráva byla odeslána.";
  } catch (error) {
    feedbackStatus.textContent = `Zprávu se nepodařilo odeslat: ${error.message}`;
  } finally {
    feedbackSubmitButton.disabled = false;
    feedbackSubmitButton.textContent = "Odeslat zprávu";
  }
});

closeFeedbackButton.addEventListener("click", closeFeedback);
cancelFeedbackButton.addEventListener("click", closeFeedback);

feedbackOverlay.addEventListener("click", (event) => {
  if (event.target === feedbackOverlay) {
    closeFeedback();
  }
});

function calculateTrip() {
  const distanceInput = document.querySelector("#distance");

  const distance = distanceInput.value.trim() === ""
    ? Number(distanceInput.placeholder)
    : Number(distanceInput.value);
  const consumption = Number(consumptionInput.value) || Number(consumptionInput.placeholder);
  const fuelPrice = Number(fuelPriceInput.value) || Number(fuelPriceInput.placeholder);
  const passengers = Number(passengersInput.value);
  const roundTrip = roundTripInput.checked;

  if (Number.isNaN(distance) || distance <= 0 || passengers <= 0) return false;

  const totalDistance = distance * (roundTrip ? 2 : 1);
  const liters = totalDistance * consumption / 100;
  const total = liters * fuelPrice;
  const perPerson = total / passengers;
  currentTrip = {
    fuelType: selectedFuelType,
    distance: totalDistance,
    roundTrip,
    consumption,
    fuelPrice,
    passengers,
    liters: liters.toFixed(1).replace(".", ","),
    total: total.toFixed(2).replace(".", ","),
    perPerson: perPerson.toFixed(2).replace(".", ","),
  };

  resultDistance.textContent = String(totalDistance);
  resultLiters.textContent = liters.toFixed(1).replace(".", ",");
  resultTotal.textContent = total.toFixed(2).replace(".", ",");
  resultPerson.textContent = perPerson.toFixed(2).replace(".", ",");
  resultPersonRow.classList.toggle("hidden", passengers === 1);
  copyStatus.textContent = "";
  saveRouteButton.disabled = false;
  saveStatus.textContent = savedRoutes.length >= maxSavedRoutes
    ? "Uložením se nahradí nejstarší trasa."
    : "";
  resultSection.classList.remove("hidden");
  return true;
}

tripForm.addEventListener("submit", (event) => {
  event.preventDefault();
  calculateTrip();
});

tripForm.addEventListener("reset", (event) => {
  if (!resetConfirmed) {
    event.preventDefault();
    showConfirmation(
      "Obnovit původní hodnoty?",
      "Opravdu chceš obnovit původní hodnoty? Uložená spotřeba profilu Moje auto se vymaže.",
      "Obnovit",
      () => {
        savedCarConsumptions = {};
        try {
          localStorage.removeItem("fuelCalculatorCarConsumptions");
          localStorage.removeItem("fuelCalculatorCarConsumption");
        } catch (error) {
          carProfileStatus.textContent = `Profil auta se nepodařilo vymazat: ${error.message}`;
        }

        applyFuelType(selectedFuelType, true);
        resetConfirmed = true;
        tripForm.reset();
        resetConfirmed = false;
      },
      resetFormButton
    );
    return;
  }

  resultSection.classList.add("hidden");
  currentTrip = null;
  saveStatus.textContent = "";
  copyStatus.textContent = "";

  setTimeout(() => {
    applySavedCarConsumption();
    tripForm.querySelectorAll('input[type="number"]').forEach((input) => {
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });
});
