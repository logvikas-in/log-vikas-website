
import { useState } from "react";
import emailjs from "@emailjs/browser";

function TrainingProposal() {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const details = [
      ["Full Name", data.get("fullName")],
      ["Organisation", data.get("organisation")],
      ["Work Email", data.get("email")],
      ["Phone", data.get("phone")],
      ["Training", data.get("training")],
      ["Participant Level", data.get("level")],
      ["Participants", data.get("participants")],
      ["Date and Location", data.get("dateLocation")],
      ["Training Objective", data.get("objective")],
      ["Expected Outcomes", data.get("outcomes")],
    ];

    const enquiryDetails = details
      .map(([label, value]) => `${label}: ${value || "Not provided"}`)
      .join("\n\n");

    setSending(true);
    setMessage("");

    try {
      await emailjs.send(
        "service_logvikas2027",
        "template_txj9mg4",
        {
          name: data.get("fullName"),
          email: data.get("email"),
          message: enquiryDetails,
        },
        "zY35CU7NeBEsKrrJj"
      );

      setMessage("Thank you! Your training proposal enquiry has been sent successfully.");
      form.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);
      setMessage("Sorry! Your enquiry could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="proposal-page">
      <section className="proposal-layout">

        <div className="proposal-left">

          <div className="since-label">
            <span></span>
            Since 2015
            <span></span>
          </div>

          <h1>
            Let's Build Better
            <br />
            <em>Capabilities.</em>
          </h1>

          <p className="proposal-description">
            Tell us what your organisation needs.
            We'll create a tailored training proposal.
          </p>

          <div className="proposal-steps">

            <div className="proposal-step">
              <span className="step-icon">⌕</span>
              <strong>01</strong>
              <p>Understand your needs</p>
            </div>

            <div className="proposal-step">
              <span className="step-icon">▱</span>
              <strong>02</strong>
              <p>Design the programme</p>
            </div>

            <div className="proposal-step">
              <span className="step-icon">▤</span>
              <strong>03</strong>
              <p>Share a tailored proposal</p>
            </div>

          </div>

          <div className="proposal-contact">
            <span>✉</span>
            <strong>Training enquiries</strong>
            <a href="mailto:logvikas.india@gmail.com">
              logvikas.india@gmail.com
            </a>
          </div>

        </div>

        <div className="proposal-form-card">

          <h2>Get a Training Proposal</h2>

          <p className="form-subtitle">
            Training Need Identification (TNI)
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <label>
                Full name <span className="required-star">*</span>
                <input type="text" name="fullName" placeholder="Your full name" required />
              </label>

              <label>
                Organisation <span className="required-star">*</span>
                <input type="text" name="organisation" placeholder="Organisation name" required />
              </label>

              <label>
                Work email <span className="required-star">*</span>
                <input type="email" name="email" placeholder="name@company.com" required />
              </label>

              <label>
                Phone (optional)
                <input type="tel" name="phone" placeholder="+91" />
              </label>

              <label>
                Which training are you looking for? <span className="required-star">*</span>
                <select name="training" required defaultValue="">
                  <option value="" disabled>Select training</option>
                  <option>Leadership & First-Time Managers</option>
                  <option>Retail Sales & Customer Experience</option>
                  <option>Communication & Behavioural Skills</option>
                  <option>Team Building & Experiential Learning</option>
                  <option>POSH & Workplace Readiness</option>
                  <option>HR & Organisational Consulting</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Participant level <span className="required-star">*</span>
                <select name="level" required defaultValue="">
                  <option value="" disabled>Select level</option>
                  <option>Senior Management</option>
                  <option>Middle Management</option>
                  <option>First-Time Managers</option>
                  <option>Employees / Staff</option>
                  <option>Mixed Audience</option>
                </select>
              </label>

              <label>
                Number of participants <span className="required-star">*</span>
                <input type="number" name="participants" min="1" placeholder="Number of participants" required />
              </label>

              <label>
                Preferred date & location <span className="required-star">*</span>
                <input type="text" name="dateLocation" placeholder="Date and location" required />
              </label>

            </div>

            <label className="full-field">
              What is your training objective? <span className="required-star">*</span>
              <textarea name="objective" rows="3" placeholder="Tell us about your training objectives..." required />
            </label>

            <label className="full-field">
              What outcomes do you expect? <span className="required-star">*</span>
              <textarea name="outcomes" rows="3" placeholder="Describe your expected outcomes..." required />
            </label>

            <button
              type="submit"
              className="proposal-submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Request My Proposal →"}
            </button>

            <p className="form-note">
              Your details are intended only for preparing
              your training proposal.
            </p>

            {message && (
              <p className="form-message" role="status">
                {message}
              </p>
            )}

          </form>

        </div>

      </section>
    </main>
  );
}

export default TrainingProposal;
