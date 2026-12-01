import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import * as BooksAPI from "./BooksAPI";
import Book from "./Book";

function SearchBooks({ onChangeShelf, books = [] }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    let ignore = false;

    if (!query.trim()) {
      setResults([]);
      return;
    }

    BooksAPI.search(query, 20).then((data) => {
      if (ignore) return;
      setResults(Array.isArray(data) ? data : []);
    });

    return () => {
      ignore = true;
    };
  }, [query]);

  return (
    <div className="search-books">
      <div className="search-books-bar">
        <Link to="/" className="close-search">
          Close
        </Link>
        <div className="search-books-input-wrapper">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, or ISBN"
          />
        </div>
      </div>
      <div className="search-books-results">
        <ol className="books-grid">
          <ol className="books-grid">
            {results.map((result) => {
              const match = books.find((b) => b.id === result.id);
              const book = { ...result, shelf: match ? match.shelf : "none" };
              return (
                <li key={book.id}>
                  <Book book={book} onChangeShelf={onChangeShelf} />
                </li>
              );
            })}
          </ol>
        </ol>
      </div>
    </div>
  );
}

export default SearchBooks;
