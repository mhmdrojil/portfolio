import { getCollection } from "astro:content";

export async function GET() {
  const posts = await getCollection("catatan");
  const paths = ["/", "/catatan/", ...posts.map((post) => `/catatan/${post.id}/`)];
  const urls = paths.map((path) => `<url><loc>${new URL(path, "https://mhmdrojil.com")}</loc></url>`).join("");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
