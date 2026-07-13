import Link from "next/link";
import JsonLd from "../components/JsonLd";
import { pageMeta, breadcrumbLd } from "../lib/seo";
import { posts } from "../lib/posts";

export const metadata = pageMeta({
  title: "Blog — Plain-Language Health Reads",
  description:
    "Short, easy-to-read posts on health topics that matter to our families — written in plain language anyone can understand.",
  path: "/blog",
});

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <section className="section section-tight" style={{ background: "var(--paper-soft)" }}>
        <div className="container">
          <p className="eyebrow">Blog</p>
          <h1>Plain-language health reads</h1>
          <p className="lead prose">
            Short posts written so anyone in the family can understand them — no medical degree
            needed.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {posts.map((post) => (
              <article className="resource" key={post.slug}>
                <span className="region">{post.readingLevel}</span>
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.description}</p>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  {formatDate(post.datePublished)}
                </p>
                <Link className="resource-link" href={`/blog/${post.slug}`}>
                  Read the post &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
