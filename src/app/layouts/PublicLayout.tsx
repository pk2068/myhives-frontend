import { Link, Outlet } from "react-router";

function PublicLayout() {
  return (
    <div className="public-layout">
      <header className="public-layout__header">
        <Link to="/" className="public-layout__brand">
          MyHives
        </Link>

        <nav aria-label="Main navigation">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <main className="public-layout__content">
        <Outlet />
      </main>
    </div>
  );
}

export default PublicLayout;