
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  LockKeyhole,
  UserPlus
} from "lucide-react";


export default function LandingPage() {
  return (
    <main className="auth-landing">

      {/* HEADER */}
      <header className="auth-header">

        <Link to="/" className="auth-logo">
          <img
            src="/images/logo.png"
            alt="Shivaura Infinity Logo"
          />

          <div>
            SHIVAURA <strong>INFINITY</strong>
            <small>E-COMMERCE PVT LTD</small>
          </div>
        </Link>

        <Link to="/" className="auth-back">
          Back to Website
          <ArrowUpRight size={17} />
        </Link>

      </header>

      {/* MAIN CONTENT */}
      <section className="auth-content">

        {/* INTRO */}
        <div className="auth-intro">

          <span className="auth-eyebrow">
            WELCOME TO SHIVAURA INFINITY
          </span>

          <h1>
            Your journey.
            <span>Your possibilities.</span>
          </h1>

          <p>
            Access your account or create a new identity to become
            a part of the Shivaura Infinity ecosystem.
          </p>

        </div>

        {/* OPTIONS */}
        <div className="auth-options">

          {/* LOGIN CARD */}
          <Link to="/login/signin" className="auth-option">

            <div className="auth-option-icon">
              <LockKeyhole size={28} />
            </div>

            <span className="auth-option-label">
              ALREADY A MEMBER?
            </span>

            <h2>Login</h2>

            <p>
              Welcome back! Login to your account and continue
              where you left off.
            </p>

            <div className="auth-option-bottom">
              <span>Continue to Login</span>
              <ArrowRight size={20} />
            </div>

          </Link>

          {/* CREATE ID CARD */}
          <Link
            to="/login/register"
            className="auth-option featured"
          >

            <div className="auth-option-icon">
              <UserPlus size={28} />
            </div>

            <span className="auth-option-label">
              NEW TO SHIVAURA?
            </span>

            <h2>Create ID</h2>

            <p>
              Create your account and get started with
              Shivaura Infinity.
            </p>

            <div className="auth-option-bottom">
              <span>Create Your Account</span>
              <ArrowRight size={20} />
            </div>

          </Link>

        </div>

        {/* FOOTER */}
        <div className="auth-footer">
          <span>SECURE ACCESS</span>
          <span>·</span>
          <span>
            SHIVAURA INFINITY E-COMMERCE PVT LTD
          </span>
        </div>

      </section>

      {/* BACKGROUND WATERMARK */}
      <div className="auth-watermark">
        SHIVAURA
      </div>

    </main>
  );
}
