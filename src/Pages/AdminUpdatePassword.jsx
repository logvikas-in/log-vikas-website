
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function AdminUpdatePassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [recoveryReady, setRecoveryReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((event) => {
        if (event === "PASSWORD_RECOVERY") {
          setRecoveryReady(true);
        }
      });

    return () => subscription.unsubscribe();
  }, []);

  async function handleUpdate(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!recoveryReady) {
      setError("Please open the latest password reset link from your email.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) throw error;

      setSuccess("Password updated successfully! Please login again.");

      await supabase.auth.signOut();

      setTimeout(() => {
        navigate("/admin/login", { replace: true });
      }, 2000);

    } catch (err) {
      setError(err.message || "Unable to update password.");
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

        <h1>Set New Password</h1>

        <p>Create a new secure password for your Admin account.</p>

        <form onSubmit={handleUpdate}>

          <label>New Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            required
            minLength={8}
          />

          <label>Confirm New Password</label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Enter password again"
            autoComplete="new-password"
            required
          />

          {error && (
            <p className="admin-login-error">{error}</p>
          )}

          {success && (
            <p className="admin-password-success">{success}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Password →"}
          </button>

        </form>

        <p style={{ marginTop: 20, textAlign: "center" }}>
          <Link to="/admin/login">← Back to Login</Link>
        </p>

      </div>

    </main>
  );
}

export default AdminUpdatePassword;
