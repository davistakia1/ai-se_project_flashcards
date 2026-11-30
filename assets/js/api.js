const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";
const token = "01a1e6f9-4369-761d-ab89-bd6472b14a58";
const headers = {
  "Content-Type": "application/json",
  Authorization: token,
};

/**
 * Parses a successful API response or rejects with its HTTP status.
 * @param {Response} res - The response returned by fetch.
 * @returns {Promise<*>} A promise that resolves to the parsed JSON.
 */
function processResponse(res) {
  if (res.ok) {
    return res.json();
  }

  return Promise.reject(`Error: ${res.status}`);
}

/**
 * Fetches the user's decks from the API.
 * @returns {Promise<Object[]>} A promise that resolves to the decks.
 */
export function getDecks() {
  return fetch(`${baseUrl}/decks`, { headers }).then(processResponse);
}

/**
 * Deletes a deck from the server using its database ID.
 * @param {string} deckId - The database ID of the deck to delete.
 * @returns {Promise<*>} A promise that resolves to the parsed deletion response.
 */
export function deleteDeck(deckId) {
  return fetch(`${baseUrl}/decks/${deckId}`, {
    method: "DELETE",
    headers,
  }).then(processResponse);
}

/**
 * Creates a deck, then fetches the saved deck with its cards.
 * @param {Object} deckData - The data for the new deck.
 * @param {string} deckData.name - The deck's name.
 * @param {string} deckData.color - The deck's hexadecimal color.
 * @param {Array<{question: string, answer: string}>} deckData.cards - The cards.
 * @returns {Promise<Object>} A promise that resolves to the saved deck.
 */
export function addDeck({ name, color, cards }) {
  return fetch(`${baseUrl}/decks`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name, color, cards }),
  })
    .then(processResponse)
    .then((newDeck) => {
      return getDecks().then((decks) => {
        const savedDeck = decks.find((deck) => deck._id === newDeck._id);

        if (!savedDeck) {
          return Promise.reject("Could not load the newly created deck.");
        }

        return savedDeck;
      });
    });
}
