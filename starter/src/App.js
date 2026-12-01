import "./App.css";
import { useState, useEffect } from "react";
import SearchBooks from "./SearchBooks";
import ListBooks from "./ListBooks";
import * as BooksAPI from "./BooksAPI";
import { Routes, Route } from "react-router-dom";

function App() {
  const [books, setBooks] = useState([]);
  useEffect(() => {
    const fetchBooks = async () => {
      const allBooks = await BooksAPI.getAll();
      setBooks(allBooks);
    };
    fetchBooks();
  }, []);

  async function changeShelf(book, shelf) {
    await BooksAPI.update(book, shelf);
    setBooks((prev) => {
      const others = prev.filter((b) => b.id !== book.id);
      return shelf === "none" ? others : [...others, { ...book, shelf }];
    });
  }

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={<ListBooks books={books} onChangeShelf={changeShelf} />}
        />
        <Route
          path="/search"
          element={<SearchBooks onChangeShelf={changeShelf} books={books} />}
        />
      </Routes>
    </div>
  );
}

export default App;
