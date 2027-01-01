
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { Link, useLocation } from "react-router-dom";
import "./ChatAssistant.css";

function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHuman, setShowHuman] = useState(false);
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");
const [notice, setNotice] = useState("");
const [sending, setSending] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/lets-talk") {
      setIsOpen(true);
    }
  }, [location.pathname]);

  async function handleSubmit(event) {
  event.preventDefault();

  if (!name.trim() || !email.trim() || !message.trim()) {
    setNotice("Please fill in all details.");
    return;
  }

  setSending(true);
  setNotice("");

  try {
    await emailjs.send(
      "service_logvikas2027",
      "template_txj9mg4",
      {
        name: name,
        email: email,
        message: message,
      },
      "zY35CU7NeBEsKrrJj"
    );

    setNotice("Thank you! Your enquiry has been sent successfully.");
    setName("");
    setEmail("");
    setMessage("");
  } catch (error) {
    console.error("Email error:", error);
    setNotice("Sorry, your message could not be sent. Please try again.");
  }
   setNotice("Thank you! Your enquiry has been sent successfully.");
}

  return (
    <div className="chat-assistant">

      {isOpen && (
        <div className="chat-window">

     

          <div className="chat-body">

         <div className="chat-welcome">
  <img
    src="/images/assistant-avatar.webp"
    alt="Log Vikas Virtual Assistant"
  />

  <div className="chat-welcome-text">
    <strong>Log Vikas</strong>
    <span>Virtual Assistant</span>
  </div>
</div>

            <div className="chat-message-bubble">
              <strong>Hello! Welcome to Log Vikas.</strong>
              <p>How can we help you today?</p>
            </div>

            <p className="chat-choice-label">
              PLEASE SELECT AN OPTION
            </p>

            <Link
              to="/training"
              className="chat-option"
              onClick={() => setIsOpen(false)}
            >
              <span className="chat-option-icon">01</span>
              <span className="chat-option-text">
                <strong>Training & Consulting</strong>
                <small>Learning, people & performance</small>
              </span>
              <b>→</b>
            </Link>

            <Link
              to="/marketing"
              className="chat-option"
              onClick={() => setIsOpen(false)}
            >
              <span className="chat-option-icon">02</span>
              <span className="chat-option-text">
                <strong>Marketing Solutions</strong>
                <small>Digital growth & business solutions</small>
              </span>
              <b>→</b>
            </Link>

            <button
              className="chat-option human-option"
              onClick={() => setShowHuman(!showHuman)}
            >
              <span className="chat-option-icon">03</span>
              <span className="chat-option-text">
                <strong>Talk to a Human</strong>
                <small>Connect with our team</small>
              </span>
              <b>→</b>
            </button>

            {showHuman && (
              <div className="human-contact">
                <strong>Connect with our team</strong>
                <p>Training Enquiries</p>
                <a href="mailto:logvikas.india@gmail.com">
                  logvikas.india@gmail.com
                </a>
                <p>Marketing Enquiries</p>
                <a href="mailto:logvikas.sdbu@gmail.com">
                  logvikas.sdbu@gmail.com
                </a>
              </div>
            )}

            <form
  className="chat-message-form"
  onSubmit={handleSubmit}
>
  <input
    type="text"
    placeholder="Your Name"
    value={name}
    onChange={(event) => setName(event.target.value)}
    required
  />

  <input
    type="email"
    placeholder="Your Email Address"
    value={email}
    onChange={(event) => setEmail(event.target.value)}
    required
  />

  <textarea
    placeholder="Write your message..."
    value={message}
    onChange={(event) => setMessage(event.target.value)}
    required
  />

  <button type="submit" disabled={sending}>
  {sending ? "Sending..." : "Send Enquiry"}
</button>
</form>

            {notice && (
              <p className="chat-notice">{notice}</p>
            )}

            <p className="chat-disclaimer">
              Guided assistant preview · Log Vikas
            </p>

          </div>
        </div>
      )}

    <button
  className="chat-launcher"
  onClick={() => setIsOpen(!isOpen)}
>
  <img
    src="/images/assistant-avatar.webp"
    alt=""
  />
  <span>{isOpen ? "Close ×" : "Need Help?"}</span>
</button>

    </div>
  );
}

export default ChatAssistant;
