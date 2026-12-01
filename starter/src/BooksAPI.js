const api = "https://reactnd-books-api.udacity.com";

let token = localStorage.token;

// unique identifier for storing your bookshelf data on the backend server.
if (!token) token = localStorage.token = Math.random().toString(36).substr(-8);

const headers = {
  Accept: "application/json",
  Authorization: token,
};

export const get = async (bookId) => {
  const res = await fetch(`${api}/books/${bookId}`, { headers });
  const data = await res.json();
  return data.book;
};

export const getAll = async () => {
  const res = await fetch(`${api}/books`, { headers });
  const data = await res.json();
  return data.books;
};

export const update = async (book, shelf) => {
  const res = await fetch(`${api}/books/${book.id}`, {
    method: "PUT",
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ shelf }),
  });
  return res.json();
};

export const search = async (query, maxResults) => {
  const res = await fetch(`${api}/search`, {
    method: "POST",
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, maxResults }),
  });
  const data = await res.json();
  return data.books;
};
