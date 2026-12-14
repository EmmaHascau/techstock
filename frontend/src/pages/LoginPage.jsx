import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from;
  const destination = from ? `${from.pathname}${from.search ?? ""}` : "/";

  if (user) return <Navigate to={destination} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !parola) {
      setError("Fill in the email and the password.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await login(email, parola);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>Log in</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            data-testid="login-email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={parola}
            onChange={(e) => setParola(e.target.value)}
            autoComplete="current-password"
            data-testid="login-password"
          />
        </label>
        {error && (
          <p className="error" role="alert" data-testid="login-error">
            {error}
          </p>
        )}
        <button
          type="submit"
          className={`btn ${styles.submit}`}
          disabled={submitting}
          data-testid="login-submit"
        >
          {submitting ? "Checking..." : "Log in"}
        </button>
      </form>
      <p className={styles.alt}>
        No account yet? <Link to="/register">Create one</Link>
      </p>
      <p className={styles.demo}>Demo account: ana@techstock.local / parola123</p>
    </section>
  );
}
