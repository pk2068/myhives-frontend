import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section>
      <h1>404 - Page not found</h1>

      <p>The requested page does not exist.</p>

      <Link to="/">Return to home page</Link>
    </section>
  );
}

export default NotFoundPage;