import { useState } from "react";
import { Link } from "react-router-dom";

function VirtualAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <div className="virtual-assistant">

      {isOpen && (
        <div className="assistant-window">

          <div className="assistant-header">
            <img src="/images/assistant-avatar.webp" alt="Log Vikas Assistant" />

            <div>
              <h3>Log Vikas</h3>
              <span>Virtual Assistant</span>
            </div>

            <button onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="assistant-body">

            <div className="assistant-welcome">
              <strong>Hello! Welcome to Log Vikas.</strong>
              <p>How can I help your business today?</p>
            </div>

            <small className="assistant-label">CHOOSE WHAT YOU NEED</small>

            <button
              className="assistant-option"
              onClick={() => setMessage("I am interested in Training & Consulting.")}
            >
              <span>
                <strong>Training & Consulting</strong>
                <small>Develop people and performance</small>
              </span>
              →
            </button>

            <button
              className="assistant-option"
              onClick={() => setMessage("I am interested in Marketing Solutions.")}
            >
              <span>
                <strong>Marketing Solutions</strong>
                <small>Websites, digital marketing, automation</small>
              </span>
              →
            </button>

            <Link to="/lets-talk" className="assistant-option">
              <span>
                <strong>Talk to a human</strong>
                <small>Contact our team directly</small>
              </span>
              →
            </Link>

            {message && (
              <div className="assistant-welcome">
                {message}
              </div>
            )}

            <p className="assistant-disclaimer">
              Please do not enter passwords or payment details.
            </p>

          </div>
        </div>
      )}

      <button
        className="assistant-launcher"
        onClick={() => setIsOpen(!isOpen)}
      >
        <img src="/images/assistant-avatar.webp" alt="" />
        <span>{isOpen ? "Close" : "Need help?"}</span>
      </button>

    </div>
  );
}

export default VirtualAssistant;