import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import * as BooksAPI from "./BooksAPI";
import Book from "./Book";

function SearchBooks() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    let ignore = false;

    if (!query.trim()) {
      setResults([]);
      return;
    }

    BooksAPI.search(query, 20).then((books) => {
      if (ignore) return;
      setResults(Array.isArray(books) ? books : []);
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
          {results.map((book) => (
            <li key={book.id}>
              <Book book={book} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default SearchBooks;
