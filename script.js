const passengersInput = document.querySelector("#passengers");
const minusButton = document.querySelector("#passengers-minus");
const plusButton = document.querySelector("#passengers-plus");

function updatePassengerButtons() {
  const value = Number(passengersInput.value) || 1;
  minusButton.disabled = value <= Number(passengersInput.min);
  plusButton.disabled = value >= Number(passengersInput.max);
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
  }

  counter.querySelectorAll("[data-counter]").forEach((button) => {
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
const resultTotal = document.querySelector("#result-total");
const resultPerson = document.querySelector("#result-person");
const routeNameInput = document.querySelector("#route-name");
const roundTripInput = document.querySelector("#round-trip");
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
const feedbackOpenButton = document.querySelector("#feedback-open");
const feedbackPrompt = document.querySelector("#feedback-prompt");
const closeFeedbackPromptButton = document.querySelector("#close-feedback-prompt");
const feedbackOverlay = document.querySelector("#feedback-overlay");
const feedbackMessage = document.querySelector("#feedback-message");
const feedbackStatus = document.querySelector("#feedback-status");
const closeFeedbackButton = document.querySelector("#close-feedback");
const cancelFeedbackButton = document.querySelector("#cancel-feedback");
const feedbackEmailLink = document.querySelector("#feedback-email");
const maxSavedRoutes = 3;
let currentTrip = null;
let savedRoutes = [];
let confirmationAction = null;
let confirmationReturnFocus = null;
let feedbackPromptShowTimer;
let feedbackPromptHideTimer;
let feedbackPromptCloseTimer;
let feedbackPromptDismissed = false;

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

  item.className = className;
  title.textContent = route.name;
  details.textContent = `${routeDistance} · ${route.liters} l · ${route.total} Kč · ${route.passengers} ${passengerWord}`;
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
  const summary = `${tripLabel}: ${currentTrip.distance} km · Spotřebované palivo: ${currentTrip.liters} l · Celkem: ${currentTrip.total} Kč · Na osobu: ${currentTrip.perPerson} Kč`;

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
  acceptConfirmationButton.classList.toggle("confirm-danger", confirmText.startsWith("Smazat"));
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
  feedbackPromptHideTimer = window.setTimeout(hideFeedbackPrompt, 20000);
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
  updateFeedbackEmailLink();
  feedbackOverlay.classList.remove("hidden");
  feedbackMessage.focus();
});

function updateFeedbackEmailLink() {
  const subject = encodeURIComponent("Tip na zlepšení kalkulačky spotřeby paliva");
  const message = encodeURIComponent(feedbackMessage.value.trim());
  feedbackEmailLink.href = `mailto:wextemko@gmail.com?subject=${subject}&body=${message}`;
}

feedbackMessage.addEventListener("input", updateFeedbackEmailLink);

feedbackEmailLink.addEventListener("click", (event) => {
  if (!feedbackMessage.value.trim()) {
    event.preventDefault();
    feedbackStatus.textContent = "Napiš nejdřív svůj tip.";
    feedbackMessage.focus();
    return;
  }

  updateFeedbackEmailLink();
  feedbackStatus.textContent = "Otevírám e-mail s předvyplněnou zprávou.";
});

closeFeedbackButton.addEventListener("click", closeFeedback);
cancelFeedbackButton.addEventListener("click", closeFeedback);

feedbackOverlay.addEventListener("click", (event) => {
  if (event.target === feedbackOverlay) {
    closeFeedback();
  }
});

tripForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const distanceInput = document.querySelector("#distance");
  const consumptionInput = document.querySelector("#consumption");
  const fuelPriceInput = document.querySelector("#fuel-price");

  const distance = Number(distanceInput.value);
  const consumption = Number(consumptionInput.value) || Number(consumptionInput.placeholder);
  const fuelPrice = Number(fuelPriceInput.value) || Number(fuelPriceInput.placeholder);
  const passengers = Number(passengersInput.value);
  const roundTrip = roundTripInput.checked;

  if (Number.isNaN(distance) || distance <= 0 || passengers <= 0) return;

  const totalDistance = distance * (roundTrip ? 2 : 1);
  const liters = totalDistance * consumption / 100;
  const total = liters * fuelPrice;
  const perPerson = total / passengers;
  currentTrip = {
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
  copyStatus.textContent = "";
  saveRouteButton.disabled = false;
  saveStatus.textContent = savedRoutes.length >= maxSavedRoutes
    ? "Uložením se nahradí nejstarší trasa."
    : "";
  resultSection.classList.remove("hidden");
});

tripForm.addEventListener("reset", () => {
  resultSection.classList.add("hidden");
  currentTrip = null;
  saveStatus.textContent = "";
  copyStatus.textContent = "";

  setTimeout(() => {
    tripForm.querySelectorAll('input[type="number"]').forEach((input) => {
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });
});
