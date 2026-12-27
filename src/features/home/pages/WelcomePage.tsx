import { Link } from "react-router";

function WelcomePage() {
  return (
    <section>
      <h1>Welcome to MyHives</h1>

      <p>
        Manage your apiaries, hives and inspections
        in one place.
      </p>

      <Link to="/login">Get started</Link>
    </section>
  );
}

export default WelcomePage;