import { SITE_URL, CONTENT_REVIEWED } from "./lib/seo";
import { posts } from "./lib/posts";

const routes = [
  { path: "/", priority: 1.0, changeFrequency: "monthly" },
  { path: "/story", priority: 0.9, changeFrequency: "yearly" },
  { path: "/science", priority: 0.9, changeFrequency: "monthly" },
  { path: "/research", priority: 0.8, changeFrequency: "weekly" },
  { path: "/blog/the-honest-math-of-hope", priority: 0.8, changeFrequency: "monthly" },
  { path: "/trials", priority: 0.8, changeFrequency: "weekly" },
  { path: "/engine", priority: 0.7, changeFrequency: "monthly" },
  { path: "/log", priority: 0.6, changeFrequency: "weekly" },
  { path: "/resources", priority: 0.7, changeFrequency: "monthly" },
  { path: "/get-involved", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
];

export default function sitemap() {
  const lastModified = new Date(CONTENT_REVIEWED);
  const pages = routes.map((r) => ({
    url: `${SITE_URL}${r.path === "/" ? "" : r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
  const postPages = posts.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.datePublished),
    changeFrequency: "yearly",
    priority: 0.6,
  }));
  return [...pages, ...postPages];
}
