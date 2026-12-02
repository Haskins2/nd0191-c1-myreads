import { Outlet } from "react-router-dom";

// Layout route: everything here stays on screen on every page.
// <Outlet /> is the slot where the router renders the matching child route
// (ListBooks on "/", SearchBooks on "/search").
function Layout() {
  return (
    <>
      <header className="list-books-title">
        <h1>MyReads</h1>
      </header>
      <Outlet />
    </>
  );
}

export default Layout;
