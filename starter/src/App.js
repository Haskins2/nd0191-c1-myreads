import "./App.css";
import { useState, useEffect } from "react";
import SearchBooks from "./SearchBooks";
import ListBooks from "./ListBooks";
import Layout from "./Layout";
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
  // use effect takes 2 arguments, some function (the arrow function) and a dependency list (the empty array).
  // The function will run when the component mounts and whenever any of the dependencies change.
  // In this case, the dependency list is empty, so the function will only run once when the component mounts (on a refresh in this case).
  // then inside the useEffect function, we define an async function (to wait on the promise from the fetch call in the api)
  // called fetchBooks that calls the getAll method from the BooksAPI module to fetch all the books.
  // Once the books are fetched, we update the state of the books using the setBooks function.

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
        <Route element={<Layout />}>
          <Route
            path="/"
            element={<ListBooks books={books} onChangeShelf={changeShelf} />}
          />
          <Route
            path="/search"
            element={<SearchBooks onChangeShelf={changeShelf} books={books} />}
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
