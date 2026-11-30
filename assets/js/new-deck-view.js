import { addDeck } from "./api.js";
import { fetchedDecks } from "./decks.js";

const newDeckForm = document.querySelector("#new-deck-form");
const submitBtn = newDeckForm.querySelector(".new-deck-view__submit-btn");
const textarea = newDeckForm.querySelector(".new-deck-view__textarea");
/**
 * Enables the new-deck form's submit button.
 * @returns {void}
 */
export function disableSubmitBtn() {
  submitBtn.disabled = false;
}
/**
 * Converts a six-digit hexadecimal color to lowercase with a leading "#".
 * Uses the default green for empty or invalid color strings.
 * @param {string} value - The color string to normalize.
 * @returns {string} The normalized color or "#64d583".
 */
function normalizeColor(value) {
  if (!value) {
    return "#64d583";
  }

  const hex = value.replace(/^#/, "");

  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return "#64d583";
  }

  return `#${hex.toLowerCase()}`;
}
/**
 * Displays an error message in the error modal.
 * @param {string|Error} message - The error message or error object to display.
 * @returns {void}
 */
export function showError(message) {
  errorMessage.textContent = message;
  errorModal.classList.add("modal_visible");
}
/**
 * Checks whether a deck name is a string between 2 and 80 characters.
 * @param {*} name - The value to validate.
 * @returns {string|null} The valid name, or null if validation fails.
 */
function validateName(name) {
  if (typeof name !== "string" || name.length < 2 || name.length > 80) {
    return null;
  }

  return name;
}
/**
 * Parses a JSON string, returning null if parsing fails.
 * @param {string} jsonString - The JSON text to parse.
 * @returns {*} The parsed value, or null if parsing fails.
 */
function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}
/**
 * Prevents the default form submission and validates the deck input.
 * Starts an API request to create the deck, then caches it and opens its view.
 * Displays validation and API errors in the error modal.
 * @param {SubmitEvent} e - The form submission event.
 * @returns {void}
 */
function handleNewDeckSubmit(e) {
  e.preventDefault();

  const formData = new FormData(newDeckForm);
  const inputValues = Object.fromEntries(formData);

  const jsonData = parseJSON(inputValues["deck-json"]);

  if (jsonData === null) {
    showError("Invalid JSON. Please check the syntax and try again.");
    return;
  }

  if (validateName(jsonData.name) === null) {
    showError("The deck name must be a string between 2 and 80 characters.");
    return;
  }

  if (!Array.isArray(jsonData.cards)) {
    showError('The deck must contain a "cards" field that is an array.');
    return;
  }

  const colorValue = normalizeColor(inputValues.color);

  if (
    typeof jsonData.color === "string" &&
    jsonData.color.toLowerCase() !== colorValue
  ) {
    showError(
      "The color in your JSON must match the color selected in the color picker.",
    );
    return;
  }
  addDeck({
    name: jsonData.name,
    color: document.querySelector('#new-deck-form input[name="color"]:checked')
      .value,
    cards: jsonData.cards,
  })
    .then((newDeck) => {
      fetchedDecks.push(newDeck);
      window.location.hash = "deck/" + newDeck._id;
    })
    .catch(showError);
}

newDeckForm.addEventListener("submit", handleNewDeckSubmit);

const errorModal = document.querySelector("#error-modal");
const errorCloseBtn = errorModal.querySelector(".modal__close");
const errorMessage = errorModal.querySelector(".modal__error");

errorCloseBtn.addEventListener("click", function () {
  errorModal.classList.remove("modal_visible");
});
