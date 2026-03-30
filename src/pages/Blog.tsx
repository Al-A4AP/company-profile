import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchArticles } from "../services/api";
import MaterialIcon from "../components/MaterialIcon";

interface Article {
  objectId: string;
  title: string;
  content: string;
  tag: string;
  likes: number;
  created: number;
}

export default function Blog() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchArticles()
      .then((data) => setArticles(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const tags = Array.from(new Set(articles.map((a) => a.tag).filter(Boolean)));
  const filtered = filter ? articles.filter((a) => a.tag === filter) : articles;

  return (
    <>
      <section className="border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
                Blog
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Insights, updates, and stories from the RPN team.
              </p>
            </div>
            <Link
              to="/blog/create"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity self-start"
            >
              Create Post
              <MaterialIcon name="edit" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Filters */}
      {tags.length > 0 && (
        <section className="border-b border-border">
          <div className="container mx-auto px-4 lg:px-8 py-4">
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => setFilter("")}
                className={`text-xs px-3 py-1.5 border transition-colors ${
                  !filter
                    ? "border-primary text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                All
              </button>
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`text-xs px-3 py-1.5 border transition-colors ${
                    filter === t
                      ? "border-primary text-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="container mx-auto px-4 lg:px-8 py-12">
          {loading ? (
            <div className="space-y-0">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="border-b border-border py-8">
                  <div className="h-6 bg-secondary animate-pulse w-2/3 mb-3" />
                  <div className="h-4 bg-secondary animate-pulse w-1/2" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-muted-foreground">
                No articles found. Be the first to write one!
              </p>
            </div>
          ) : (
            <div className="space-y-0">
              {filtered.map((a) => (
                <article
                  key={a.objectId}
                  className="border-b border-border py-8 group"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                    <div className="flex-1">
                      <h2 className="text-xl font-heading font-semibold group-hover:text-primary transition-colors">
                        {a.title}
                      </h2>
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                        {a.content?.substring(0, 200)}...
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground shrink-0 mt-2 md:mt-0">
                      {a.tag && (
                        <span className="border border-border px-2 py-0.5">
                          {a.tag}
                        </span>
                      )}
                      {false && <span></span>}
                      <span>{new Date(a.created).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1">
                        <MaterialIcon name="favorite" size={14} />{" "}
                        {a.likes || 0}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
