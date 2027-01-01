
import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function ForgotPassword() {
  const [email, setEmail] = useState("logvikas.sdbu@gmail.com");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/admin/update-password`,
        }
      );

      if (error) throw error;

      setMessage(
        "Password reset request submitted. Check your email for the reset link."
      );
    } catch (err) {
      setError(err.message || "Unable to request password reset.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-logo">
          LOG VIKAS<span>.</span>
        </div>

        <p className="admin-login-label">READ & GROW</p>

        <h1>Forgot Password?</h1>

        <p>Enter your Admin Email to request a password reset.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {message && (
            <p style={{ color: "green" }}>{message}</p>
          )}

          {error && (
            <p className="admin-login-error">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link →"}
          </button>
        </form>

        <p style={{ marginTop: 20 }}>
          <Link to="/admin/login">← Back to Login</Link>
        </p>

      </div>
    </main>
  );
}

export default ForgotPassword;
