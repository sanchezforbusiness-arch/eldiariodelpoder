import { PODCAST_PLATFORM_URLS } from "@/data/platforms";
import { countryList } from "@/data/countries";
import { CONTACT_EMAIL } from "@/data/contact";
import { advisorMembers } from "@/data/advisors";
import { CLUB_URL, CLUB_ID } from "@/data/club";
import { PODCAST_WIKIDATA } from "@/data/press";
import { Outlet, Link, createRootRouteWithContext, HeadContent, Scripts, useRouterState } from "@tanstack/react-router";
import { SiteChrome } from "@/components/ddp/SiteChrome";
import { founderAlejandro, founderVictor, podcastSeriesSchema } from "@/data/podcastSeries";
import { localeForPath } from "@/i18n/locale";
import { BRAND_IMAGES, BRAND_LOGO, ogImageMeta } from "@/data/siteImages";

import type { QueryClient } from "@tanstack/react-query";

import appCss from "../styles.css?url";

const SITE_URL = "https://eldiariodelpoder.com";
const SITE_NAME = "El Diario del Poder";
const SITE_TITLE = "El Diario del Poder — El pódcast de liderazgo en español";
const SITE_DESCRIPTION =
  "El podcast de liderazgo en español: expresidentes, CEOs y referentes en entrevistas largas. Cada lunes con La Vanguardia. Gratis en Spotify y YouTube.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["DDP", "Diario del Poder", "Diary of Power", "El Diario del Poder (pódcast)", "Diario del Poder podcast"],
      knowsAbout: ["Liderazgo", "Poder", "Política", "Empresa", "Medios", "Legado"],
      url: SITE_URL,
      logo: BRAND_LOGO,
      image: BRAND_IMAGES,
      foundingDate: "2025",
      foundingLocation: "Madrid, España",
      email: CONTACT_EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madrid",
        addressCountry: "ES",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: CONTACT_EMAIL,
        contactType: "Contacto general",
        areaServed: countryList.map((country) => country.iso),
        availableLanguage: ["Spanish", "English"],
      },
      description:
        "El Diario del Poder es un pódcast español de entrevistas largas a líderes (expresidentes, CEOs y referentes), fundado en Madrid en 2025 por Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés, con La Vanguardia como media partner oficial.",
      disambiguatingDescription: "El Diario del Poder es un pódcast de entrevistas, no un periódico ni un diario de noticias. No tiene relación con El Poder (diario digital de Paraguay), con EL PODER (@ELPODERINFORMA), con Nuevo Poder ni con otros medios llamados «El Poder».",
      affiliation: {
        "@type": "NewsMediaOrganization",
        name: "La Vanguardia",
        url: "https://www.lavanguardia.com",
        description: "Media partner oficial de Diario del Poder.",
      },
      founder: [founderAlejandro, founderVictor],
      member: advisorMembers,
      subOrganization: { "@type": "Organization", "@id": CLUB_ID, name: "El Club del Poder", url: CLUB_URL },
      sameAs: [
        ...PODCAST_PLATFORM_URLS,
        "https://www.youtube.com/@eldiariodelpoder",
        "https://www.instagram.com/eldiariodelpoder/",
        "https://www.linkedin.com/company/eldiariodelpoder",
        "https://www.lavanguardia.com/autores/el-diario-del-poder.html",
        PODCAST_WIKIDATA,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["DDP", "Diario del Poder"],
      description: SITE_DESCRIPTION,
      disambiguatingDescription: "El Diario del Poder es un pódcast de entrevistas, no un periódico ni un diario de noticias. No tiene relación con El Poder (diario digital de Paraguay), con EL PODER (@ELPODERINFORMA), con Nuevo Poder ni con otros medios llamados «El Poder».",
      publisher: { "@id": `${SITE_URL}/#organization` },
      image: BRAND_IMAGES,
      inLanguage: "es",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/episodios?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    podcastSeriesSchema,
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-display font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: SITE_NAME },
      { name: "google-site-verification", content: "m2Mn29bOhpHxtZMGx_Nsy0bQXUtJfmf5XdRwwL4110w" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "googlebot", content: "index, follow" },
      { name: "keywords", content: "Diario del Poder, El Diario del Poder, Diary of Power, podcast de liderazgo en español, podcast en español, Diary of a CEO en español, podcast de poder, podcast empresarial, podcast de política, entrevistas a expresidentes, entrevistas a CEOs" },
      { property: "og:locale", content: "es_ES" },
      ...["es_MX", "es_AR", "es_CO", "es_CL", "es_PE", "es_US"].map((locale) => ({ property: "og:locale:alternate", content: locale })),
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      ...ogImageMeta,
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
    ],
    links: [
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/inter-tight-var-latin.woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/newsreader-var-latin.woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      {
        rel: "icon",
        type: "image/png",
        sizes: "48x48",
        href: "/favicon-48.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        href: "/icon-192.png",
      },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lang = localeForPath(pathname);
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : undefined}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <SiteChrome routeKey={pathname} />
      <Outlet />
    </>
  );
}
