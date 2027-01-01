
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Link } from "react-router-dom";
import "./LetsTalk.css";

function LetsTalk() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setNotice("");

    try {
      await emailjs.send(
        "service_logvikas2027",
        "template_txj9mg4",
        form,
        "zY35CU7NeBEsKrrJj"
      );

      setNotice("Thank you! Your enquiry has been sent successfully.");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setNotice("Message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="lets-talk-page">

      {/* HERO SECTION */}
      <section className="lets-talk-hero">

        <div className="since-label">
          <span></span>
          LET'S CONNECT
          <span></span>
        </div>

        <h1>
          Let's Build Something.
          <br />
          <em>Great Together.</em>
        </h1>

        <p className="lets-talk-subtitle">
          Tell us what you want to achieve.
          Let's find the right way to move your business forward.
        </p>

        {/* SERVICE CARDS */}
        <div className="lets-talk-routes">

          {/* TRAINING CARD */}
          <article className="lets-talk-route training-card">

            <div className="lets-talk-image">
              <img
                src="/images/training.jpg"
                alt="Training and Consulting"
              />
            </div>

            <div className="lets-talk-route-content">
              <span className="route-number">
                01 / PEOPLE DEVELOPMENT
              </span>

              <h2>Training & Consulting</h2>

              <p>
                Build capabilities. Transform performance.
              </p>

              <Link
                to="/training"
                className="lets-talk-route-button"
              >
                Explore Training ↗
              </Link>
            </div>

          </article>

          {/* MARKETING LAPTOP CARD */}
          <article className="lets-talk-route marketing-laptop-card">

            <div className="laptop-scene">

              <div className="laptop-screen">
                <div className="laptop-screen-inner">
                  <img
                    src="/images/Digital_Marketing_New.png"
                    alt="Digital Marketing Solutions"
                  />
                </div>
              </div>

              <div className="laptop-base"></div>

              <div className="laptop-table"></div>

            </div>

            <div className="lets-talk-route-content">
              <span className="route-number">
                02 / BUSINESS GROWTH
              </span>

              <h2>Marketing Solutions</h2>

              <p>
                Build your presence. Grow your business.
              </p>

              <Link
                to="/marketing"
                className="lets-talk-route-button"
              >
                Explore Marketing ↗
              </Link>
            </div>

          </article>

        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="lets-talk-contact">

        <div className="contact-intro">

          <span className="route-number">
            START A CONVERSATION
          </span>

          <h2>
            Have a Project
            <br />
            <em>in Mind?</em>
          </h2>

          <p>
            Share your requirements with us.
            Our team will connect with you to understand
            how we can help your business grow.
          </p>

          <div className="contact-highlight">
            <span>LOG VIKAS</span>
            <p>People. Performance. Progress.</p>
          </div>

        </div>

        <form
          className="lets-talk-form"
          onSubmit={handleSubmit}
        >

          <label htmlFor="talk-name">
            Your Name
          </label>

          <input
            id="talk-name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="talk-email">
            Email Address
          </label>

          <input
            id="talk-email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="talk-message">
            How can we help you?
          </label>

          <textarea
            id="talk-message"
            name="message"
            placeholder="Tell us about your requirements..."
            value={form.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={sending}
          >
            {sending ? "Sending..." : "Send Enquiry ↗"}
          </button>

          {notice && (
            <p className="lets-talk-notice">
              {notice}
            </p>
          )}

        </form>
      </section>

      {/* FOOTER TAGLINE */}
      <div className="lets-talk-tagline">
        <span></span>
        People. Performance. Progress.
        <span></span>
      </div>

    </main>
  );
}

export default LetsTalk;
