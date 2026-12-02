// Lists every page and entry so crawlers can find them. Rebuilt on each deploy, so new entries appear on their own.
import { getCollection } from "astro:content";
import { guides } from "../data/guides.js";

const STATIC_PATHS = ["/", "/archive/", "/theory/", "/stack/", "/about/", "/subscribe/", "/privacy/"];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET(context) {
  const site = (context.site?.toString() ?? "https://www.sovereig.app/").replace(/\/$/, "");
  const posts = (await getCollection("posts")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const latest = posts[0] ? posts[0].data.date.toISOString().slice(0, 10) : null;
  const tags = [...new Set(posts.flatMap((p) => p.data.tags))].sort();

  const urls = [
    ...STATIC_PATHS.map((path) => ({ loc: site + path, lastmod: path === "/" || path === "/archive/" ? latest : null })),
    ...posts.map((p) => ({ loc: `${site}/posts/${p.id}/`, lastmod: p.data.date.toISOString().slice(0, 10) })),
    { loc: `${site}/guides/`, lastmod: null },
    ...guides.map((g) => ({ loc: `${site}/guides/${g.slug}/`, lastmod: g.updated })),
    ...tags.map((t) => ({ loc: `${site}/tag/${encodeURIComponent(t)}/`, lastmod: null })),
  ];

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`).join("\n") +
    "\n</urlset>\n";
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
