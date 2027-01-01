
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        throw loginError;
      }

      const { data: isAdmin, error: roleError } =
        await supabase.rpc("is_blog_admin");

      if (roleError || isAdmin !== true) {
        await supabase.auth.signOut();
        throw new Error("You are not authorised as a Blog Admin.");
      }

      navigate("/admin/blogs", { replace: true });

    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">

      <div className="admin-login-card">

        <div className="admin-logo">LOG VIKAS<span>.</span></div>

        <p className="admin-login-label">READ & GROW</p>

        <h1>Admin Login</h1>

        <p>Sign in to manage your knowledge hub.</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin email"
            autoComplete="username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
            required
          />

          {error && (
            <p className="admin-login-error">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Signing In..." : "Secure Login →"}
          </button>

        </form>
        <div className="admin-forgot-link">
  <Link to="/admin/forgot-password">
    Forgot Password?
  </Link>
</div>

        <small>Authorised Log Vikas Administrators Only</small>

      </div>
    </main>
  );
}

export default AdminLogin;
