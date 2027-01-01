
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

const categories = [
  "All Topics",
  "AI",
  "Business",
  "Markets",
  "Opportunities",
  "Food",
  "Food Safety",
  "Research",
  "Education",
];

function ReadGrow() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Topics");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      const { data, error } = await supabase
        .from("blog_posts")
        .select(
          "id, title, slug, excerpt, category, cover_image_url, published_at, created_at"
        )
        .eq("status", "published")
        .order("published_at", { ascending: false });

      if (error) {
        setError("Unable to load articles. Please try again.");
      } else {
        setPosts(data || []);
      }

      setLoading(false);
    }

    loadPosts();
  }, []);

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      category === "All Topics" || post.category === category;

    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      (post.excerpt || "").toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="read-grow-page">

      <section className="read-grow-hero">

        <p className="read-grow-label">
          LOG VIKAS / KNOWLEDGE HUB
        </p>

        <h1>
          Research. Perspectives.
          <br />
          <span>Knowledge for Everyone.</span>
        </h1>

        <p>
          Explore original research, educational explainers
          and useful ideas for a changing world.
        </p>

        <div className="read-grow-search">
          <input
            type="search"
            placeholder="Search articles and topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span>⌕</span>
        </div>

      </section>

      <section className="read-grow-content">

        <div className="read-grow-heading">
          <p>LOG VIKAS KNOWLEDGE HUB</p>
          <h2>Explore Our Articles</h2>
        </div>

        <div className="read-grow-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {loading && (
          <p className="read-grow-message">
            Loading articles...
          </p>
        )}

        {error && (
          <p className="read-grow-message">{error}</p>
        )}

        {!loading && !error && filteredPosts.length === 0 && (
          <p className="read-grow-message">
            No published articles found.
          </p>
        )}

        {!loading && !error && filteredPosts.length > 0 && (
          <div className="read-grow-grid">

            {filteredPosts.map((post) => (
              <article className="read-grow-card" key={post.id}>

                {post.cover_image_url && (
                  <img
                    className="read-grow-cover"
                    src={post.cover_image_url}
                    alt={post.title}
                    loading="lazy"
                  />
                )}

                <small>{post.category.toUpperCase()}</small>

                <h3>{post.title}</h3>

                <p>{post.excerpt || "Explore this article from Log Vikas."}</p>

                <div className="read-grow-card-bottom">
                  <span>
                    {new Date(
                      post.published_at || post.created_at
                    ).toLocaleDateString("en-IN")}
                  </span>

                  <Link to={`/read-grow/${post.slug}`}>
                    Read Article →
                  </Link>
                </div>

              </article>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}

export default ReadGrow;
