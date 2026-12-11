const translations = {
  cs: {
    documentTitle: "Kalkulačka spotřeby",
    description: "Jednoduchá online kalkulačka spotřeby paliva, ceny cesty a rozpočítání nákladů mezi spolujezdce.",
    language: "Jazyk",
    fuelType: "Druh pohonu",
    fuelGasoline: "Benzín",
    fuelDiesel: "Nafta",
    fuelElectric: "Elektro",
    themeDarkMode: "Tmavý režim",
    themeLightMode: "Světlý režim",
    switchToLight: "Přepnout na světlý režim",
    switchToDark: "Přepnout na tmavý režim",
    routeName: "Název trasy (volitelné):",
    routePlaceholder: "např. Domov -> Práce",
    distance: "Vzdálenost v jednom směru (km):",
    decreaseDistance: "Snížit vzdálenost",
    increaseDistance: "Zvýšit vzdálenost",
    roundTrip: "Počítat i cestu zpět",
    consumption: "Spotřeba (l / 100 km):",
    consumptionElectric: "Spotřeba (kWh / 100 km):",
    decreaseConsumption: "Snížit spotřebu",
    increaseConsumption: "Zvýšit spotřebu",
    priceGasoline: "Cena benzínu (Kč / l):",
    priceDiesel: "Cena nafty (Kč / l):",
    priceElectric: "Cena elektřiny (Kč / kWh):",
    decreaseFuelPrice: "Snížit cenu paliva",
    increaseFuelPrice: "Zvýšit cenu paliva",
    passengers: "Počet osob v autě:",
    removePassenger: "Odebrat osobu",
    addPassenger: "Přidat osobu",
    saveCar: "Uložit jako Moje auto",
    updateCar: "Aktualizovat Moje auto",
    loadCar: "Načíst Moje auto",
    carProfileUnset: "Moje auto: není nastaveno",
    calculate: "Spočítat",
    reset: "Obnovit původní hodnoty",
    resultHeading: "Výsledek aktuální cesty",
    totalDistance: "Celková vzdálenost:",
    energyFuel: "Spotřebované palivo:",
    energyElectric: "Spotřebovaná elektřina:",
    totalPrice: "Celková cena:",
    pricePerPerson: "Cena na osobu:",
    currency: "Kč",
    unitKm: "km",
    unitL: "l",
    unitKwh: "kWh",
    close: "Zavřít",
    saveRoute: "Uložit trasu",
    shareResult: "Sdílet výsledek",
    savedRoutes: "Uložené trasy",
    deleteAll: "Smazat všechny",
    feedbackPrompt: "Máš tip na zlepšení? Napiš nám ho!",
    closeNotice: "Zavřít upozornění",
    sendTip: "Poslat tip",
    saveNewRoute: "Uložit novou trasu?",
    cancel: "Zrušit",
    continue: "Pokračovat",
    deleteRouteTitle: "Smazat trasu?",
    deleteRoute: "Smazat trasu",
    deleteAllRoutesTitle: "Smazat všechny trasy?",
    restoreTitle: "Obnovit původní hodnoty?",
    restoreMessage: "Opravdu chceš obnovit původní hodnoty? Uložená spotřeba profilu Moje auto se vymaže.",
    restoreButton: "Obnovit",
    feedbackTitle: "Poslat tip na zlepšení",
    feedbackDescription: "Zadej svůj e-mail, abychom ti mohli odpovědět. Zprávu odešleme přes FormSubmit bez opuštění stránky.",
    emailLabel: "Tvůj e-mail pro odpověď",
    emailInvalid: "Zadej platnou e-mailovou adresu, např. jmeno@example.cz.",
    messageLabel: "Tvoje zpráva",
    messagePlaceholder: "Co by šlo zlepšit?",
    sendMessage: "Odeslat zprávu",
    sending: "Odesílám…",
    defaultRouteName: "Trasa {date}",
    roundTripDistance: "{distance} km (tam i zpět)",
    oneWayDistance: "{distance} km",
    passengerOne: "osoba",
    passengerFew: "osoby",
    passengerMany: "osob",
    routeDetails: "{fuelPrefix}{distanceText} · {liters} {energyUnit}\n{total} {currency} · {passengers} {passengerWord}",
    olderRoutes: "Zobrazit další trasy ({count})",
    deleteRouteAria: "Smazat trasu {route}",
    profileValue: "Moje auto: {value} {unit}",
    minimumConsumption: "Zadej spotřebu alespoň {min} {unit}.",
    profileLoadError: "Profil auta se nepodařilo načíst: {error}",
    profileSaveError: "Profil auta se nepodařilo uložit: {error}",
    profileDeleteError: "Profil auta se nepodařilo vymazat: {error}",
    fuelTypeSaveError: "Druh pohonu se nepodařilo uložit: {error}",
    fuelTypeLoadError: "Druh pohonu se nepodařilo načíst: {error}",
    themeSaveError: "Režim se nepodařilo uložit: {error}",
    themeLoadError: "Nastavení režimu se nepodařilo načíst: {error}",
    languageSaveError: "Jazyk se nepodařilo uložit: {error}",
    languageLoadError: "Jazyk se nepodařilo načíst: {error}",
    savedRouteFormatError: "Uložená data nemají očekávaný formát.",
    savedRouteLimitError: "Limit uložených tras se nepodařilo uložit: {error}",
    savedRoutesLoadError: "Uložené trasy se nepodařilo načíst: {error}",
    copyUnavailable: "Kopírování není v tomto prohlížeči dostupné.",
    tripOneWay: "Cesta",
    tripRoundTrip: "Zpáteční cesta",
    copyEnergyFuel: "Spotřebované palivo",
    copyEnergyElectric: "Spotřebovaná elektřina",
    copySummary: "{tripLabel}{fuelName}: {distance} km · {energyLabel}: {liters} {energyUnit} · Celkem: {total} {currency} · Na osobu: {perPerson} {currency}",
    copySuccess: "Výsledek byl zkopírován do schránky.",
    copyError: "Výsledek se nepodařilo zkopírovat: {error}",
    saveRouteError: "Trasu se nepodařilo uložit: {error}",
    routeSaved: "Trasa byla uložena.",
    routeDeleteError: "Trasu se nepodařilo smazat: {error}",
    routeDeleted: "Trasa byla smazána.",
    routesDeleteError: "Trasy se nepodařilo smazat: {error}",
    routesDeleted: "Všechny trasy byly smazány.",
    saveRouteWarning: "Uložením se nahradí nejstarší trasa.",
    saveRouteConfirmMessage: "Máš uložené {count} trasy. Nejstarší trasa se nahradí novou.",
    deleteRouteMessage: "Opravdu chceš smazat trasu „{route}“?",
    deleteAllRoutesMessage: "Opravdu chceš smazat všech {count} uložených tras?",
    feedbackMissing: "Vyplň e-mail i zprávu.",
    feedbackSending: "Odesílám zprávu…",
    feedbackSubject: "Tip na zlepšení kalkulačky spotřeby paliva",
    feedbackServerError: "FormSubmit zprávu nepřijal.",
    feedbackSuccess: "Děkujeme, zpráva byla odeslána.",
    feedbackError: "Zprávu se nepodařilo odeslat: {error}",
  },
  en: {
    documentTitle: "Fuel Consumption Calculator",
    description: "A simple online calculator for fuel consumption, trip costs, and splitting expenses between passengers.",
    language: "Language",
    fuelType: "Fuel type",
    fuelGasoline: "Petrol",
    fuelDiesel: "Diesel",
    fuelElectric: "Electric",
    themeDarkMode: "Dark mode",
    themeLightMode: "Light mode",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    routeName: "Route name (optional):",
    routePlaceholder: "e.g. Home -> Work",
    distance: "One-way distance (km):",
    decreaseDistance: "Decrease distance",
    increaseDistance: "Increase distance",
    roundTrip: "Include return trip",
    consumption: "Consumption (l / 100 km):",
    consumptionElectric: "Consumption (kWh / 100 km):",
    decreaseConsumption: "Decrease consumption",
    increaseConsumption: "Increase consumption",
    priceGasoline: "Petrol price (€ / l):",
    priceDiesel: "Diesel price (€ / l):",
    priceElectric: "Electricity price (€ / kWh):",
    decreaseFuelPrice: "Decrease fuel price",
    increaseFuelPrice: "Increase fuel price",
    passengers: "Number of people in the car:",
    removePassenger: "Remove one person",
    addPassenger: "Add one person",
    saveCar: "Save as My car",
    updateCar: "Update My car",
    loadCar: "Load My car",
    carProfileUnset: "My car: not set",
    calculate: "Calculate",
    reset: "Reset values",
    resultHeading: "Trip result",
    totalDistance: "Total distance:",
    energyFuel: "Fuel consumed:",
    energyElectric: "Electricity consumed:",
    totalPrice: "Total cost:",
    pricePerPerson: "Cost per person:",
    currency: "€",
    unitKm: "km",
    unitL: "l",
    unitKwh: "kWh",
    close: "Close",
    saveRoute: "Save route",
    shareResult: "Share result",
    savedRoutes: "Saved routes",
    deleteAll: "Delete all",
    feedbackPrompt: "Have a suggestion? Send it to us!",
    closeNotice: "Dismiss notification",
    sendTip: "Send feedback",
    saveNewRoute: "Save a new route?",
    cancel: "Cancel",
    continue: "Continue",
    deleteRouteTitle: "Delete route?",
    deleteRoute: "Delete route",
    deleteAllRoutesTitle: "Delete all routes?",
    restoreTitle: "Reset values?",
    restoreMessage: "Are you sure you want to reset the values? The saved My car consumption profile will be deleted.",
    restoreButton: "Reset",
    feedbackTitle: "Send feedback",
    feedbackDescription: "Enter your email so we can reply. Your message will be sent via FormSubmit without leaving the page.",
    emailLabel: "Your email address",
    emailInvalid: "Enter a valid email address, e.g. name@example.com.",
    messageLabel: "Your message",
    messagePlaceholder: "What could we improve?",
    sendMessage: "Send message",
    sending: "Sending…",
    defaultRouteName: "Route {date}",
    roundTripDistance: "{distance} km (round trip)",
    oneWayDistance: "{distance} km",
    passengerOne: "person",
    passengerFew: "people",
    passengerMany: "people",
    routeDetails: "{fuelPrefix}{distanceText} · {liters} {energyUnit}\n{total} {currency} · {passengers} {passengerWord}",
    olderRoutes: "Show older routes ({count})",
    deleteRouteAria: "Delete route {route}",
    profileValue: "My car: {value} {unit}",
    minimumConsumption: "Enter consumption of at least {min} {unit}.",
    profileLoadError: "Could not load car profile: {error}",
    profileSaveError: "Could not save car profile: {error}",
    profileDeleteError: "Could not delete car profile: {error}",
    fuelTypeSaveError: "Could not save fuel type: {error}",
    fuelTypeLoadError: "Could not load fuel type: {error}",
    themeSaveError: "Could not save theme: {error}",
    themeLoadError: "Could not load theme: {error}",
    languageSaveError: "Could not save language: {error}",
    languageLoadError: "Could not load language: {error}",
    savedRouteFormatError: "Saved route data has an unexpected format.",
    savedRouteLimitError: "Could not save the saved-route limit: {error}",
    savedRoutesLoadError: "Could not load saved routes: {error}",
    copyUnavailable: "Copying is not available in this browser.",
    tripOneWay: "Trip",
    tripRoundTrip: "Round trip",
    copyEnergyFuel: "Fuel consumed",
    copyEnergyElectric: "Electricity consumed",
    copySummary: "{tripLabel}{fuelName}: {distance} km · {energyLabel}: {liters} {energyUnit} · Total: {total} {currency} · Per person: {perPerson} {currency}",
    copySuccess: "The result was copied to the clipboard.",
    copyError: "Could not copy the result: {error}",
    saveRouteError: "Could not save the route: {error}",
    routeSaved: "Route saved.",
    routeDeleteError: "Could not delete the route: {error}",
    routeDeleted: "Route deleted.",
    routesDeleteError: "Could not delete routes: {error}",
    routesDeleted: "All routes deleted.",
    saveRouteWarning: "Saving will replace the oldest route.",
    saveRouteConfirmMessage: "You have {count} saved routes. The oldest route will be replaced.",
    deleteRouteMessage: "Are you sure you want to delete the route “{route}”?",
    deleteAllRoutesMessage: "Are you sure you want to delete all {count} saved routes?",
    feedbackMissing: "Enter both your email and a message.",
    feedbackSending: "Sending your message…",
    feedbackSubject: "Fuel consumption calculator feedback",
    feedbackServerError: "FormSubmit did not accept the message.",
    feedbackSuccess: "Thank you, your message has been sent.",
    feedbackError: "Could not send the message: {error}",
  },
};

