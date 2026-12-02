// Tells search and AI crawlers the whole journal is open, and where the sitemap is.
export function GET(context) {
  const site = (context.site?.toString() ?? "https://www.sovereig.app/").replace(/\/$/, "");
  const body = ["User-agent: *", "Allow: /", "", `Sitemap: ${site}/sitemap.xml`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
