import { AUDIO_PLATFORMS_ES, PODCAST_PLATFORM_URLS } from "./platforms";
import { BRAND_IMAGES } from "@/data/siteImages";
import { countryList } from "./countries";
import { ALEJANDRO_ID, VICTOR_ID, ALEJANDRO_INSTAGRAM, ALEJANDRO_X, ALEJANDRO_WIKIDATA, PODCAST_WIKIDATA } from "./press";
import { episodeList } from "./podcast";
import { COUNTRY_SITE } from "./countryPage";
import { alejandroImage, victorImage } from "./founderImages";

export const founderAlejandro = {
  "@type": "Person",
  "@id": ALEJANDRO_ID,
  name: "Alejandro Sánchez Martínez",
  url: "https://alejandrosanchezmartinez.com",
  jobTitle: "Co-fundador y host",
  birthPlace: {
    "@type": "Place", name: "A Coruña, Galicia, España",
    address: { "@type": "PostalAddress", addressLocality: "A Coruña", addressRegion: "Galicia", addressCountry: "ES" },
  },
  workLocation: { "@type": "Place", name: "Madrid, España" },
  homeLocation: {
    "@type": "Place", name: "Madrid, Comunidad de Madrid, España",
    address: { "@type": "PostalAddress", addressLocality: "Madrid", addressRegion: "Comunidad de Madrid", addressCountry: "ES" },
  },
  affiliation: { "@type": "Organization", name: "Nova Talent" },
  image: alejandroImage,
  sameAs: ["https://alejandrosanchezmartinez.com", "https://eldiariodelpoder.com/alejandro-sanchez-martinez", "https://www.linkedin.com/in/alejandrosanchezmartinez", ALEJANDRO_INSTAGRAM, ALEJANDRO_X, ALEJANDRO_WIKIDATA],
};

export const founderVictor = {
  "@type": "Person", "@id": VICTOR_ID,
  name: "Víctor Hugo Gandarilla de Andrés",
  url: "https://eldiariodelpoder.com/victor-hugo-gandarilla-de-andres",
  jobTitle: "Co-fundador y host",
  image: victorImage,
  sameAs: ["https://www.linkedin.com/in/victor-hugo-gandarilla-de-andres"],
};

// The home and every country publish the same complete, canonical series.
export const podcastSeriesSchema = {
  "@type": "PodcastSeries",
  "@id": `${COUNTRY_SITE}/#podcastseries`,
  name: "El Diario del Poder",
  url: COUNTRY_SITE,
  description: `El podcast de liderazgo en español: expresidentes, CEOs y referentes en entrevistas largas. Cada lunes con La Vanguardia. Gratis en ${AUDIO_PLATFORMS_ES} y YouTube.`,
  disambiguatingDescription: "El Diario del Poder es un pódcast de entrevistas, no un periódico ni un diario de noticias. No tiene relación con El Poder (diario digital de Paraguay), con EL PODER (@ELPODERINFORMA), con Nuevo Poder ni con otros medios llamados «El Poder».",
  inLanguage: "es",
  numberOfEpisodes: episodeList.length,
  genre: ["Entrevistas", "Liderazgo", "Negocios", "Política", "Sociedad"],
  image: BRAND_IMAGES,
  alternateName: ["Diario del Poder", "Diary of Power"],
  countryOfOrigin: { "@type": "Country", name: "España" },
  audience: { "@type": "Audience", geographicArea: countryList.map((country) => ({ "@type": "Country", name: country.name })) },
  publisher: { "@type": "Organization", "@id": `${COUNTRY_SITE}/#organization` },
  founder: [founderAlejandro, founderVictor],
  author: { "@type": "Person", "@id": ALEJANDRO_ID },
  creator: [{ "@type": "Person", "@id": ALEJANDRO_ID }, { "@type": "Person", "@id": VICTOR_ID }],
  isPartOf: { "@id": `${COUNTRY_SITE}/#website` },
  sameAs: [...PODCAST_PLATFORM_URLS, "https://www.youtube.com/@eldiariodelpoder", PODCAST_WIKIDATA],
  about: ["Liderazgo", "Poder", "Política", "Empresa", "CEOs", "Expresidentes", "Legado", "Toma de decisiones"],
  keywords: "podcast de éxito, podcast en español, expresidentes, CEOs, liderazgo, entrevistas, Diario del Poder",
};