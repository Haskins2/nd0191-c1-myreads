# MyReads: A Book Tracking App

MyReads is a React single-page app for organising books onto three shelves: **Currently Reading**, **Want to Read** and **Read**. You can move books between shelves, search a catalogue for new books and add them to a shelf. Your shelves are saved on Udacity's books API, so they persist across page refreshes.

This project is the final assessment for Udacity's React Fundamentals course, built from the provided starter template.

## Features

- **Main page (`/`)** loads your books from the backend with `BooksAPI.getAll` and shows them on three shelves.
- **Shelf changer:** each book has a dropdown showing its current shelf. Choosing another shelf moves it (saved with `BooksAPI.update`). Choosing **None** removes it from your shelves.
- **Search page (`/search`)** queries `BooksAPI.search` as you type:
  - An empty query shows no results.
  - Queries the backend doesn't recognise show no results, rather than stale ones.
  - Out-of-order responses are ignored, so results always match the latest query.
  - Books already on a shelf show that shelf in their dropdown; all others show **None**.
  - Adding a book from search puts it straight onto the main page.
- **Routing** with React Router: the main page links to `/search` and the search page links back to `/`. The browser back button and direct links both work.
- Books without a cover image or authors are displayed safely.

## Getting started

You'll need [Node.js](https://nodejs.org/) and npm.

```bash
cd starter
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

## Component structure

![Component tree](tree.png)

`App` owns the list of shelved books and the `changeShelf` function. It passes them down as props, and `Book` calls `onChangeShelf` when its dropdown changes. `SearchBooks` keeps its own `query` and `results` state and works out each result's shelf from the books passed in from `App`.

## File structure

```bash
starter/
├── package.json
├── public/
│   ├── favicon.ico
│   └── index.html
└── src/
    ├── index.js        # Renders <App /> inside React Router's BrowserRouter
    ├── App.js          # Holds the books state, changeShelf, and the "/" and "/search" routes
    ├── ListBooks.js    # Main page: title, three shelves, link to search
    ├── Bookshelf.js    # One shelf: a title and a grid of books
    ├── Book.js         # One book: cover, title, authors and shelf dropdown
    ├── SearchBooks.js  # Search page: controlled input, search results, link back home
    ├── BooksAPI.js     # Client for Udacity's books backend (getAll, get, update, search)
    ├── App.css         # App styles
    ├── index.css       # Global styles
    └── icons/          # SVG icons used by the CSS
```

## Backend API

[`BooksAPI.js`](starter/src/BooksAPI.js) talks to Udacity's backend at `https://reactnd-books-api.udacity.com`. A random token is stored in your browser's `localStorage`, and the server keeps your shelves under that token, so each browser has its own shelves.

| Method | Purpose |
| --- | --- |
| `getAll()` | Returns all books on your shelves |
| `update(book, shelf)` | Moves a book to `"currentlyReading"`, `"wantToRead"`, `"read"` or `"none"` |
| `search(query, maxResults)` | Returns up to `maxResults` matching books (without shelf info) |
| `get(bookId)` | Returns a single book |

## Search terms

The backend only responds to a fixed list of search terms. Examples include `React`, `Programming`, `Poetry`, `Art` and `Fitness`. Any other term returns no results.

## Built with

- [React](https://reactjs.org/) 17, bootstrapped with [Create React App](https://github.com/facebook/create-react-app)
- [React Router](https://reactrouter.com/) v6