let currentLanguage = "cs";
let languageLoadError = null;
// The English interface converts displayed prices using the requested fixed rate.
const CZK_PER_EUR = 24.5;
const translatedElements = new Map();
try {
  const savedLanguage = localStorage.getItem("fuelCalculatorLanguage");
  if (savedLanguage === "cs" || savedLanguage === "en") currentLanguage = savedLanguage;
} catch (error) {
  languageLoadError = error;
}

function t(key, values = {}) {
  const template = translations[currentLanguage][key];
  if (template === undefined) throw new Error(`Missing ${currentLanguage} translation: ${key}`);
  return template.replace(/\{(\w+)\}/g, (match, name) => (
    Object.hasOwn(values, name) ? String(values[name]) : match
  ));
}

function setTranslatedText(element, key, values = {}) {
  translatedElements.set(element, { key, values });
  element.textContent = t(key, values);
}

function clearTranslatedText(element) {
  translatedElements.delete(element);
  element.textContent = "";
}

function formatNumber(value, decimals) {
  return currentLanguage === "cs"
    ? value.toFixed(decimals).replace(".", ",")
    : value.toFixed(decimals);
}

function getFuelPriceSettings(config) {
  if (currentLanguage === "cs") {
    return {
      min: config.priceMin,
      placeholder: config.pricePlaceholder,
      step: config.priceStep,
    };
  }

  return {
    min: Math.ceil((config.priceMin / CZK_PER_EUR) * 100) / 100,
    placeholder: Number((config.pricePlaceholder / CZK_PER_EUR).toFixed(2)),
    step: 0.01,
  };
}

