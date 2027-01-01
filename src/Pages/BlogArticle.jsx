
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DOMPurify from "dompurify";
import { supabase } from "../lib/supabaseClient";

function BlogArticle() {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadArticle() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();

      if (!active) return;

      if (error) {
        setError("Unable to load this article.");
      } else if (!data) {
        setError("Article not found or not published.");
      } else {
        setPost(data);
      }

      setLoading(false);
    }

    loadArticle();

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <main className="article-message">Loading article...</main>;
  }

  if (error || !post) {
    return (
      <main className="article-message">
        <h2>{error || "Article not found"}</h2>
        <Link to="/read-grow">← Back to Read & Grow</Link>
      </main>
    );
  }

  return (
    <main className="article-page">

      <section className="article-header">

        <Link to="/read-grow" className="article-back">
          ← Back to Read & Grow
        </Link>

        <p className="article-category">
          {post.category}
        </p>

        <h1>{post.title}</h1>

        <p className="article-excerpt">
          {post.excerpt}
        </p>

        <p className="article-date">
          Published: {new Date(
            post.published_at || post.created_at
          ).toLocaleDateString("en-IN")}
        </p>

      </section>

      {post.cover_image_url && (
        <div className="article-cover">
          <img src={post.cover_image_url} alt={post.title} />
        </div>
      )}

      <article
        className="article-content"
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(post.content),
        }}
      />

      <div className="article-footer">
        <p>We learn. We grow. We help others grow.</p>
        <Link to="/read-grow">Explore More Articles →</Link>
      </div>

    </main>
  );
}

export default BlogArticle;
