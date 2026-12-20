
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Building2
} from "lucide-react";

import { supabase } from "../lib/supabase";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const { error: submitError } = await supabase
        .from("contact_messages")
        .insert([
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim()
          }
        ]);

      if (submitError) {
        throw submitError;
      }

      setSuccess(
        "Thank you! Your message has been submitted successfully. Our team will contact you soon."
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });

    } catch (err) {
      console.error("Contact form error:", err);
      setError(
        "Your message could not be submitted. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            <span></span> GET IN TOUCH
          </span>

          <h1>
            Let's Start a
            <br />
            <span>Conversation.</span>
          </h1>

          <p>
            Have a question, business enquiry or partnership idea?
            We would love to hear from you.
            Connect with SHIV AURA INFINITY.
          </p>

          <a href="#contact-form" className="contact-hero-btn">
            Send an Enquiry
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="contact-hero-side">
          <div className="contact-hero-circle">
            <Building2 size={75} strokeWidth={1} />
            <span>SHIV AURA INFINITY</span>
            <small>Building Ideas. Creating Opportunities.</small>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-info-section">

        <div className="contact-section-heading">
          <span>WE ARE HERE TO HELP</span>
          <h2>Connect With Our Team</h2>
          <p>
            Choose your preferred way to get in touch with us.
          </p>
        </div>

        <div className="contact-info-grid">

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <Mail />
            </div>
            <h3>Email Us</h3>
            <p>Send us your questions and enquiries.</p>
            <a href="mailto:info@shivaura.com">
              Email Our Team <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <Phone />
            </div>
            <h3>Call Us</h3>
            <p>Connect with our team for assistance.</p>
            <span>Contact details coming soon</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <MapPin />
            </div>
            <h3>Our Location</h3>
            <p>Our company was founded in Dehradun, India.</p>
            <span>Dehradun, Uttarakhand, India</span>
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section" id="contact-form">

        <div className="contact-form-left">
          <span className="contact-eyebrow">
            CONTACT OUR TEAM
          </span>

          <h2>
            Tell Us What
            <br />
            <span>You're Looking For.</span>
          </h2>

          <p>
            Whether it's a general enquiry, career opportunity,
            business collaboration or feedback, send us a message.
            Our team will review your enquiry.
          </p>

          <div className="contact-form-note">
            <CheckCircle2 size={21} />
            <span>
              Your enquiry will be securely submitted to our
              contact database.
            </span>
          </div>
        </div>

        <div className="contact-form-card">

          <h3>Send Us a Message</h3>
          <p>Fill in the details below.</p>

          <form onSubmit={handleSubmit}>

            <div className="contact-input-row">
              <div className="contact-field">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-field">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={255}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="contact-input-row">
              <div className="contact-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                />
              </div>

              <div className="contact-field">
                <label>Subject *</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  minLength={2}
                  maxLength={150}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label>Your Message *</label>
              <textarea
                name="message"
                placeholder="Write your message here..."
                rows="6"
                value={formData.message}
                onChange={handleChange}
                minLength={10}
                maxLength={5000}
                required
              />
            </div>

            {success && (
              <div className="contact-success">
                <CheckCircle2 size={20} />
                {success}
              </div>
            )}

            {error && (
              <div className="contact-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Message"}
              {!loading && <Send size={18} />}
            </button>

            <small className="contact-privacy">
              Your information will be used to respond to your enquiry.
            </small>

          </form>
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="contact-bottom">
        <span>SHIV AURA INFINITY</span>
        <h2>Building Relationships. Creating Opportunities.</h2>
        <p>
          We believe every meaningful connection begins with a conversation.
        </p>
      </section>

    </main>
  );
}