function applyFuelPriceSettings(config) {
  const settings = getFuelPriceSettings(config);
  fuelPriceInput.min = String(settings.min);
  fuelPriceInput.step = String(settings.step);
  fuelPriceInput.placeholder = String(settings.placeholder);

  fuelPriceInput.parentElement.querySelectorAll('[data-counter="fuel-price"]').forEach((button) => {
    button.dataset.change = String(Math.sign(Number(button.dataset.change)) * settings.step);
  });
}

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
const languageButtons = document.querySelectorAll(".language-option");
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
    nameKey: "fuelDiesel",
    consumptionLabelKey: "consumption",
    priceLabelKey: "priceDiesel",
    consumptionMin: 3,
    consumptionPlaceholder: 3,
    consumptionStep: 0.1,
    priceMin: 36,
    pricePlaceholder: 36.5,
    priceStep: 0.1,
  },
  benzin: {
    nameKey: "fuelGasoline",
    consumptionLabelKey: "consumption",
    priceLabelKey: "priceGasoline",
    consumptionMin: 4,
    consumptionPlaceholder: 4,
    consumptionStep: 0.1,
    priceMin: 36,
    pricePlaceholder: 36.5,
    priceStep: 0.1,
  },
  elektro: {
    nameKey: "fuelElectric",
    consumptionLabelKey: "consumptionElectric",
    priceLabelKey: "priceElectric",
    consumptionMin: 13,
    consumptionPlaceholder: 13,
    consumptionStep: 1,
    priceMin: 1,
    pricePlaceholder: 8,
    priceStep: 0.1,
  },
};

