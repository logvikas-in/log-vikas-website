
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function AdminBlogs() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);


  useEffect(() => {
    async function loadDashboard() {
      try {
        const { data: { user }, error: userError } =
          await supabase.auth.getUser();

        if (userError || !user) {
          navigate("/admin/login", { replace: true });
          return;
        }

        const { data: isAdmin, error: roleError } =
          await supabase.rpc("is_blog_admin");

        if (roleError || isAdmin !== true) {
          await supabase.auth.signOut();
          navigate("/admin/login", { replace: true });
          return;
        }

        const { data, error: postsError } = await supabase
          .from("blog_posts")
          .select("id, title, slug, category, status, created_at")
          .order("created_at", { ascending: false });

        if (postsError) throw postsError;

        setPosts(data || []);

      } catch (err) {
        setError(err.message || "Unable to load blog posts.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [navigate]);

async function handleDelete(postId) {
  const confirmed = window.confirm(
    "Are you sure you want to permanently delete this blog?"
  );

  if (!confirmed) return;

  setError("");
  setDeletingId(postId);

  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", postId)
      .select("id")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      throw new Error("Blog could not be deleted. Check Admin permissions.");
    }

    setPosts((previous) =>
      previous.filter((post) => post.id !== postId)
    );

  } catch (err) {
    setError(err.message || "Unable to delete blog.");
  } finally {
    setDeletingId(null);
  }
}


  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/admin/login", { replace: true });
  }

  return (
    <main className="admin-dashboard">

      <header className="admin-dashboard-header">

        <div>
          <h1>LOG VIKAS<span>.</span></h1>
          <p>Read & Grow — Admin Dashboard</p>
        </div>

        <button onClick={handleLogout}>
          Logout ↗
        </button>

      </header>

      <section className="admin-dashboard-content">

        <div className="admin-welcome">
          <div>
            <p>CONTENT MANAGEMENT</p>
            <h2>Welcome to your Blog Dashboard</h2>
            <span>Manage your Knowledge Hub content here.</span>
          </div>

          <Link to="/admin/blogs/new">
            + Add New Blog
          </Link>
        </div>

        <div className="admin-stats">

          <article>
            <span>Total Posts</span>
            <strong>{posts.length}</strong>
          </article>

          <article>
            <span>Published</span>
            <strong>
              {posts.filter(p => p.status === "published").length}
            </strong>
          </article>

          <article>
            <span>Drafts</span>
            <strong>
              {posts.filter(p => p.status === "draft").length}
            </strong>
          </article>

        </div>

        <section className="admin-posts">

          <h2>Your Blog Posts</h2>

          {loading && <p>Loading your blogs...</p>}

          {error && (
            <p className="admin-error">{error}</p>
          )}

          {!loading && !error && posts.length === 0 && (
            <p>No blogs yet. Create your first blog post.</p>
          )}

          {!loading && posts.length > 0 && (
            <div className="admin-table-wrap">

              <table className="admin-blog-table">
                <thead>
                  <tr>
                    <th>Blog Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {posts.map(post => (
                    <tr key={post.id}>
                      <td>
                        <strong>{post.title}</strong>
                        <small>/{post.slug}</small>
                      </td>

                      <td>{post.category}</td>

                      <td>
                        <span className={`post-status ${post.status}`}>
                          {post.status}
                        </span>
                      </td>

                      <td>
                        {new Date(post.created_at).toLocaleDateString("en-IN")}
                      </td>
                      <td>
  <button
    className="admin-delete-button"
    onClick={() => handleDelete(post.id)}
    disabled={deletingId === post.id}
  >
    {deletingId === post.id ? "Deleting..." : "Delete"}
  </button>
</td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </div>
          )}

        </section>

      </section>
    </main>
  );
}

export default AdminBlogs;
