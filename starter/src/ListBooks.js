import BookShelf from "./Bookshelf";
import { Link } from "react-router-dom";

function ListBooks({ books, onChangeShelf }) {
  return (
    <div className="list-books">
      <div className="list-books-title">
        <h1>MyReads</h1>
      </div>
      <div className="list-books-content">
        <div>
          <BookShelf
            title="Currently Reading"
            books={books.filter((b) => b.shelf === "currentlyReading")}
            onChangeShelf={onChangeShelf}
          />
          <BookShelf
            title="Want to Read"
            books={books.filter((b) => b.shelf === "wantToRead")}
            onChangeShelf={onChangeShelf}
          />
          <BookShelf
            title="Read"
            books={books.filter((b) => b.shelf === "read")}
            onChangeShelf={onChangeShelf}
          />
        </div>
      </div>
      <div className="open-search">
        <Link to="/search">Add a book</Link>
      </div>
    </div>
  );
}

export default ListBooks;
