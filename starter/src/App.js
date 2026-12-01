import "./App.css";
import { useState } from "react";
import { useEffect } from "react";
import SearchBooks from "./SearchBooks";
import ListBooks from "./ListBooks";
// import { books } from "./books";
import * as BooksAPI from "./BooksAPI";

function App() {
  const [showSearchPage, setShowSearchpage] = useState(false);
  const [books, setBooks] = useState([]);
  useEffect(() => {
    BooksAPI.getAll().then((books) => {
      setBooks(books);
    });
  }, []);

  return (
    <div className="app">
      {showSearchPage ? (
        <SearchBooks onClose={() => setShowSearchpage(false)} />
      ) : (
        <ListBooks books={books} onOpenSearch={() => setShowSearchpage(true)} />
      )}
    </div>
  );
}

export default App;
