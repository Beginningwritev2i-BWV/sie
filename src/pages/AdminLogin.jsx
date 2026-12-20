
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LockKeyhole,
  User,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowLeft
} from "lucide-react";

import { supabase } from "../lib/supabase";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const enteredAdminId = adminId.trim();

    if (!enteredAdminId || !password) {
      setError("Please enter your Admin ID and Password.");
      return;
    }

    setLoading(true);

    try {
      // Admin login through Supabase Edge Function
      const { data, error: functionError } =
        await supabase.functions.invoke("admin-login", {
          body: {
            adminId: enteredAdminId,
            password: password
          }
        });

      if (functionError) {
        console.error("Edge Function Error:", functionError);

        let details = functionError.message;

        try {
          const response = functionError.context;

          if (response && typeof response.json === "function") {
            const errorData = await response.json();
            details = errorData.error || details;
          }
        } catch {
          // Keep original error message
        }

        throw new Error(details || "Admin login request failed.");
      }

      if (!data) {
        throw new Error("No response received from authentication server.");
      }

      if (data.error) {
        throw new Error(data.error);
      }

      if (!data.access_token || !data.refresh_token) {
        throw new Error("Authentication session was not generated.");
      }

      // Save authenticated Supabase session
      const { data: sessionData, error: sessionError } =
        await supabase.auth.setSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token
        });

      if (sessionError) {
        throw sessionError;
      }

      if (!sessionData.user) {
        throw new Error("Admin user verification failed.");
      }

      // Verify admin account again using authenticated session
      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("admin_id, is_active")
        .eq("user_id", sessionData.user.id)
        .maybeSingle();

      if (
        adminError ||
        !admin ||
        !admin.is_active ||
        admin.admin_id !== enteredAdminId
      ) {
        await supabase.auth.signOut();
        throw new Error("You are not authorized to access this dashboard.");
      }

      sessionStorage.setItem("sai_admin_logged_in", "true");
      sessionStorage.setItem("sai_admin_id", admin.admin_id);

      navigate("/admin-dashboard", { replace: true });

    } catch (err) {
      console.error("Admin Login Error:", err);

      setError(
        err.message || "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">

      <div className="admin-login-top">
        <Link to="/" className="admin-back-link">
          <ArrowLeft size={16} />
          Back to Website
        </Link>
      </div>

      <section className="admin-login-card">

        <div className="admin-login-logo">
          <img
            src="/images/logo.png"
            alt="Shivaura Infinity"
          />
        </div>

        <div className="admin-login-heading">

          <span className="admin-login-eyebrow">
            <ShieldCheck size={14} />
            SECURE ADMIN PORTAL
          </span>

          <h1>Welcome Back</h1>

          <p>
            Sign in to access the SHIV AURA INFINITY
            administration dashboard.
          </p>

        </div>

        <form onSubmit={handleLogin}>

          <label htmlFor="admin-id">
            Admin ID
          </label>

          <div className="admin-input-wrap">

            <User size={17} />

            <input
              id="admin-id"
              type="text"
              placeholder="Enter your Admin ID"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              autoComplete="username"
              required
            />

          </div>

          <label htmlFor="admin-password">
            Password
          </label>

          <div className="admin-input-wrap">

            <LockKeyhole size={17} />

            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="admin-eye-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword
                ? <EyeOff size={17} />
                : <Eye size={17} />
              }
            </button>

          </div>

          {error && (
            <div className="admin-login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : "Secure Admin Login"
            }
          </button>

        </form>

        <div className="admin-login-security">

          <ShieldCheck size={17} />

          <span>
            Restricted access. Only authorized administrators can enter.
          </span>

        </div>

      </section>

      <p className="admin-login-footer">
        © {new Date().getFullYear()} SHIVAURA INFINITY E-COMMERCE PVT LTD.
      </p>

    </main>
  );
}
