
import { useState } from "react";
import { Link } from "react-router-dom";

function Marketing() {
const [isMuted, setIsMuted] = useState(true);  
  const [videoError, setVideoError] = useState(false);

  return (
    <main className="marketing-page">

      <section className="marketing-hero">

        <div className="marketing-left">

          <p className="marketing-label">
            MARKETING SOLUTIONS / 02
          </p>

          <h1>
            Make your
            <br />
            <span>presence felt.</span>
          </h1>

          <p className="marketing-description">
            A small spark. A bigger audience.
            Digital experiences that move people
            and grow your business.
          </p>

          <Link
            to="#marketing-services"
            className="marketing-button"
          >
            Explore our services →
          </Link>

          <div className="marketing-footer">
            STRATEGY / DESIGN / TECHNOLOGY
            <br />
            LOG VIKAS • SINCE 2015
          </div>

        </div>

        <div className="marketing-animation">

          {!videoError ? (
           <video
  className="marketing-video"
  autoPlay
  muted={isMuted}
  loop
  playsInline
  preload="auto"
  onError={() => setVideoError(true)}
>
              <source
                src="/videos/Log_Vikas_Marketing_Bird_Phone.mp4"
                type="video/mp4"
              />
            </video>
          ) : (
            <div className="marketing-video-fallback">
              <h2>Marketing Solutions</h2>
              <p>Log Vikas Digital Solutions</p>
              <small>Animation video could not be loaded.</small>
            </div>
          )}

         <button
  className="marketing-sound-button"
  onClick={() => setIsMuted(!isMuted)}
>
  {isMuted ? "🔇" : "🔊"}
</button>

        </div>

      </section>

      <section
        className="marketing-services"
        id="marketing-services"
      >

        <p>STRATEGY • DESIGN • TECHNOLOGY</p>

        <h2>Digital Solutions for Growing Businesses</h2>

        <div className="marketing-service-grid">

          <article>
            <span>01</span>
            <h3>Website Designing</h3>
            <p>Professional websites for your business presence.</p>
          </article>

          <article>
            <span>02</span>
            <h3>Social Media & SEO</h3>
            <p>Improve visibility and connect with your audience.</p>
          </article>

          <article>
            <span>03</span>
            <h3>Business Automation</h3>
            <p>Make everyday business processes more efficient.</p>
          </article>

        </div>

        <Link
          to="/marketing-proposal"
          className="marketing-proposal-button"
        >
          Get a Marketing Proposal →
        </Link>

      </section>

    </main>
  );
}

export default Marketing;
