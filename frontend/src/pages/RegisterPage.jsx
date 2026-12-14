import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

const PASSWORD_MIN = 8;

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [nume, setNume] = useState("");
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function validate() {
    if (!nume.trim()) return "The name is required.";
    if (!email.includes("@")) return "Invalid email.";
    if (parola.length < PASSWORD_MIN) {
      return `The password must have at least ${PASSWORD_MIN} characters.`;
    }
    if (parola !== confirm) return "The passwords do not match.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await register(nume.trim(), email, parola);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>Create an account</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
            type="text"
            value={nume}
            onChange={(e) => setNume(e.target.value)}
            autoComplete="name"
            data-testid="register-name"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            data-testid="register-email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={parola}
            onChange={(e) => setParola(e.target.value)}
            autoComplete="new-password"
            data-testid="register-password"
          />
        </label>
        <label>
          Confirm the password
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            data-testid="register-confirm"
          />
        </label>
        {error && (
          <p className="error" role="alert" data-testid="register-error">
            {error}
          </p>
        )}
        <button
          type="submit"
          className={`btn ${styles.submit}`}
          disabled={submitting}
          data-testid="register-submit"
        >
          {submitting ? "Creating..." : "Create account"}
        </button>
      </form>
      <p className={styles.alt}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}
