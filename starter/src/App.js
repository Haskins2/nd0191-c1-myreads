import "./App.css";
import { useState } from "react";
import { useEffect } from "react";
import SearchBooks from "./SearchBooks";
import ListBooks from "./ListBooks";
// import { books } from "./books";
import * as BooksAPI from "./BooksAPI";
import { Routes, Route } from "react-router-dom";

function App() {
  const [showSearchPage, setShowSearchpage] = useState(false);
  const [books, setBooks] = useState([]);
  useEffect(() => {
    BooksAPI.getAll().then((books) => {
      setBooks(books);
    });
  }, []);

  // function changeShelf(book, shelf) {
  //   BooksAPI.update(book, shelf).then(() => {
  //     setBooks(
  //       books.map((prev) => {
  //         if (prev.id === book.id) {
  //           return { ...prev, shelf };
  //         }
  //         return prev;
  //       }),
  //     );
  //   });
  // }

  function changeShelf(book, shelf) {
    BooksAPI.update(book, shelf).then(() => {
      setBooks((prev) =>
        prev.map((b) => (b.id === book.id ? { ...b, shelf } : b)),
      );
    });
  }

  // return (
  //   <div className="app">
  //     {showSearchPage ? (
  //       <SearchBooks onClose={() => setShowSearchpage(false)} />
  //     ) : (
  //       <ListBooks
  //         books={books}
  //         onChangeShelf={changeShelf}
  //         onOpenSearch={() => setShowSearchpage(true)}
  //       />
  //     )}
  //   </div>
  // );

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={<ListBooks books={books} onChangeShelf={changeShelf} />}
        />
        <Route path="/search" element={<SearchBooks />} />
      </Routes>
    </div>
  );
}

export default App;
