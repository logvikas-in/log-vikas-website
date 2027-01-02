
import { Link } from "react-router-dom";

const expertise = [
  {
    number: "01",
    title: "Leadership & First-Time Managers",
    description: "Build confident managers",
    icon: "♙",
  },
  {
    number: "02",
    title: "Retail Sales & Customer Experience",
    description: "Improve service and sales",
    icon: "🛒",
  },
  {
    number: "03",
    title: "Communication & Behavioural Skills",
    description: "Connect, influence, collaborate",
    icon: "🗣️",
  },
  {
    number: "04",
    title: "Team Building & Experiential Learning",
    description: "Strengthen teams through activities",
    icon: "♧",
  },
  {
    number: "05",
    title: "POSH & Workplace Readiness",
    description: "Build respectful workplaces",
    icon: "✋",
  },
  {
    number: "06",
    title: "HR & Organisational Consulting",
    description: "People processes, training needs & performance",
    icon: "◎",
  },
];

function Training() {
  return (
    <main className="training-page">

      <section className="training-hero">

        <div className="training-hero-text">
          <div className="since-label">
            <span></span>
            Since 2015
            <span></span>
          </div>

          <h1>
            Training &
            <br />
            <em>Consulting</em>
          </h1>

          <h3>Build capabilities. Transform performance.</h3>

          <p>
            Experiential learning and practical people
            solutions, tailored to your business.
          </p>

          <Link to="/training-proposal" className="training-button">
            Discuss Your Training Needs ↗
          </Link>
        </div>

       <div className="training-photo-collage">

  <div className="training-photo photo-one">
    <img
      src="/images/Classroom_Training.png"
      alt="Log Vikas Classroom Training"
    />
  </div>

  <div className="training-photo photo-two">
    <img
      src="/images/Conference_Workshop.png"
      alt="Log Vikas Conference Workshop"
    />
  </div>

  <div className="training-photo photo-three">
    <img
      src="/images/HORIBA_Group.png"
      alt="Log Vikas HORIBA Group Training"
    />
  </div>

</div>

      </section>

            <section style={{ width: '100%', padding: '20px 0 28px' }}>
        <video
          src="/videos/esteemed-clients.mp4"
          autoPlay
          muted
          loop
          playsInline
          style={{ width: '94%', maxWidth: '1200px', display: 'block', height: 'auto', margin: '0 auto', borderRadius: '16px' }}
          aria-label="Some of Our Esteemed Clients"
        />
      </section>

      <section className="training-expertise">
        <h2>
          <span></span>
          Explore Our Expertise
          <span></span>
        </h2>

        <div className="expertise-grid">
          {expertise.map((item) => (
            <article className="expertise-card" key={item.number}>
              <div className="expertise-icon">
                {item.icon}
              </div>

              <div className="expertise-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
<Link
  to="/training-testimonials"
  className="training-button"
>
  Watch Client Testimonials ↗
</Link>
        <div className="training-bottom">
          <p>
            Corporate <span>•</span> PSU <span>•</span> Education
          </p>

          <Link to="/training-proposal" className="training-button">
            Request a tailored programme ↗
          </Link>
        </div>

      </section>

    </main>
  );
}

export default Training;
