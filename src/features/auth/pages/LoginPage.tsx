import { Link } from "react-router";

function LoginPage() {
  return (
    <section>
      <h1>Login</h1>

      <p>Login page placeholder.</p>

      <p>
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
    </section>
  );
}

export default LoginPage;