const bookForm = document.getElementById("book-form");
const booksList = document.getElementById("books");
const historyList = document.getElementById("history-list");
const searchBox = document.getElementById("search-box");

let books = [];
let history = [];

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;

  const book = {
    id: Date.now(),
    title,
    author,
    category,
    addedDate: new Date().toLocaleString()
  };

  books.push(book);
  history.push(`Book "${title}" was added on ${book.addedDate}`);

  renderBooks();
  renderHistory();

  bookForm.reset();
});

searchBox.addEventListener("input", () => {
  const query = searchBox.value.toLowerCase();
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query) ||
    book.category.toLowerCase().includes(query)
  );
  renderBooks(filteredBooks);
});

function renderBooks(bookArray = books) {
  booksList.innerHTML = "";
  bookArray.forEach(book => {
    const li = document.createElement("li");
    li.textContent = `"${book.title}" by ${book.author} [${book.category}]`;
    booksList.appendChild(li);
  });
}

function renderHistory() {
  historyList.innerHTML = "";
  history.forEach(record => {
    const li = document.createElement("li");
    li.textContent = record;
    historyList.appendChild(li);
  });
}
