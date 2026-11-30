import { fetchedDecks, getDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";
import { disableSubmitBtn } from "./new-deck-view.js";
import { getDecks, deleteDeck } from "./api.js";
import { showError } from "./new-deck-view.js";

const page = document.querySelector(".page");
const mobileBar = document.querySelector(".mobile-bar");

const homeSection = document.querySelector("#home");
const aboutSection = document.querySelector("#about");
const notFoundSection = document.querySelector("#not-found");
const carouselSection = document.querySelector(".carousel");

const deckSection = document.querySelector("#deck-view");
const deckPracticeButton = document.querySelector(
  "#deck-view .gallery__practice-btn",
);

const mainContent = document.querySelector(".page__main-content");
const deckTemplate = document.querySelector("#deck-template");
const deckList = document.querySelector("#home .gallery__list");
/**
 * Creates a deck preview with its title, card count, color, and link.
 * Attaches a handler that deletes the deck from the server, cache, and page.
 * @param {Object} item - The deck to display.
 * @param {string} item._id - The deck's database ID.
 * @param {string} item.name - The deck's name.
 * @param {string} item.color - The deck's hexadecimal color.
 * @param {Object[]} item.cards - The deck's cards.
 * @returns {HTMLElement} The deck preview element.
 */
function createDeckEl(item) {
  const deckElement = deckTemplate.content
    .querySelector(".card")
    .cloneNode(true);

  const deckLink = deckElement.querySelector(".card__link");
  deckLink.href = `#deck/${item._id}`;
  // Set the deck title

  deckElement.querySelector(".card__title").textContent = item.name;

  // Set the card count
  deckElement.querySelector(".card__count").textContent =
    `${item.cards.length} cards`;

  // Set the deck color
  const colorName = hexToString(item.color);

  deckElement.classList.remove("card_color_green");
  deckElement.classList.add(`card_color_${colorName}`);

  // Delete button
  const deleteBtn = deckElement.querySelector(".card__btn_type_delete");

  deleteBtn.addEventListener("click", () => {
    deleteDeck(item._id)
      .then(() => {
        const index = fetchedDecks.findIndex((deck) => deck._id === item._id);
        if (index !== -1) {
          fetchedDecks.splice(index, 1);
        }
        deckElement.remove();
      })
      .catch(showError);
  });

  return deckElement;
}
/**
 * Creates a deck preview, stores its ID on the element,
 * and inserts it at the beginning of the home deck list.
 * @param {Object} item - The deck to render.
 * @param {string} item._id - The deck's database ID.
 * @param {string} item.name - The deck's name.
 * @param {string} item.color - The deck's hexadecimal color.
 * @param {Object[]} item.cards - The deck's cards.
 * @returns {void}
 */
function renderDeckEl(item) {
  const deckElement = createDeckEl(item);
  deckElement.dataset.deckId = item._id;
  deckList.prepend(deckElement);
}
/**
 * Hides all view sections, then shows the selected section.
 * @param {HTMLElement} currentSection - The section to show.
 * @param {string} display - The CSS display value, such as "block" or "flex".
 * @returns {void}
 */
function showView(currentSection, display) {
  homeSection.style.display = "none";
  notFoundSection.style.display = "none";
  carouselSection.style.display = "none";
  deckSection.style.display = "none";
  newDeckSection.style.display = "none";
  aboutSection.style.display = "none";

  currentSection.style.display = display;
}

const newDeckSection = document.querySelector("#new-deck-view");
/**
 * Displays the view matching the current URL hash and updates its layout.
 * Uses cached decks for home, deck, and practice views.
 * Shows the not-found view for unknown routes or missing decks.
 * @returns {void}
 */
function renderCurrentView() {
  const hash = window.location.hash || "#home";

  mobileBar.style.display = hash === "#home" ? "" : "none";

  if (hash === "#home") {
    deckList.querySelectorAll("[data-deck-id]").forEach((deckElement) => {
      deckElement.remove();
    });

    fetchedDecks.forEach(renderDeckEl);

    showView(homeSection, "block");
    mainContent.classList.remove("page__main-content_location_carousel");
    page.classList.remove("page_no-mobile-bar");
  } else if (hash === "#about") {
    showView(aboutSection, "block");
    mainContent.classList.remove("page__main-content_location_carousel");
    page.classList.add("page_no-mobile-bar");
  } else if (hash === "#new-deck-view" || hash === "#new-deck") {
    newDeckSection.hidden = false;
    showView(newDeckSection, "block");
    disableSubmitBtn();

    mainContent.classList.remove("page__main-content_location_carousel");
    page.classList.add("page_no-mobile-bar");
  } else if (hash.startsWith("#carousel/")) {
    const currentDeckID = hash.split("/")[1];
    const currentDeck = getDeckByID(currentDeckID);

    if (!currentDeck) {
      showView(notFoundSection, "flex");
      mainContent.classList.remove("page__main-content_location_carousel");
      page.classList.add("page_no-mobile-bar");
      return;
    }

    renderCarouselView(currentDeck);

    showView(carouselSection, "flex");
    mainContent.classList.add("page__main-content_location_carousel");
    page.classList.add("page_no-mobile-bar");
  } else if (hash.startsWith("#deck/")) {
    const currentDeckID = hash.split("/")[1];
    const currentDeck = getDeckByID(currentDeckID);

    if (!currentDeck) {
      showView(notFoundSection, "flex");
      mainContent.classList.remove("page__main-content_location_carousel");
      page.classList.add("page_no-mobile-bar");
      return;
    }

    renderDeckView(currentDeck);
    page.classList.remove("page_no-mobile-bar");

    deckPracticeButton.onclick = () => {
      window.location.hash = `#carousel/${currentDeck._id}`;
    };

    showView(deckSection, "block");
  } else {
    showView(notFoundSection, "flex");
    mainContent.classList.remove("page__main-content_location_carousel");
    page.classList.add("page_no-mobile-bar");
  }
}

window.addEventListener("hashchange", renderCurrentView);

document.addEventListener("DOMContentLoaded", () => {
  getDecks()
    .then((decks) => {
      fetchedDecks.push(...decks);
      decks.forEach(renderDeckEl);
    })
    .catch(showError)
    .finally(() => {
      renderCurrentView();
    });
});

const newDeckButton = document.querySelector("#home .gallery__new-card-btn");

newDeckButton.addEventListener("click", () => {
  window.location.hash = "#new-deck-view";
});
