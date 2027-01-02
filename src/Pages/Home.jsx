
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">

      <section className="home-hero">

        <div className="since-label">
          <span></span>
          Since 2015
          <span></span>
        </div>

        <h1>
          Build Better People.
          <br />
          <em>Grow Better Businesses.</em>
        </h1>

        <p className="home-subtitle">
          Two ways to move your business forward.
        </p>

        <div className="home-routes">

          <article className="home-route training-route">
            <div className="home-route-image training-image">
               <img src="/images/training.jpg" alt="Training & Consulting" />
              <span>LOG VIKAS / TRAINING</span>
            </div>

            <div className="home-route-content">
              <h2>Training & Consulting</h2>
<p className="home-card-tagline">
  Build capabilities. Transform performance.
</p>
              <Link to="/training" className="home-route-button">
                Explore Training ↗
              </Link>
            </div>
          </article>

          <article className="home-route marketing-route">
            <div className="home-route-image marketing-image">
                <img src="/images/marketing.jpg" alt="Marketing Solutions" />
              <span>LOG VIKAS / DIGITAL SOLUTIONS</span>
            </div>

            <div className="home-route-content">
              <h2>Marketing Solutions</h2>
            <p className="home-card-tagline">
  Build your presence. Grow your business.
</p>

              <Link to="/marketing" className="home-route-button">
                Explore Marketing ↗
              </Link>
            </div>
          </article>

        </div>

        <div className="home-tagline">
          <span></span>
          People. Performance. Progress.
          <span></span>
        </div>

      </section>
    </main>
  );
}

export default Home;
