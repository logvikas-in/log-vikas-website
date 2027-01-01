
import { useState } from "react";
import { Link } from "react-router-dom";

const videos = [
  {
    id: 1,
    title: "Retail Sales & Customer Experience",
    subtitle: "Retail training in action",
    category: "action",
  },
  {
    id: 2,
    title: "Leadership & First-Time Managers",
    subtitle: "HORIBA Session",
    category: "action",
  },
  {
    id: 3,
    title: "HR & Organisational Consulting",
    subtitle: "Client testimonial",
    category: "testimonial",
  },
  {
    id: 4,
    title: "Communication & Behavioural Skills",
    subtitle: "Workshop video",
    category: "action",
  },
  {
    id: 5,
    title: "Team Building & Experiential Learning",
    subtitle: "Experiential learning in action",
    category: "action",
  },
  {
    id: 6,
    title: "POSH & Workplace Readiness",
    subtitle: "Awareness sessions & feedback",
    category: "testimonial",
  },
];

function TrainingTestimonials() {
  const [filter, setFilter] = useState("all");

  const filteredVideos = videos.filter((video) => {
    if (filter === "all") return true;
    return video.category === filter;
  });

  return (
    <main className="testimonials-page">

      <section className="testimonials-hero">

        <p className="testimonial-eyebrow">
          VIDEO TESTIMONIALS & TRAINING IN ACTION
        </p>

        <h1>
          Real Experiences.
          <em> Real Impact.</em>
        </h1>

        <p className="testimonial-subtitle">
          Hear from clients. See our training in action.
        </p>

        <div className="video-filters">
          <button
            className={filter === "all" ? "selected" : ""}
            onClick={() => setFilter("all")}
          >
            All Videos
          </button>

          <button
            className={filter === "testimonial" ? "selected" : ""}
            onClick={() => setFilter("testimonial")}
          >
            Client Testimonials
          </button>

          <button
            className={filter === "action" ? "selected" : ""}
            onClick={() => setFilter("action")}
          >
            Training in Action
          </button>
        </div>

        <div className="testimonial-grid">

          {filteredVideos.map((video) => (
            <article className="testimonial-card" key={video.id}>
<div className="testimonial-video-placeholder">
<iframe
  src={
    video.id === 1
      ? "https://www.youtube.com/embed/5h6jglAgXcg"
      : video.id === 2
      ? "https://www.youtube.com/embed/yBpbPmVkRMk"
      : video.id === 3
      ? "https://www.youtube.com/embed/dn4dWZhHvAE"
      : video.id === 4
      ? "https://www.youtube.com/embed/cxoPBxNF0rE"
      : video.id === 5
      ? "https://www.youtube.com/embed/VXNBf0QTjJc"
      : "https://www.youtube.com/embed/4oGoPcEMhNk"
  }
  title={video.title}
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>
</div>

              <div className="testimonial-info">
                <h2>{video.title}</h2>
                <p>{video.subtitle}</p>
              </div>

            </article>
          ))}

        </div>

        <Link
          to="/training-proposal"
          className="testimonial-cta"
        >
          Discuss Your Training Needs ↗
        </Link>

      </section>
    </main>
  );
}

export default TrainingTestimonials;
