
import { useState } from "react";
import emailjs from "@emailjs/browser";

function MarketingProposal() {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const details = [
      ["Full Name", data.get("fullName")],
      ["Business Name", data.get("businessName")],
      ["Email Address", data.get("email")],
      ["Phone / WhatsApp", data.get("phone")],
      ["Service Required", data.get("service")],
      ["Current Website or Social Page", data.get("website")],
      ["Target Customer / Location", data.get("target")],
      ["Budget & Start Timeline", data.get("budget")],
      ["Business Objective", data.get("objective")],
      ["Expected Results", data.get("results")],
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

      setMessage("Thank you! Your marketing proposal enquiry has been sent successfully.");
      form.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);
      setMessage("Sorry! Your enquiry could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="marketing-proposal-page">
      <section className="marketing-proposal-layout">

        <div className="marketing-proposal-left">

          <div className="marketing-label">
            MARKETING SOLUTIONS / CONTACT
          </div>

          <h1>
            Let's turn your
            <br />
            <span>ideas into impact.</span>
          </h1>

          <p className="marketing-proposal-description">
            Tell us where your business wants to go.
            We'll help you find the right digital solution.
          </p>

          <div className="marketing-proposal-steps">

            <article>
              <strong>01</strong>
              <div>
                <h3>Understand your business</h3>
                <p>Your goals, audience and present challenges.</p>
              </div>
            </article>

            <article>
              <strong>02</strong>
              <div>
                <h3>Plan the right solution</h3>
                <p>Website, digital marketing or automation.</p>
              </div>
            </article>

            <article>
              <strong>03</strong>
              <div>
                <h3>Prepare a tailored proposal</h3>
                <p>Clear scope, deliverables and investment.</p>
              </div>
            </article>

          </div>

          <div className="marketing-contact-details">
            <small>MARKETING ENQUIRIES</small>

            <a href="mailto:logvikas.sdbu@gmail.com">
              logvikas.sdbu@gmail.com
            </a>

            <p>+91 73037 61417 | +91 99107 80580</p>
          </div>

        </div>

        <div className="marketing-form-card">

          <h2>Get a Marketing Proposal</h2>

          <p className="marketing-form-subtitle">
            Business Need Identification
          </p>

          <form onSubmit={handleSubmit}>

            <div className="marketing-form-grid">

              <label>
                Full name <span className="required-star">*</span>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                Business name <span className="required-star">*</span>
                <input
                  type="text"
                  name="businessName"
                  placeholder="Company / business"
                  required
                />
              </label>

              <label>
                Email address <span className="required-star">*</span>
                <input
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  required
                />
              </label>

              <label>
                Phone / WhatsApp <span className="required-star">*</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91"
                  required
                />
              </label>

              <label>
                Which service do you need? <span className="required-star">*</span>
                <select name="service" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>Website Designing</option>
                  <option>Digital Marketing</option>
                  <option>Social Media & SEO</option>
                  <option>Business Automation</option>
                  <option>Multiple Services</option>
                </select>
              </label>

              <label>
                Current website or social page
                <input
                  type="url"
                  name="website"
                  placeholder="Link (optional)"
                />
              </label>

              <label>
                Target customer / location <span className="required-star">*</span>
                <input
                  type="text"
                  name="target"
                  placeholder="Who do you want to reach?"
                  required
                />
              </label>

              <label>
                Budget & start timeline <span className="required-star">*</span>
                <select name="budget" required defaultValue="">
                  <option value="" disabled>
                    Select preferred range
                  </option>
                  <option>Budget to be discussed</option>
                  <option>Within 1 month</option>
                  <option>Within 2–3 months</option>
                  <option>Flexible timeline</option>
                </select>
              </label>

            </div>

            <label className="marketing-full-field">
              What is your business objective? <span className="required-star">*</span>
              <input
                type="text"
                name="objective"
                placeholder="For example: leads, local visibility, brand awareness"
                required
              />
            </label>

            <label className="marketing-full-field">
              What results are you expecting? <span className="required-star">*</span>
              <textarea
                name="results"
                rows="3"
                placeholder="Tell us what success would look like"
                required
              />
            </label>

            <button
              type="submit"
              className="marketing-form-submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Request My Proposal →"}
            </button>

            <p className="marketing-form-note">
              Proposal tailored to your requirements and approved before sending.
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

export default MarketingProposal;
