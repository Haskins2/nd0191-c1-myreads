import "./App.css";
import { useState } from "react";
import SearchBooks from "./SearchBooks";
import ListBooks from "./ListBooks";
import { books } from "./books";

function App() {
  const [showSearchPage, setShowSearchpage] = useState(false);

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
