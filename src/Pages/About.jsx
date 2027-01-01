
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="about-page">

      {/* HERO SECTION */}
      {/* ORIGINAL LOG VIKAS PHOTO GALLERY */}

<section className="about-photo-strip">

  <div className="about-photo-item">
    <img
      src="/images/Classroom_Training.png"
      alt="Log Vikas classroom training"
    />
    <span>Learning in Action</span>
  </div>

  <div className="about-photo-item">
    <img
      src="/images/Conference_Workshop.png"
      alt="Log Vikas conference workshop"
    />
    <span>Experiential Learning</span>
  </div>

  <div className="about-photo-item">
    <img
      src="/images/HORIBA_Group.png"
      alt="Log Vikas HORIBA group"
    />
    <span>Building Relationships</span>
  </div>

</section>

      {/* OUR PURPOSE */}
      <section className="about-section">
        <p className="about-eyebrow">OUR PURPOSE</p>
        <h2>Developing People for a Better Tomorrow</h2>

        <p>
          Log Vikas was founded in 2015 with a simple yet meaningful
          purpose: to develop people for a better tomorrow. For us,
          people development extends beyond those we train or consult.
          It includes our own team, our clients, young professionals,
          students and everyone who connects with us.
        </p>

        <p>
          Over the years, people who have been part of Log Vikas have
          learnt through real responsibilities, discovered their
          capabilities and progressed in their professional journeys.
          This is at the heart of what we stand for.
        </p>
      </section>

      {/* INSTITUTION */}
      <section className="about-section about-dark-section">
        <p className="about-eyebrow">OUR PHILOSOPHY</p>
        <h2>An Institution Where Learning Happens Through Work</h2>

        <p>
          Log Vikas is evolving into an institution where work itself
          becomes a powerful learning experience. We believe that
          knowledge gains real value when it is put into practice.
        </p>

        <p>
          While established learning methodologies provide valuable
          direction, we believe every organisation and every individual
          has a different context. This has led us to develop our own
          practical, experiential approach. We work, observe outcomes,
          reflect on what succeeded and what did not, and continuously
          improve. Our SMART approach keeps learning Simple, Measurable,
          Achievable, Realistic and Tested.
        </p>

        <div className="smart-values">
          <span>Simple</span>
          <span>Measurable</span>
          <span>Achievable</span>
          <span>Realistic</span>
          <span>Tested</span>
        </div>
      </section>

      {/* LEARNING AND GROWING */}
      <section className="about-section">
        <p className="about-eyebrow">OUR JOURNEY</p>
        <h2>Learning Every Day. Growing Every Day.</h2>

        <p>
          We have deliberately stepped into new areas of business over
          the years, including organisational development, skilling,
          corporate training, marketing, e-commerce and micro-commerce.
          These experiences have given us a first-hand understanding of
          business challenges, customer behaviour, technology and
          operational realities.
        </p>

        <p>
          By experiencing these challenges ourselves, we bring a more
          grounded perspective to our clients. Whether we are designing
          an organisational development intervention, facilitating a
          training programme or delivering marketing solutions, our
          objective is the same: to make a meaningful contribution to
          their business and the people behind it.
        </p>
      </section>

      {/* A DECADE OF TRUST */}
      <section className="about-section about-dark-section">
        <p className="about-eyebrow">OUR RELATIONSHIPS</p>
        <h2>A Decade of Trust</h2>

        <p>
          We are proud of the trust we have earned across corporate
          organisations, MSMEs, institutions and public sector
          undertakings. Some of our client relationships span a decade.
          The fact that clients continue to engage with us, even after
          ten years, is a meaningful reflection of our commitment to
          learning, honest effort and consistent improvement.
        </p>
      </section>

      {/* NEXT GENERATION */}
      <section className="about-section">
        <p className="about-eyebrow">OUR FUTURE</p>
        <h2>Nurturing the Next Generation</h2>

        <p>
          We welcome young people who are curious, eager to learn and
          willing to take ownership of their development. Through
          psychology internships, mentoring MBA Finance students and
          experiential projects across different disciplines, we have
          created opportunities for young learners to connect academic
          knowledge with real business situations.
        </p>

        <p>
          We believe learning should never stop, regardless of age,
          experience or position. Anyone who wants to learn and grow
          with us is welcome.
        </p>
      </section>

      {/* COMMITMENT */}
      <section className="about-commitment">
        <p className="about-eyebrow">OUR COMMITMENT</p>

        <h2>We learn. We grow. We help others grow.</h2>

        <p>
          Every day offers an opportunity to learn something new,
          improve ourselves and help someone else grow. This belief
          guides everything we do at Log Vikas.
        </p>

        <div className="about-buttons">
          <Link to="/training" className="about-button">
            Explore Our Work ↗
          </Link>

          <Link to="/lets-talk" className="about-button secondary">
            Let's Talk ↗
          </Link>
        </div>
      </section>

    </main>
  );
}

export default About;
