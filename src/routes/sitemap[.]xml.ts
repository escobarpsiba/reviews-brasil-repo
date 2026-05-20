import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getServiceClient } from "@/lib/supabase";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const svc = getServiceClient();
        const [catResult, revResult] = await Promise.all([
          svc.from("categories").select("slug"),
          svc.from("reviews").select("slug").eq("status", "published"),
        ]);
        const categories = catResult.data ?? [];
        const reviews = revResult.data ?? [];

        const staticPaths = [
          "/",
          "/reviews",
          "/about",
          "/editorial-policy",
          "/affiliate-disclosure",
          "/medical-disclaimer",
          "/privacy-policy",
          "/terms-of-use",
          "/contact",
        ];
        const paths = [
          ...staticPaths,
          ...categories.map((c) => `/category/${c.slug}`),
          ...reviews.map((r) => `/reviews/${r.slug}`),
        ];
        const urls = paths
          .map((p) => `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq></url>`)
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
