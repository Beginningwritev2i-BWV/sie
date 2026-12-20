
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck
} from "lucide-react";

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    alert("Login system will be connected soon.");
  };

  return (
    <main className="signin-page">
      <div className="signin-top">
        <Link to="/login" className="signin-back">
          <ArrowLeft size={18} />
          Back
        </Link>

        <Link to="/" className="signin-logo">
          <img src="/images/logo.png" alt="Shivaura Infinity" />
          <span>
            SHIVAURA <strong>INFINITY</strong>
            <small>E-COMMERCE PVT LTD</small>
          </span>
        </Link>
      </div>

      <section className="signin-main">
        <div className="signin-left">
          <span className="signin-tag">
            <ShieldCheck size={15} />
            SECURE ACCESS
          </span>

          <h1>
            Welcome
            <br />
            <span>Back.</span>
          </h1>

          <p>
            Sign in to your account and continue your journey
            with Shivaura Infinity.
          </p>

          <div className="signin-feature">
            <div className="signin-feature-icon">
              <LockKeyhole size={21} />
            </div>
            <div>
              <strong>Secure Account Access</strong>
              <small>Your account security matters to us.</small>
            </div>
          </div>
        </div>

        <div className="signin-card">
          <div className="signin-card-heading">
            <span>ACCOUNT LOGIN</span>
            <h2>Sign In</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="signin-email">Email Address</label>

            <div className="signin-input">
              <Mail size={19} />
              <input
                id="signin-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="signin-password-heading">
              <label htmlFor="signin-password">Password</label>
              <Link to="/login/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <div className="signin-input">
              <LockKeyhole size={19} />
              <input
                id="signin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="signin-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button type="submit" className="signin-submit">
              Sign In
              <ArrowRight size={19} />
            </button>
          </form>

          <div className="signin-divider">
            <span>NEW TO SHIVAURA INFINITY?</span>
          </div>

          <Link to="/login/register" className="signin-register">
            Create New Account
            <ArrowRight size={17} />
          </Link>

          <p className="signin-footer">
            By continuing, you agree to our Terms & Conditions
            and Privacy Policy.
          </p>
        </div>
      </section>

      <footer className="signin-bottom">
        <span>© {new Date().getFullYear()} SHIVAURA INFINITY E-COMMERCE PVT LTD</span>
        <span>Building Ideas. Creating Opportunities.</span>
      </footer>
    </main>
  );
}
