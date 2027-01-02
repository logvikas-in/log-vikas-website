
import { Link } from "react-router-dom";
import "./Shopping.css";

function Shopping() {
  return (
    <main className="shopping-page">
      <section className="shopping-hero">

        <img
          src="/images/shopping-logo.png"
          alt="LogVikas.in Shopping"
          className="shopping-page-logo"
        />

        <p className="shopping-label">
          WELCOME TO LOGVIKAS.IN SHOPPING
        </p>

        <h1>
          A New Shopping Experience
          <span> Is Coming Soon!</span>
        </h1>

        <div className="shopping-coming">
          COMING SOON
        </div>

        <div className="shopping-trust">
  <span>🇮🇳 Proudly Indian</span>
  <span>•</span>
  <span>🌿 Sustainable Choices</span>
  <span>•</span>
  <span>🛍️ Discover Local Brands</span>
</div>

        <Link to="/" className="shopping-home-button">
          Back to Home ↗
        </Link>
      </section>
    </main>
  );
}

export default Shopping;
