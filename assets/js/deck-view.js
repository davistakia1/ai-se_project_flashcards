import { hexToString, removeColorClasses } from "./colors.js";
/**
 * Displays the deck's title and renders its cards.
 * @param {Object} deck - The deck to display.
 * @param {string} deck.name - The deck's name.
 * @param {string} deck.color - The deck's hexadecimal color.
 * @param {Array<{question: string, answer: string}>} deck.cards - The deck's cards.
 * @returns {void}
 */
export function renderDeckView(deck) {
  const deckTitle = document.querySelector("#deck-view .gallery__title");
  deckTitle.textContent = deck.name;

  const cardList = document.querySelector("#deck-view .gallery__list");
  cardList.innerHTML = "";

  const cardTemplate = document.querySelector("#card-template");
  /**
   * Creates a card element with flip and delete handlers.
   * Deleting removes the element from the page only.
   * @param {Object} cardData - The card to render.
   * @param {string} cardData.question - The card's question.
   * @param {string} cardData.answer - The card's answer.
   * @returns {HTMLElement} The card element with its event handlers attached.
   */
  function createCard(cardData) {
    const cardElement = cardTemplate.content
      .querySelector(".card")
      .cloneNode(true);
    removeColorClasses(cardElement);
    const colorName = hexToString(deck.color);
    cardElement.classList.add(`card_color_${colorName}`);
    cardElement.querySelector(".card__title").textContent = cardData.question;
    let showingQuestion = true;
    const deleteBtn = cardElement.querySelector(".card__btn_type_delete");

    const flipBtn = cardElement.querySelector(".card__btn_type_flip");
    flipBtn.addEventListener("click", () => {
      showingQuestion = !showingQuestion;
      cardElement.querySelector(".card__title").textContent = showingQuestion
        ? cardData.question
        : cardData.answer;

      if (showingQuestion) {
        cardElement.classList.remove("card_color_white");
      } else {
        cardElement.classList.add("card_color_white");
      }
    });

    deleteBtn.addEventListener("click", () => {
      cardElement.remove();
    });
    return cardElement;
  }

  deck.cards.forEach((card) => {
    cardList.append(createCard(card));
  });
}