function formatConsumption(value) {
  return formatNumber(Number(value), 1).replace(currentLanguage === "cs" ? /,0$/ : /\.0$/, "");
}

function applySavedCarConsumption() {
  const savedValue = savedCarConsumptions[selectedFuelType];
  loadCarProfileButton.disabled = savedValue === undefined;
  if (savedValue === undefined) {
    consumptionInput.value = "";
    setTranslatedText(carProfileStatus, "carProfileUnset");
    setTranslatedText(saveCarProfileButton, "saveCar");
    return;
  }
  consumptionInput.value = String(savedValue);
  const unit = selectedFuelType === "elektro" ? "kWh/100 km" : "l/100 km";
  setTranslatedText(carProfileStatus, "profileValue", {
    value: formatConsumption(savedValue),
    unit,
  });
  setTranslatedText(saveCarProfileButton, "updateCar");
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
  setTranslatedText(carProfileStatus, "profileLoadError", { error: error.message });
}

applySavedCarConsumption();

saveCarProfileButton.addEventListener("click", () => {
  const enteredValue = consumptionInput.value.trim() === ""
    ? Number(consumptionInput.placeholder)
    : Number(consumptionInput.value);

  if (!Number.isFinite(enteredValue) || enteredValue < Number(consumptionInput.min)) {
    const unit = selectedFuelType === "elektro" ? "kWh/100 km" : "l/100 km";
    setTranslatedText(carProfileStatus, "minimumConsumption", {
      min: consumptionInput.min,
      unit,
    });
    consumptionInput.focus();
    return;
  }

  try {
    savedCarConsumptions[selectedFuelType] = enteredValue;
    localStorage.setItem("fuelCalculatorCarConsumptions", JSON.stringify(savedCarConsumptions));
    consumptionInput.value = String(enteredValue);
    const unit = selectedFuelType === "elektro" ? "kWh/100 km" : "l/100 km";
    setTranslatedText(carProfileStatus, "profileValue", {
      value: formatConsumption(enteredValue),
      unit,
    });
    setTranslatedText(saveCarProfileButton, "updateCar");
    loadCarProfileButton.disabled = false;
  } catch (error) {
    setTranslatedText(carProfileStatus, "profileSaveError", { error: error.message });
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

  setTranslatedText(consumptionLabel, config.consumptionLabelKey);
  setTranslatedText(fuelPriceLabel, config.priceLabelKey);
  consumptionInput.min = String(config.consumptionMin);
  consumptionInput.step = String(config.consumptionStep);
  consumptionInput.placeholder = String(config.consumptionPlaceholder);
  applyFuelPriceSettings(config);
  if (selectedFuelType === "elektro") {
    setTranslatedText(resultEnergyLabel, "energyElectric");
    setTranslatedText(resultEnergyUnit, "unitKwh");
  } else {
    setTranslatedText(resultEnergyLabel, "energyFuel");
    setTranslatedText(resultEnergyUnit, "unitL");
  }

  const consumptionMinusButton = consumptionInput.parentElement.querySelector('[data-change="-0.5"], [data-change="-1"]');
  const consumptionPlusButton = consumptionInput.parentElement.querySelector('[data-change="0.5"], [data-change="1"]');
  if (consumptionMinusButton) {
    consumptionMinusButton.dataset.change = String(-config.consumptionStep);
  }
  if (consumptionPlusButton) {
    consumptionPlusButton.dataset.change = String(config.consumptionStep);
  }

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
      setTranslatedText(carProfileStatus, "fuelTypeSaveError", { error: error.message });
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
  setTranslatedText(carProfileStatus, "fuelTypeLoadError", { error: error.message });
}
applyFuelType(initialFuelType, false);

function applyTheme(theme, persist = false) {
  document.body.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggleButton.dataset.theme = theme;
  themeToggleButton.setAttribute("aria-pressed", String(isDark));
  themeToggleButton.setAttribute("aria-label", t(isDark ? "themeLightMode" : "themeDarkMode"));
  themeToggleButton.title = t(isDark ? "switchToLight" : "switchToDark");

  if (persist) {
    try {
      localStorage.setItem("fuelCalculatorTheme", theme);
      if (translatedElements.get(themeStatus)?.key === "themeSaveError") {
        clearTranslatedText(themeStatus);
      }
    } catch (error) {
      setTranslatedText(themeStatus, "themeSaveError", { error: error.message });
    }
  }
}

function applyLanguage(language, persist = false) {
  if (!translations[language]) return;

  const previousLanguage = currentLanguage;
  const enteredFuelPrice = fuelPriceInput.value.trim() === "" ? null : Number(fuelPriceInput.value);
  if (previousLanguage !== language && enteredFuelPrice !== null && Number.isFinite(enteredFuelPrice)) {
    const priceInCzk = previousLanguage === "en"
      ? enteredFuelPrice * CZK_PER_EUR
      : enteredFuelPrice;
    const convertedPrice = language === "en"
      ? priceInCzk / CZK_PER_EUR
      : priceInCzk;
    fuelPriceInput.value = String(Number(convertedPrice.toFixed(language === "en" ? 2 : 1)));
  }

  currentLanguage = language;
  document.documentElement.lang = language;
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  document.title = t("documentTitle");
  document.querySelector("#page-description").content = t("description");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  translatedElements.forEach(({ key, values }, element) => {
    element.textContent = t(key, values);
  });

  const config = fuelTypeConfig[selectedFuelType];
  setTranslatedText(consumptionLabel, config.consumptionLabelKey);
  setTranslatedText(fuelPriceLabel, config.priceLabelKey);
  applyFuelPriceSettings(config);
  fuelPriceInput.dispatchEvent(new Event("input", { bubbles: true }));
  setTranslatedText(
    resultEnergyLabel,
    selectedFuelType === "elektro" ? "energyElectric" : "energyFuel"
  );
  setTranslatedText(resultEnergyUnit, selectedFuelType === "elektro" ? "unitKwh" : "unitL");
  applyTheme(document.body.dataset.theme);
  if (currentTrip && !resultSection.classList.contains("hidden")) calculateTrip();
  renderSavedRoutes();

  if (persist) {
    try {
      localStorage.setItem("fuelCalculatorLanguage", language);
      if (translatedElements.get(themeStatus)?.key === "languageSaveError") {
        clearTranslatedText(themeStatus);
      }
    } catch (error) {
      setTranslatedText(themeStatus, "languageSaveError", { error: error.message });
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
  setTranslatedText(themeStatus, "themeLoadError", { error: error.message });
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
  const passengerWord = currentLanguage === "en"
    ? (route.passengers === 1 ? t("passengerOne") : t("passengerMany"))
    : route.passengers === 1
      ? t("passengerOne")
      : route.passengers >= 2 && route.passengers <= 4
        ? t("passengerFew")
        : t("passengerMany");
  const routeDistance = t(route.roundTrip ? "roundTripDistance" : "oneWayDistance", {
    distance: route.distance,
  });
  const fuelName = fuelTypeConfig[route.fuelType]
    ? t(fuelTypeConfig[route.fuelType].nameKey)
    : "";

  item.className = className;
  title.textContent = route.name;
  const energyUnit = t(route.fuelType === "elektro" ? "unitKwh" : "unitL");
  const fuelPrefix = fuelName ? `${fuelName} · ` : "";
  details.textContent = t("routeDetails", {
    fuelPrefix,
    distanceText: routeDistance,
    liters: formatStoredNumber(route.liters, 1),
    energyUnit,
    total: formatCurrencyAmount(route.total, route.currency || "CZK"),
    currency: t("currency"),
    passengers: route.passengers,
    passengerWord,
  });
  deleteButton.type = "button";
  deleteButton.className = "delete-route";
  deleteButton.dataset.routeIndex = String(index);
  deleteButton.setAttribute("aria-label", t("deleteRouteAria", { route: route.name }));
  deleteButton.textContent = "×";
  item.append(title, details, deleteButton);
  return item;
}

function formatStoredNumber(value, decimals) {
  const numericValue = typeof value === "number"
    ? value
    : Number(String(value).replace(",", "."));
  return Number.isFinite(numericValue) ? formatNumber(numericValue, decimals) : String(value);
}

function formatCurrencyAmount(value, savedCurrency = "CZK") {
  const numericValue = typeof value === "number"
    ? value
    : Number(String(value).replace(",", "."));
  if (!Number.isFinite(numericValue)) return String(value);

  const amountInCzk = savedCurrency === "EUR"
    ? numericValue * CZK_PER_EUR
    : numericValue;
  const currentAmount = currentLanguage === "en"
    ? amountInCzk / CZK_PER_EUR
    : amountInCzk;
  return formatNumber(currentAmount, 2);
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

  setTranslatedText(olderRoutesSummary, "olderRoutes", { count: olderRoutes.length });
  olderRoutesMenu.classList.toggle("hidden", olderRoutes.length === 0);
  savedRoutesSection.classList.toggle("hidden", savedRoutes.length === 0);
}

function persistRouteChanges(updatedRoutes, errorKey) {
  try {
    localStorage.setItem("fuelCalculatorRoutes", JSON.stringify(updatedRoutes));
    savedRoutes = updatedRoutes;
    renderSavedRoutes();
    clearTranslatedText(savedRoutesStatus);
    return true;
  } catch (error) {
    setTranslatedText(savedRoutesStatus, errorKey, { error: error.message });
    return false;
  }
}

try {
  const storedRoutes = JSON.parse(localStorage.getItem("fuelCalculatorRoutes") || "[]");
  if (!Array.isArray(storedRoutes)) {
    throw new TypeError(t("savedRouteFormatError"));
  }
  savedRoutes = storedRoutes.slice(-maxSavedRoutes);
  renderSavedRoutes();
  if (storedRoutes.length > maxSavedRoutes) {
    try {
      localStorage.setItem("fuelCalculatorRoutes", JSON.stringify(savedRoutes));
    } catch (error) {
      setTranslatedText(saveStatus, "savedRouteLimitError", { error: error.message });
    }
  }
} catch (error) {
  setTranslatedText(saveStatus, "savedRoutesLoadError", { error: error.message });
}

document.querySelector("#close-result").addEventListener("click", () => {
  resultSection.classList.add("hidden");
});

copyResultButton.addEventListener("click", async () => {
  if (!currentTrip) return;

  if (!navigator.clipboard?.writeText) {
    setTranslatedText(copyStatus, "copyUnavailable");
    return;
  }

  const tripLabel = t(currentTrip.roundTrip ? "tripRoundTrip" : "tripOneWay");
  const fuelName = fuelTypeConfig[currentTrip.fuelType]
    ? ` (${t(fuelTypeConfig[currentTrip.fuelType].nameKey)})`
    : "";
  const energyLabel = t(currentTrip.fuelType === "elektro" ? "copyEnergyElectric" : "copyEnergyFuel");
  const energyUnit = t(currentTrip.fuelType === "elektro" ? "unitKwh" : "unitL");
  const summary = t("copySummary", {
    tripLabel,
    fuelName,
    distance: currentTrip.distance,
    energyLabel,
    liters: formatStoredNumber(currentTrip.liters, 1),
    energyUnit,
    total: formatStoredNumber(currentTrip.total, 2),
    currency: t("currency"),
    perPerson: formatStoredNumber(currentTrip.perPerson, 2),
  });

  try {
    await navigator.clipboard.writeText(summary);
    setTranslatedText(copyStatus, "copySuccess");
  } catch (error) {
    setTranslatedText(copyStatus, "copyError", { error: error.message });
  }
});

function saveCurrentRoute() {
  if (!currentTrip) return;

  const route = {
    ...currentTrip,
    name: routeNameInput.value.trim() || t("defaultRouteName", {
      date: new Date().toLocaleDateString(currentLanguage === "cs" ? "cs-CZ" : "en-US"),
    }),
  };

  const updatedRoutes = [...savedRoutes, route].slice(-maxSavedRoutes);

  if (persistRouteChanges(updatedRoutes, "saveRouteError")) {
    setTranslatedText(saveStatus, "routeSaved");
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

function showConfirmation(titleKey, messageKey, confirmTextKey, action, returnFocus, messageValues = {}) {
  setTranslatedText(confirmationTitle, titleKey);
  setTranslatedText(confirmationMessage, messageKey, messageValues);
  setTranslatedText(acceptConfirmationButton, confirmTextKey);
  acceptConfirmationButton.classList.toggle(
    "confirm-danger",
    confirmTextKey === "deleteRoute" || confirmTextKey === "deleteAll" || confirmTextKey === "restoreButton"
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
    "deleteRouteTitle",
    "deleteRouteMessage",
    "deleteRoute",
    () => {
      const updatedRoutes = savedRoutes.filter((_, routeIndex) => routeIndex !== index);
      if (persistRouteChanges(updatedRoutes, "routeDeleteError")) {
        setTranslatedText(savedRoutesStatus, "routeDeleted");
      }
    },
    returnFocus,
    { route: route.name }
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
      "saveNewRoute",
      "saveRouteConfirmMessage",
      "continue",
      saveCurrentRoute,
      saveRouteButton,
      { count: maxSavedRoutes }
    );
    return;
  }

  saveCurrentRoute();
});

savedRouteList.addEventListener("click", handleDeleteRouteClick);
olderRouteList.addEventListener("click", handleDeleteRouteClick);

deleteAllRoutesButton.addEventListener("click", () => {
  showConfirmation(
    "deleteAllRoutesTitle",
    "deleteAllRoutesMessage",
    "deleteAll",
    () => {
      if (persistRouteChanges([], "routesDeleteError")) {
        setTranslatedText(savedRoutesStatus, "routesDeleted");
      }
    },
    deleteAllRoutesButton,
    { count: savedRoutes.length }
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
  clearTranslatedText(feedbackStatus);
  feedbackOverlay.classList.remove("hidden");
  feedbackEmailInput.focus();
});

feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = feedbackEmailInput.value.trim();
  const message = feedbackMessage.value.trim();
  if (!email || !message) {
    setTranslatedText(feedbackStatus, "feedbackMissing");
    (!email ? feedbackEmailInput : feedbackMessage).focus();
    return;
  }

  feedbackSubmitButton.disabled = true;
  setTranslatedText(feedbackSubmitButton, "sending");
  setTranslatedText(feedbackStatus, "feedbackSending");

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
        _subject: t("feedbackSubject"),
        message,
      }),
    });
    const result = await response.json();

    if (!response.ok || (result?.success !== true && result?.success !== "true")) {
      throw new Error(result?.message || t("feedbackServerError"));
    }

    feedbackForm.reset();
    setTranslatedText(feedbackStatus, "feedbackSuccess");
  } catch (error) {
    setTranslatedText(feedbackStatus, "feedbackError", { error: error.message });
  } finally {
    feedbackSubmitButton.disabled = false;
    setTranslatedText(feedbackSubmitButton, "sendMessage");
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
    currency: currentLanguage === "en" ? "EUR" : "CZK",
    distance: totalDistance,
    roundTrip,
    consumption,
    fuelPrice,
    passengers,
    liters: formatNumber(liters, 1),
    total: formatNumber(total, 2),
    perPerson: formatNumber(perPerson, 2),
  };

  resultDistance.textContent = String(totalDistance);
  resultLiters.textContent = formatNumber(liters, 1);
  resultTotal.textContent = formatNumber(total, 2);
  resultPerson.textContent = formatNumber(perPerson, 2);
  resultPersonRow.classList.toggle("hidden", passengers === 1);
  clearTranslatedText(copyStatus);
  saveRouteButton.disabled = false;
  if (savedRoutes.length >= maxSavedRoutes) {
    setTranslatedText(saveStatus, "saveRouteWarning");
  } else {
    clearTranslatedText(saveStatus);
  }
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
      "restoreTitle",
      "restoreMessage",
      "restoreButton",
      () => {
        savedCarConsumptions = {};
        try {
          localStorage.removeItem("fuelCalculatorCarConsumptions");
          localStorage.removeItem("fuelCalculatorCarConsumption");
        } catch (error) {
          setTranslatedText(carProfileStatus, "profileDeleteError", { error: error.message });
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
  clearTranslatedText(saveStatus);
  clearTranslatedText(copyStatus);

  setTimeout(() => {
    applySavedCarConsumption();
    tripForm.querySelectorAll('input[type="number"]').forEach((input) => {
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language, true);
  });
});

applyLanguage(currentLanguage);
if (languageLoadError) {
  setTranslatedText(themeStatus, "languageLoadError", { error: languageLoadError.message });
}
