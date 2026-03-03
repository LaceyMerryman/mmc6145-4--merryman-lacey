// TODO: Load/parse 'favoriteBooks' from localStorage
let favoriteBooksFromStorage = [];

if (typeof localStorage !== "undefined" && localStorage.getItem) {
    try {
        const stored = localStorage.getItem("favoriteBooks");
        favoriteBooksFromStorage = stored ? JSON.parse(stored) : [];
    } catch (err) {
        favoriteBooksFromStorage = [];
    }
}

// TODO: Export initial state object as default
const initialState = {
    bookSearchResults: [],
    favoriteBooks: favoriteBooksFromStorage
};

// initial state should have keys bookSearchResults and favoriteBooks
// bookSearchResults should be an empty array
// favoriteBooks should be the value from localStorage or an empty array if localStorage value is falsy

export default initialState