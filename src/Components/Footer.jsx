
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-main">

        {/* BRAND */}
        <div className="footer-brand">
          <img
  src="/images/logo.png"
  alt="Log Vikas Logo"
  className="footer-logo"
/>

         <p>
            We learn. We grow. We help others grow.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/read-grow">Read & Grow</Link>
          <Link to="/lets-talk">Let's Talk</Link>
        </div>

        {/* OUR DIVISIONS */}
        <div className="footer-column">
          <h3>Our Divisions</h3>
          <Link to="/training">Training & Consulting</Link>
          <Link to="/training-testimonials">Client Testimonials</Link>
          <Link to="/training-proposal">Training Proposal</Link>
          <Link to="/marketing">Marketing Solutions</Link>
          <Link to="/marketing-proposal">Marketing Proposal</Link>
        </div>

        {/* CONTACT */}
       
<div className="footer-column">
  <h3>Get in Touch</h3>
  <p>Have a project or learning requirement?</p>

  <div className="footer-contact-details">
    <a href="tel:+918384054797">📞 +91 83840 54797</a>
    <a href="tel:+917303761417">📞 +91 73037 61417</a>
    <a href="mailto:logvikas.india@gmail.com">
      ✉ logvikas.india@gmail.com
    </a>
  </div>

  <Link to="/lets-talk" className="footer-contact-button">
    Let's Talk ↗
  </Link>
</div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Log Vikas. All Rights Reserved.
        </p>

        <p>People. Performance. Progress.</p>
      </div>

    </footer>
  );
}

export default Footer;
