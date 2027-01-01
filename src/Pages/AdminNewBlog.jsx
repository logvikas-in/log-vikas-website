import BlogRichEditor from "../Components/BlogRichEditor";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function AdminNewBlog() {
  const navigate = useNavigate();

  const [authorised, setAuthorised] = useState(false);
  const [checking, setChecking] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [coverFile, setCoverFile] = useState(null);
  

  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "Business",
    excerpt: "",
    content: "",
    tags: "",
    seo_title: "",
    seo_description: "",
    status: "draft",
  });

  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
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

        if (active) setAuthorised(true);

      } catch {
        if (active) {
          setError("Unable to verify Admin access.");
        }
      } finally {
        if (active) setChecking(false);
      }
    }

    verifyAdmin();

    return () => {
      active = false;
    };
  }, [navigate]);

  function updateField(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleTitleChange(value) {
    setForm((previous) => ({
      ...previous,
      title: value,
      slug: slugEdited ? previous.slug : slugify(value),
    }));
  }

  async function savePost(event) {
    event.preventDefault();
    setError("");

    if (!authorised) {
      setError("Admin access is required.");
      return;
    }

    if (!form.title.trim() || !form.slug.trim() || !form.content.trim()) {
      setError("Please fill in the Title, URL Slug and Blog Content.");
      return;
    }

    setSaving(true);

    try {
        const {
  data: { user },
  error: userError,
} = await supabase.auth.getUser();

if (userError || !user) {
  throw new Error("Please login again.");
}

let coverImageUrl = null;

if (coverFile) {
  const safeName = coverFile.name.replace(
    /[^a-zA-Z0-9._-]/g,
    "-"
  );

  const imagePath =
    `${user.id}/${Date.now()}-${safeName}`;

  const { error: uploadError } = await supabase
    .storage
    .from("blog-covers")
    .upload(imagePath, coverFile, {
      contentType: coverFile.type,
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) throw uploadError;

  const { data: publicData } = supabase
    .storage
    .from("blog-covers")
    .getPublicUrl(imagePath);

  coverImageUrl = publicData.publicUrl;
}
      const postData = {cover_image_url: coverImageUrl,
        title: form.title.trim(),
        slug: form.slug.trim(),
        category: form.category,
        excerpt: form.excerpt.trim() || null,
        content: form.content.trim(),
        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        seo_title: form.seo_title.trim() || null,
        seo_description: form.seo_description.trim() || null,
        status: form.status,
        published_at:
          form.status === "published"
            ? new Date().toISOString()
            : null,
      };

      const { error: insertError } = await supabase
        .from("blog_posts")
        .insert(postData);

      if (insertError) {
        if (insertError.code === "23505") {
          throw new Error("This Blog URL already exists. Please change the slug.");
        }

        throw insertError;
      }

      navigate("/admin/blogs", { replace: true });

    } catch (err) {
      setError(err.message || "Unable to save this blog.");
    } finally {
      setSaving(false);
    }
  }

  if (checking) {
    return <p>Checking Admin access...</p>;
  }

  if (!authorised) {
    return <p>{error || "Admin access required."}</p>;
  }

  return (
    <main className="blog-editor-page">

      <header className="blog-editor-header">
        <div>
          <h1>LOG VIKAS<span>.</span></h1>
          <p>Read & Grow | Blog Management</p>
        </div>

        <Link to="/admin/blogs">← Back to Dashboard</Link>
      </header>

      <section className="blog-editor-container">

        <div className="blog-editor-heading">
          <p>CONTENT MANAGEMENT</p>
          <h2>Create New Blog</h2>
          <span>Write, organise and publish your knowledge.</span>
        </div>

        <form className="blog-editor-form" onSubmit={savePost}>

          <label>
            Blog Title *
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Enter your blog title"
              required
            />
          </label>

          <label>
            Blog URL / Slug *
            <input
              type="text"
              value={form.slug}
              onChange={(e) => {
                setSlugEdited(true);
                updateField("slug", slugify(e.target.value));
              }}
              placeholder="your-blog-url"
              required
            />
          </label>

          <label>
            Category *
            <select
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              required
            >
              <option>Business</option>
              <option>AI</option>
              <option>Markets</option>
              <option>Opportunities</option>
              <option>Food</option>
              <option>Food Safety</option>
              <option>Research</option>
              <option>Education</option>
            </select>
          </label>

          <label>
            <label className="blog-cover-field">
  Blog Cover Image

  <input
    type="file"
    accept="image/jpeg,image/png,image/webp"
    onChange={(event) => {
      const file = event.target.files?.[0];

      if (!file) return;

      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
      ];

      if (!allowedTypes.includes(file.type)) {
        setError("Please select JPG, PNG or WebP image.");
        event.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("Image size must be below 5 MB.");
        event.target.value = "";
        return;
      }

      setError("");
      setCoverFile(file);
    }}
  />

  <small>
    JPG, PNG or WebP. Maximum size: 5 MB.
  </small>

  {coverFile && (
    <span>Selected: {coverFile.name}</span>
  )}
</label>
            Short Description
            <textarea
              rows="3"
              value={form.excerpt}
              onChange={(e) => updateField("excerpt", e.target.value)}
              placeholder="Write a short introduction for your blog..."
            />
          </label>

          <label>
  Complete Blog Content *

  <BlogRichEditor
    value={form.content}
    onChange={(value) => updateField("content", value)}
  />
</label>

          <label>
            Tags
            <input
              type="text"
              value={form.tags}
              onChange={(e) => updateField("tags", e.target.value)}
              placeholder="business, research, India"
            />
          </label>

          <div className="blog-editor-seo">
            <h3>SEO Settings</h3>

            <label>
              SEO Title
              <input
                type="text"
                value={form.seo_title}
                onChange={(e) => updateField("seo_title", e.target.value)}
                placeholder="SEO page title"
              />
            </label>

            <label>
              SEO Description
              <textarea
                rows="3"
                value={form.seo_description}
                onChange={(e) => updateField("seo_description", e.target.value)}
                placeholder="Write your search description..."
              />
            </label>
          </div>

          <label>
            Publication Status
            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
            >
              <option value="draft">Save as Draft</option>
              <option value="published">Publish Blog</option>
            </select>
          </label>

          {error && (
            <p className="blog-editor-error">{error}</p>
          )}

          <button
            type="submit"
            className="blog-save-button"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Blog →"}
          </button>

        </form>

      </section>
    </main>
  );
}

export default AdminNewBlog;
