import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function Marketing() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [showFallback, setShowFallback] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    async function start() {
      try {
        video.muted = false;
        await video.play();
        if (!cancelled) setIsMuted(false);
      } catch {
        if (cancelled) return;
        video.muted = true;
        setIsMuted(true);
        try {
          await video.play();
        } catch {
          if (!cancelled) setShowFallback(true);
        }
      }
    }
    start();
    return () => { cancelled = true; };
  }, []);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    // Call play directly inside the user's tap, not in a later effect.
    if (video.error) video.load();
    video.play().catch(() => {
      video.muted = true;
      setIsMuted(true);
      setShowFallback(true);
    });
  }

  return (
    <main className="marketing-page">
      <section className="marketing-hero">
        <div className="marketing-left">
          <p className="marketing-label">MARKETING SOLUTIONS / 02</p>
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
          <Link to="#marketing-services" className="marketing-button">
            Explore our services →
          </Link>
          <div className="marketing-footer">
            STRATEGY / DESIGN / TECHNOLOGY
            <br />
            LOG VIKAS • SINCE 2015
          </div>
        </div>

        <div className="marketing-animation" style={{ position: "relative" }}>
          <video
            ref={videoRef}
            className="marketing-video"
            autoPlay
            muted={isMuted}
            loop
            playsInline
            disablePictureInPicture
            preload="auto"
            onPlaying={() => setShowFallback(false)}
            onPause={() => setShowFallback(true)}
            onError={() => {
              setShowFallback(true);
              if (videoRef.current) videoRef.current.muted = true;
              setIsMuted(true);
            }}
          >
            <source
              src="/videos/Log_Vikas_Marketing_Bird_Phone.mp4"
              type="video/mp4"
            />
          </video>
          {showFallback && (
            <img
              src="/videos/Marketing_Bird_Fallback.gif"
              alt="Log Vikas bird animation"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                zIndex: 1,
                pointerEvents: "none",
              }}
            />
          )}
          <button
            type="button"
            className="marketing-sound-button"
            style={{ zIndex: 2 }}
            onClick={toggleSound}
            aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
            aria-pressed={!isMuted}
          >
            {isMuted ? "🔇" : "🔊"}
          </button>
        </div>
      </section>

      <section className="marketing-services" id="marketing-services">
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
        <Link to="/marketing-proposal" className="marketing-proposal-button">
          Get a Marketing Proposal →
        </Link>
      </section>
    </main>
  );
}
export default Marketing;