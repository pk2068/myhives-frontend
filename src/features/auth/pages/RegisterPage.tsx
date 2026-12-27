import { Link } from "react-router";

function RegisterPage() {
  return (
    <section>
      <h1>Register</h1>

      <p>Register page placeholder.</p>

      <p>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </section>
  );
}

export default RegisterPage;