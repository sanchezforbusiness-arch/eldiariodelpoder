import { ALL_OG_IMAGES } from "@/data/siteImages";
import { guestCardImageBySlug } from "@/data/guestImages";
import { SLUG_ORDER } from "@/components/ddp/GuestSlider";
import { createFileRoute } from "@tanstack/react-router";
import { episodeList, guestList, type EpisodeEntry } from "@/data/podcast";
import { countryList } from "@/data/countries";
import { NEWSLETTER_ENABLED } from "@/data/newsletter";
import { advisors, advisorPath } from "@/data/advisors";

const SITE = "https://eldiariodelpoder.com";

type Entry = {
  loc: string;
  lastmod?: string;
  changefreq: string;
  priority: string;
  images?: string[];
  video?: EpisodeEntry;
};
const abs = (u: string) => (u.startsWith("http") ? u : `${SITE}${u.startsWith("/") ? "" : "/"}${u}`);
const xmlEsc = (u: string) => u.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const homeImages = [
  ...ALL_OG_IMAGES,
  ...SLUG_ORDER.map((s) => guestCardImageBySlug[s])
    .filter(Boolean)
    .map(abs),
];

const videoXml = (ep: EpisodeEntry) => `    <video:video>
      <video:thumbnail_loc>https://i.ytimg.com/vi/${ep.youtubeId}/maxresdefault.jpg</video:thumbnail_loc>
      <video:title>${xmlEsc(ep.seoTitle ?? `${ep.guest}: ${ep.title}`)}</video:title>
      <video:description>${xmlEsc(ep.seoDescription ?? ep.description)}</video:description>
      <video:player_loc>https://www.youtube.com/embed/${ep.youtubeId}</video:player_loc>
${ep.durationSeconds ? `      <video:duration>${ep.durationSeconds}</video:duration>\n` : ""}${ep.date ? `      <video:publication_date>${ep.date}</video:publication_date>\n` : ""}    </video:video>\n`;

function buildSitemap(newsletter: Entry[] = []) {
  const staticPages: Entry[] = [
    { loc: "/", changefreq: "weekly", priority: "1.0", lastmod: "2026-12-20", images: homeImages },
    { loc: "/en", changefreq: "weekly", priority: "0.8", lastmod: "2026-11-11" },
    { loc: "/ar", changefreq: "weekly", priority: "0.8", lastmod: "2026-11-11" },
    { loc: "/mejores-podcasts-en-espanol", changefreq: "monthly", priority: "0.9", lastmod: "2026-10-31" },
    {
      loc: "/mejores-podcasts-de-entrevistas-en-espanol",
      changefreq: "monthly",
      priority: "0.9",
      lastmod: "2026-10-31",
    },
    { loc: "/podcasts-para-jovenes", changefreq: "monthly", priority: "0.9", lastmod: "2026-10-31" },
    { loc: "/mejores-podcasts-de-liderazgo-en-espanol", changefreq: "monthly", priority: "0.9", lastmod: "2026-10-31" },
    { loc: "/podcast-de-liderazgo-en-espanol", changefreq: "monthly", priority: "0.9", lastmod: "2026-11-02" },
    { loc: "/episodios", changefreq: "weekly", priority: "0.9", lastmod: "2026-12-20" },
    { loc: "/invitados", changefreq: "weekly", priority: "0.9", lastmod: "2026-12-20" },
    { loc: "/newsletter", changefreq: "daily", priority: "0.9" },
    { loc: "/paises", changefreq: "weekly", priority: "0.8", lastmod: "2026-10-31" },
    { loc: "/nosotros", changefreq: "monthly", priority: "0.8" },
    { loc: "/manifiesto", changefreq: "monthly", priority: "0.7" },
    { loc: "/prensa", changefreq: "monthly", priority: "0.8", lastmod: "2026-11-17" },
    { loc: "/patrocinadores", changefreq: "monthly", priority: "0.7" },
    { loc: "/agenda", changefreq: "monthly", priority: "0.6" },
    { loc: "/alejandro-sanchez-martinez", changefreq: "monthly", priority: "0.8", lastmod: "2026-11-17" },
    { loc: "/victor-hugo-gandarilla-de-andres", changefreq: "monthly", priority: "0.8", lastmod: "2026-11-17" },
  ];

  const episodes: Entry[] = episodeList.map((e) => ({
    loc: `/episodios/${e.slug}`,
    lastmod: "2026-12-20",
    ...(e.youtubeId ? { video: e } : {}),
    changefreq: "monthly",
    priority: "0.8",
    images: [
      e.youtubeId
        ? `https://i.ytimg.com/vi/${e.youtubeId}/maxresdefault.jpg`
        : e.guestSlug
          ? guestCardImageBySlug[e.guestSlug]
          : undefined,
    ]
      .filter(Boolean)
      .map((u) => abs(u as string)),
  }));

  const guests: Entry[] = guestList.map((g) => ({
    loc: `/invitados/${g.slug}`,
    lastmod: "2026-12-20",
    changefreq: "monthly",
    priority: "0.7",
    images: guestCardImageBySlug[g.slug] ? [abs(guestCardImageBySlug[g.slug])] : [],
  }));

  const countries: Entry[] = countryList.map((country) => ({
    loc: `/paises/${country.slug}`,
    changefreq: "monthly",
    priority: "0.7",
    lastmod: "2026-10-31",
  }));
  const advisorPages: Entry[] = advisors
    .filter((advisor) => !advisor.guestSlug)
    .map((advisor) => ({ loc: advisorPath(advisor), lastmod: "2026-11-09", changefreq: "monthly", priority: "0.7" }));
  const all = [
    ...staticPages.filter((page) => NEWSLETTER_ENABLED || page.loc !== "/newsletter"),
    ...episodes,
    ...guests,
    ...countries,
    ...advisorPages,
    ...(NEWSLETTER_ENABLED ? newsletter : []),
  ];

  const body = all
    .map(
      (u) =>
        `  <url>\n    <loc>${SITE}${u.loc}</loc>\n${u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>\n` : ""}    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n${(u.images ?? []).map((img) => `    <image:image>\n      <image:loc>${xmlEsc(img)}</image:loc>\n    </image:image>\n`).join("")}${u.video ? videoXml(u.video) : ""}  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${body}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        let newsletter: Entry[] = [];
        if (NEWSLETTER_ENABLED) {
          const { createPublicServerClient } = await import("@/lib/supabase-public.server");
          const client = createPublicServerClient();
          const pageSize = 500;
          for (let offset = 0; ; offset += pageSize) {
            const { data, error } = await client
              .from("newsletter_ediciones")
              .select("slug, fecha")
              .eq("publicada", true)
              .order("fecha", { ascending: false })
              .order("slug", { ascending: true })
              .range(offset, offset + pageSize - 1);
            if (error || !data) {
              return new Response("Sitemap temporalmente no disponible", { status: 503 });
            }
            newsletter.push(
              ...data.map((e) => ({
                loc: `/newsletter/${e.slug}`,
                lastmod: e.fecha,
                changefreq: "monthly",
                priority: "0.8",
              })),
            );
            if (data.length < pageSize) break;
          }
        }

        return new Response(buildSitemap(newsletter), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
