import { useState, type FormEvent } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { createArticle } from "../services/api";
import MaterialIcon from "../components/MaterialIcon";

export default function CreateBlog() {
  const { isAuthenticated, user, loading } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await createArticle(
        { title: title.trim(), content: content.trim(), tag: tag.trim() },
        user!["user-token"],
      );
      navigate("/blog");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Failed to create post. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
            Create Post
          </h1>
          <p className="text-lg text-muted-foreground">
            Share your insights with the RPN community.
          </p>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
            {error && (
              <div className="border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="title" className="block text-sm font-medium mb-2">
                Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={200}
                className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
                placeholder="Enter your post title"
              />
            </div>

            <div>
              <label htmlFor="tag" className="block text-sm font-medium mb-2">
                Tag
              </label>
              <input
                id="tag"
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                maxLength={50}
                className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
                placeholder="e.g., Engineering, Design, News"
              />
            </div>

            <div>
              <label
                htmlFor="content"
                className="block text-sm font-medium mb-2"
              >
                Content
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={12}
                maxLength={10000}
                className="w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary transition-colors resize-y"
                placeholder="Write your post content here..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {submitting ? "Publishing..." : "Publish Post"}
              <MaterialIcon name="send" size={16} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
