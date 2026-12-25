export type PressItem = {
  outlet: string;
  context?: string;
  url?: string;
  featured?: boolean;
  kind?: "print" | "tv" | "radio" | "digital";
  quote?: string;
  headline?: string;
  date?: string;
  dateModified?: string;
  summary?: string;
  /** Descripción de marcado cuando la entradilla contiene datos que deben omitirse del JSON-LD. */
  schemaDescription?: string;
  /** Etiqueta de la tarjeta destacada */
  label?: string;
  /** Pie de fecha de la tarjeta destacada */
  dateLabel?: string;
  /** Línea de firma visible */
  byline?: string;
  /** Vídeo del panel derecho de la tarjeta destacada */
  embedUrl?: string;
  /** Imagen editorial de la tarjeta destacada */
  image?: string;
  imageAlt?: string;
  /** @id del nodo NewsArticle en los datos estructurados */
  schemaId?: string;
  /** @id de las personas que firman la pieza */
  authorIds?: string[];
  /** Cita literal del cuerpo o del pie de foto que identifica a los fundadores */
  founderQuote?: string;
  /** Fuente en la que se basa la pieza */
  isBasedOn?: string;
  /** Metadatos de entrevistas de audio en medios externos. */
  podcast?: {
    duration: string;
    seriesName: string;
    seriesUrl: string;
    station: string;
    participantIds: string[];
  };
  /** Metadatos de entrevistas de vídeo en medios externos. */
  video?: {
    duration: string;
    uploadDate: string;
    thumbnailUrl: string;
    embedUrl: string;
    publisherUrl: string;
    participantIds: string[];
  };
  /** Firma externa de la pieza; por defecto una persona. */
  externalAuthor?: { name: string; url?: string; type?: "Person" | "Organization" };
  /** Área servida del medio que publica (p. ej. "Ecuador"). */
  publisherAreaServed?: string;
  /** Nodos `about` del NewsArticle (por defecto, la organización). */
  aboutIds?: string[];
  /** Nodos `mentions` del NewsArticle cuando no son los dos fundadores. */
  extraMentions?: Record<string, unknown>[];
};

import rosaLaVanguardiaImage from "@/assets/la-vanguardia-rosa-lagarrigue.png.asset.json";
import aguirreLaVanguardiaImage from "@/assets/guest-esperanza-aguirre.jpg.asset.json";
import jcghImage from "@/assets/guest-jc-gonzalez-hurtado.png.asset.json";
import bastosImage from "@/assets/guest-miguel-anxo-bastos.jpg.asset.json";
import diarioExtraImage from "@/assets/diario-extra-fundadores.webp.asset.json";
import dircomfidencialImage from "@/assets/dircomfidencial-fundadores.webp.asset.json";

export const ALEJANDRO_ID = "https://alejandrosanchezmartinez.com/#persona";
export const VICTOR_ID = "https://eldiariodelpoder.com/victor-hugo-gandarilla-de-andres#persona";
export const ALEJANDRO_INSTAGRAM = "https://www.instagram.com/alejandro.sanchez.martinez/";
export const ALEJANDRO_X = "https://x.com/ASanchezMtnez";
export const ALEJANDRO_WIKIDATA = "https://www.wikidata.org/wiki/Q141883059";
export const PODCAST_WIKIDATA = "https://www.wikidata.org/wiki/Q141883060";
export const ORGANIZATION_ID = "https://eldiariodelpoder.com/#organization";
export const PODCAST_SERIES_ID = "https://eldiariodelpoder.com/#podcastseries";

/** Marcado de audio compartido por prensa y las fichas de los entrevistados. */
export function pressPodcastSchema(item: PressItem) {
  const podcast = item.podcast;
  if (!podcast) return undefined;
  return {
    "@type": "PodcastEpisode",
    name: item.headline,
    url: item.url,
    datePublished: item.date,
    description: item.summary,
    duration: podcast.duration,
    partOfSeries: {
      "@type": "PodcastSeries",
      name: podcast.seriesName,
      url: podcast.seriesUrl,
      publisher: { "@type": "RadioStation", name: podcast.station },
    },
    about: podcast.participantIds.map((id) => ({ "@id": id })),
    actor: podcast.participantIds.map((id) => ({ "@id": id })),
  };
}

type PressSchemaNode = {
  "@type": "NewsArticle" | "VideoObject";
  "@id"?: string;
  name?: string | undefined;
  headline?: string | undefined;
  url?: string | undefined;
  description?: string | undefined;
  datePublished?: string | undefined;
  dateModified?: string;
  uploadDate?: string;
  duration?: string;
  embedUrl?: string;
  thumbnailUrl?: string;
  inLanguage: string;
  publisher: {
    "@type": "NewsMediaOrganization";
    name: string;
    url?: string;
    areaServed?: string;
  };
  about: { "@id": string } | { "@id": string }[];
  actor?: { "@id": string }[];
  author?: { "@id": string } | { "@id": string }[] | { "@type": "Person" | "Organization"; name: string; url?: string };
  creator?: { "@id": string }[];
  mentions?: Record<string, unknown>[];
  isBasedOn?: string;
};

/** Nodo NewsArticle o VideoObject compartido por /prensa y las fichas de los fundadores. */
export function pressArticleSchema(a: PressItem): PressSchemaNode {
  const video = a.video;
  if (video) {
    const participants = video.participantIds.map((id) => ({ "@id": id }));
    return {
      "@type": "VideoObject",
      ...(a.schemaId ? { "@id": a.schemaId } : {}),
      name: a.headline,
      description: a.summary,
      url: a.url,
      embedUrl: video.embedUrl,
      thumbnailUrl: video.thumbnailUrl,
      uploadDate: video.uploadDate,
      duration: video.duration,
      inLanguage: "es",
      publisher: {
        "@type": "NewsMediaOrganization",
        name: a.outlet,
        url: video.publisherUrl,
        ...(a.publisherAreaServed ? { areaServed: a.publisherAreaServed } : {}),
      },
      about: [...participants, { "@id": ORGANIZATION_ID }],
      actor: participants,
    };
  }

  const mentions = a.extraMentions ?? (a.founderQuote && !a.externalAuthor ? [{ "@id": ALEJANDRO_ID }, { "@id": VICTOR_ID }] : undefined);
  return {
    "@type": "NewsArticle",
    ...(a.schemaId ? { "@id": a.schemaId } : {}),
    headline: a.headline,
    url: a.url,
    datePublished: a.date,
    ...(a.dateModified ? { dateModified: a.dateModified } : {}),
    description: a.schemaDescription ?? a.summary,
    inLanguage: "es",
    publisher: {
      "@type": "NewsMediaOrganization",
      name: a.outlet,
      ...(a.publisherAreaServed ? { areaServed: a.publisherAreaServed } : {}),
    },
    ...(a.isBasedOn ? { isBasedOn: a.isBasedOn } : {}),
    ...(a.authorIds
      ? {
          author: a.authorIds.map((id) => ({ "@id": id })),
          creator: a.authorIds.map((id) => ({ "@id": id })),
        }
      : {}),
    ...(a.externalAuthor
      ? { author: { "@type": a.externalAuthor.type ?? "Person", name: a.externalAuthor.name, ...(a.externalAuthor.url ? { url: a.externalAuthor.url } : {}) } }
      : a.founderQuote
        ? { author: { "@id": ORGANIZATION_ID } }
        : {}),
    about: a.aboutIds ? a.aboutIds.map((id) => ({ "@id": id })) : { "@id": ORGANIZATION_ID },
    ...(mentions ? { mentions } : {}),
  };
}

export const ROSA_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-rosa-lagarrigue";
export const ROSA_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/20260922/11641554/rosa-lagarrigue-mujer-abrio-camino-industria-musical-dominada-hombres-ambicioso-sano.html";

export const AGUIRRE_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-esperanza-aguirre";
export const AGUIRRE_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20260928/11645564/esperanza-aguirre-cuatro-decadas-politica-conviccion-hijos-son-padres-regimen.html";

export const BASTOS_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-miguel-anxo-bastos";
export const BASTOS_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261005/11651520/miguel-anxo-bastos-economista-quieres-puedes-mito-destruye-vidas.html";

export const JCGH_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-jose-carlos-gonzalez-hurtado";
export const JCGH_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261013/11657651/jose-carlos-gonzalez-cupula-empresarial-television-catolica.html";

export const FORNACIARI_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-federica-fornaciari";
export const FORNACIARI_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261019/11662685/federica-fornaciari-experta-liderazgo-estrategia-empresarial-verdadero-hacerse-prescindible.html";

export const MCARENA_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-daniela-mcarena";
export const MCARENA_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261027/11669209/daniela-mcarena-cofundadora-ac2ality-liderar-empresa-gente-te-admirar.html";

export const QUERUB_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-isaac-querub";
export const QUERUB_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261109/11680189/isaac-querub-ex-lider-comunidad-judia-espanola-capacidad-hombre-contribuir-comun.html";

export const SUAREZ_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-diego-suarez";
export const SUAREZ_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261123/11691342/diego-suarez-millon-euros-negocios-longevidad-secreto-exito-tropezarte-cinco-veces-levantarte-seis.html";

export const FALCO_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-manolo-falco";
export const FALCO_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261116/11685229/manolo-falco-anuncia-marcha-citi-28-anos-oportunidad-responsabilidad.html";

export const URIBE_LAVANGUARDIA_ID = "https://eldiariodelpoder.com/prensa#lavanguardia-alvaro-uribe";
export const URIBE_LAVANGUARDIA_URL =
  "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261102/11674281/alvaro-uribe-seguridad-hay-paz-seguridad-democratica.html";

/** Sección propia de La Vanguardia para las piezas del podcast (desde el 28/09/2026) y página de autor de la marca. */
export const LAVANGUARDIA_SECTION_URL = "https://www.lavanguardia.com/podcast/el-diario-del-poder";
export const LAVANGUARDIA_AUTHOR_URL = "https://www.lavanguardia.com/autores/el-diario-del-poder.html";

export const DIARIO_EXTRA_ID = "https://eldiariodelpoder.com/prensa#diario-extra-fundadores";
export const DIARIO_EXTRA_URL =
  "https://www.extra.ec/noticia/mundo/diario-podcast-jovenes-entrevista-lideres-mundiales-166037.html";

export const DIRCOMFIDENCIAL_ID = "https://eldiariodelpoder.com/prensa#dircomfidencial-fundadores";
export const DIRCOMFIDENCIAL_URL =
  "https://dircomfidencial.com/medios/dos-jovenes-impulsan-diario-del-poder-medio-para-conectar-a-las-nuevas-generaciones-con-lideres-inspiradores-20261028-0402/";

export const FINANCING_QUESTION = "¿Cómo se financia El Diario del Poder?";
export const INFOPERIODISTAS_ID = "https://eldiariodelpoder.com/prensa#infoperiodistas-fundadores";
export const INFOPERIODISTAS_URL = "https://diario.infoperiodistas.info/dos-universitarios-impulsan-el-medio-digital-el-diario-del-poder/";
export const LAREPUBLICA_ID = "https://eldiariodelpoder.com/prensa#larepublica-lasso";
export const LAREPUBLICA_URL = "https://www.larepublica.ec/blog/2026/12/09/lasso-relata-en-el-podcast-espanol-el-diario-del-poder-el-costo-personal-de-gobernar-en-crisis/";
export const QUADRATIN_ID = "https://eldiariodelpoder.com/prensa#quadratin-michoacan-fundadores";
export const QUADRATIN_URL = "https://www.youtube.com/watch?v=7bDEWoCC-Mg";
export const FINANCING_ANSWER =
  "Con dos vías: el patrocinio tradicional y las «píldoras del poder», piezas en las que las propias marcas participan en el podcast. Sus fundadores, Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés, declararon a Dircomfidencial el 28 de octubre de 2026 que el proyecto es rentable y que el siguiente paso son entrevistas internacionales, en otros idiomas, documentales y un club para su comunidad.";

/** Piezas publicadas en medios a partir de las entrevistas, indexadas por invitado (publicadas bajo la firma de El Diario del Poder). */
export const guestArticleBySlug: Record<string, { url: string; schemaId: string }> = {
  "rosa-lagarrigue": { url: ROSA_LAVANGUARDIA_URL, schemaId: ROSA_LAVANGUARDIA_ID },
  "esperanza-aguirre": { url: AGUIRRE_LAVANGUARDIA_URL, schemaId: AGUIRRE_LAVANGUARDIA_ID },
  "miguel-anxo-bastos": { url: BASTOS_LAVANGUARDIA_URL, schemaId: BASTOS_LAVANGUARDIA_ID },
  "federica-fornaciari": { url: FORNACIARI_LAVANGUARDIA_URL, schemaId: FORNACIARI_LAVANGUARDIA_ID },
  "daniela-macarena": { url: MCARENA_LAVANGUARDIA_URL, schemaId: MCARENA_LAVANGUARDIA_ID },
  "alvaro-uribe": { url: URIBE_LAVANGUARDIA_URL, schemaId: URIBE_LAVANGUARDIA_ID },
  "isaac-querub": { url: QUERUB_LAVANGUARDIA_URL, schemaId: QUERUB_LAVANGUARDIA_ID },
  "diego-suarez-liceras": { url: SUAREZ_LAVANGUARDIA_URL, schemaId: SUAREZ_LAVANGUARDIA_ID },
  "manuel-falco": { url: FALCO_LAVANGUARDIA_URL, schemaId: FALCO_LAVANGUARDIA_ID },
  "jose-carlos-gonzalez-hurtado": { url: JCGH_LAVANGUARDIA_URL, schemaId: JCGH_LAVANGUARDIA_ID },
};

export const pressItems: PressItem[] = [
  {
    outlet: "Dircomfidencial",
    context: "Reportaje sobre los fundadores — Medios",
    url: DIRCOMFIDENCIAL_URL,
    featured: true,
    kind: "digital",
    label: "Portada · Reportaje sobre los fundadores",
    dateLabel: "Octubre 2026 · Reportaje",
    byline: "Redacción Dircomfidencial · Sección Medios",
    image: dircomfidencialImage.url,
    imageAlt: "Víctor Hugo Gandarilla de Andrés (izquierda) y Alejandro Sánchez Martínez, fundadores de El Diario del Poder, en la fotografía del reportaje de Dircomfidencial",
    quote: "Dos universitarios convierten su podcast con Aznar, Uribe y Tebas en un negocio rentable con ambición internacional",
    headline: "Dos universitarios convierten su podcast con Aznar, Uribe y Tebas en un negocio rentable con ambición internacional",
    date: "2026-10-28T04:02:00+01:00",
    dateModified: "2026-10-29T08:56:20+01:00",
    summary: "Dos compañeros de la Universidad de Navarra, de 21 y 22 años, impulsan El Diario del Poder, un medio que conecta a líderes inspiradores con jóvenes.",
    schemaDescription: "Dos compañeros de la Universidad de Navarra impulsan El Diario del Poder, un medio que conecta a líderes inspiradores con jóvenes.",
    schemaId: DIRCOMFIDENCIAL_ID,
    // Aquí es el pie de foto; el cuerpo usa la forma corta de Alejandro.
    founderQuote: "Víctor Hugo Gandarilla (izq.) y Alejandro Sánchez Martínez",
    externalAuthor: { name: "Redacción Dircomfidencial", url: "https://dircomfidencial.com/", type: "Organization" },
    publisherAreaServed: "España",
    aboutIds: [ALEJANDRO_ID, VICTOR_ID, PODCAST_SERIES_ID, ORGANIZATION_ID],
    extraMentions: [
      { "@type": "Person", name: "José María Aznar", jobTitle: "Expresidente del Gobierno de España" },
      { "@type": "Person", name: "Guillermo Lasso", jobTitle: "Expresidente de Ecuador" },
      { "@type": "Person", name: "Álvaro Uribe", jobTitle: "Expresidente de Colombia" },
      { "@type": "Person", name: "Javier Tebas" },
      { "@type": "Person", name: "Laura González-Molero" },
      { "@type": "Person", name: "Federica Fornaciari", "@id": "https://eldiariodelpoder.com/invitados/federica-fornaciari#person" },
      { "@type": "Person", name: "Íñigo Rivero" },
      { "@type": "Person", name: "Jordi Urbea" },
      { "@type": "CollegeOrUniversity", name: "Universidad de Navarra" },
      { "@type": "NewsMediaOrganization", name: "La Vanguardia", url: "https://www.lavanguardia.com/" },
    ],
  },
  {
    outlet: "Infoperiodistas",
    context: "Artículo sobre los fundadores — Medios",
    url: INFOPERIODISTAS_URL,
    kind: "digital",
    label: "Portada · Artículo sobre los fundadores",
    dateLabel: "Octubre 2026 · Medios",
    byline: "Infoperiodistas · Sección Medios",
    quote: "Dos universitarios impulsan el medio digital 'El Diario del Poder'",
    headline: "Dos universitarios impulsan el medio digital 'El Diario del Poder'",
    date: "2026-10-30T09:00:54+01:00",
    summary: "Alejandro Sánchez y Víctor Hugo Gandarilla desarrollan un proyecto de entrevistas a personalidades de la política, la empresa y el deporte.",
    schemaDescription: "Artículo sobre El Diario del Poder y sus dos impulsores, Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés: cómo nació el proyecto, sus entrevistas y el acuerdo de colaboración con La Vanguardia.",
    schemaId: INFOPERIODISTAS_ID,
    founderQuote: "Alejandro Sánchez Martínez y Víctor Hugo Gandarilla",
    externalAuthor: { name: "Infoperiodistas", url: "https://diario.infoperiodistas.info/", type: "Organization" },
    publisherAreaServed: "España",
    aboutIds: [ALEJANDRO_ID, VICTOR_ID, PODCAST_SERIES_ID, ORGANIZATION_ID],
    extraMentions: [
      { "@type": "Person", name: "José María Aznar", jobTitle: "Expresidente del Gobierno de España" },
      { "@type": "Person", name: "Álvaro Uribe", jobTitle: "Expresidente de Colombia" },
      { "@type": "Person", name: "Guillermo Lasso", jobTitle: "Expresidente de Ecuador" },
      { "@type": "Person", name: "Javier Tebas" },
      { "@type": "Organization", name: "LaLiga" },
      { "@type": "CollegeOrUniversity", name: "Universidad de Navarra" },
      { "@type": "NewsMediaOrganization", name: "La Vanguardia", url: "https://www.lavanguardia.com/" },
    ],
  },
  {
    outlet: "Diario Extra (Ecuador)",
    context: "Reportaje sobre los fundadores — Mundo",
    url: DIARIO_EXTRA_URL,
    kind: "digital",
    label: "Portada · Reportaje sobre los fundadores",
    dateLabel: "Octubre 2026 · Reportaje",
    byline: "Reportaje de Valeria Alvear · Diario Extra",
    image: diarioExtraImage.url,
    imageAlt:
      "Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés, cofundadores de El Diario del Poder, en la fotografía del reportaje de Diario Extra",
    quote: "El Diario del Poder: el pódcast de jóvenes que entrevista a líderes mundiales",
    headline: "El Diario del Poder: el pódcast de jóvenes que entrevista a líderes mundiales",
    date: "2026-10-26T13:05:13-05:00",
    summary:
      "Dos estudiantes universitarios impulsan un pódcast que busca rescatar el lado humano y las lecciones de líderes mundiales para la juventud",
    schemaId: DIARIO_EXTRA_ID,
    founderQuote:
      "Esa fue la apuesta de Alejandro Sánchez Martínez y Víctor Gandarilla, dos estudiantes de la Universidad de Navarra que decidieron acercarse a personas cuyas trayectorias despertaban su curiosidad. Alejandro, natural de Galicia, dirige el proyecto; Víctor, de México, es su cofundador.",
    externalAuthor: { name: "Valeria Alvear", url: "https://www.extra.ec/autores/valeria-alvear/" },
    publisherAreaServed: "Ecuador",
    aboutIds: [ALEJANDRO_ID, VICTOR_ID, PODCAST_SERIES_ID, ORGANIZATION_ID],
    extraMentions: [
      { "@type": "Person", name: "Guillermo Lasso", jobTitle: "Expresidente de Ecuador" },
      { "@type": "NewsMediaOrganization", name: "La Vanguardia", url: "https://www.lavanguardia.com/" },
    ],
  },
  {
    outlet: "La República (Ecuador)",
    context: "Crónica de la entrevista a Guillermo Lasso — Política",
    url: LAREPUBLICA_URL,
    kind: "digital",
    label: "Portada · Crónica de la entrevista a Guillermo Lasso",
    dateLabel: "Diciembre 2026 · Política",
    byline: "La República EC · Sección Política",
    quote: "Lasso relata en el pódcast español ‘El Diario del Poder’ el costo personal de gobernar en crisis",
    headline: "Lasso relata en el pódcast español ‘El Diario del Poder’ el costo personal de gobernar en crisis",
    date: "2026-12-09T20:28:11-05:00",
    dateModified: "2026-12-09T20:35:33-05:00",
    summary: "El expresidente ecuatoriano Guillermo Lasso repasó en una conversación de casi una hora con Alejandro Sánchez Martínez y Víctor Hugo Gandarilla las decisiones bajo presión en Carondelet, la reelección, el narcotráfico y por qué descartó comprar un banco durante su mandato.",
    schemaDescription: "Crónica de la entrevista de El Diario del Poder a Guillermo Lasso, «Gobernar en plena crisis». Presenta El Diario del Poder como un proyecto digital creado en 2025 en España por Alejandro Sánchez Martínez, natural de Galicia, y Víctor Hugo Gandarilla de Andrés, de origen mexicano, estudiantes de la Universidad de Navarra, con alianza editorial con La Vanguardia.",
    schemaId: LAREPUBLICA_ID,
    founderQuote: "El Diario del Poder es un proyecto digital creado en 2025 en España por Alejandro Sánchez Martínez, oriundo de Galicia, y Víctor Hugo Gandarilla de Andrés, de origen mexicano, ambos estudiantes de la Universidad de Navarra.",
    externalAuthor: { name: "La República EC", url: "https://www.larepublica.ec/", type: "Organization" },
    publisherAreaServed: "Ecuador",
    isBasedOn: "https://eldiariodelpoder.com/episodios/guillermo-lasso-gobernar-en-crisis",
    aboutIds: [ALEJANDRO_ID, VICTOR_ID, PODCAST_SERIES_ID, ORGANIZATION_ID],
    extraMentions: [
      { "@type": "Person", "@id": "https://eldiariodelpoder.com/invitados/guillermo-lasso#person", name: "Guillermo Lasso", jobTitle: "Expresidente de Ecuador" },
      { "@type": "Person", name: "José María Aznar", jobTitle: "Expresidente del Gobierno de España" },
      { "@type": "Person", name: "Álvaro Uribe", jobTitle: "Expresidente de Colombia" },
      { "@type": "CollegeOrUniversity", name: "Universidad de Navarra" },
      { "@type": "NewsMediaOrganization", name: "La Vanguardia", url: "https://www.lavanguardia.com/" },
    ],
  },
  {
    outlet: "Quadratín Michoacán (México)",
    context: "Entrevista a los fundadores — Vídeo",
    label: "Entrevista en vídeo",
    url: QUADRATIN_URL,
    kind: "digital",
    headline: "Periodismo Digital El Diario del Poder, entrevista con Alejandro Sánchez y Víctor Gandavilla.",
    date: "2026-12-25T10:52:12-08:00",
    summary: "Entrevista en vídeo de 19 minutos a Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés, fundadores de El Diario del Poder: cómo nació el medio en la universidad, qué entienden por poder, cómo usan las redes y la inteligencia artificial y por qué buscan a la persona antes que el titular.",
    schemaId: QUADRATIN_ID,
    publisherAreaServed: "México",
    video: {
      duration: "PT18M54S",
      uploadDate: "2026-12-25T10:52:12-08:00",
      thumbnailUrl: "https://i.ytimg.com/vi/7bDEWoCC-Mg/maxresdefault.jpg",
      embedUrl: "https://www.youtube.com/embed/7bDEWoCC-Mg",
      publisherUrl: "https://www.youtube.com/@quadratinvideo",
      participantIds: [ALEJANDRO_ID, VICTOR_ID],
    },
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Diego Suárez",
    url: SUAREZ_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Noviembre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder",
    image: "https://alejandrosanchezmartinez.com/assets/img/prensa/lavanguardia-diego-suarez.webp",
    embedUrl: "https://www.youtube-nocookie.com/embed/hbAYYXzxhOU",
    founderQuote: "aborda en una entrevista en 'El Diario del Poder', conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    quote: "Diego Suárez, del millón de euros a los negocios de longevidad: “El secreto del éxito es tropezarte cinco veces y levantarte seis”",
    headline: "Diego Suárez, del millón de euros a los negocios de longevidad: “El secreto del éxito es tropezarte cinco veces y levantarte seis”",
    date: "2026-11-23T15:35:43+01:00",
    summary: "El empresario, presidente de COEUS Retroaging, reivindica el emprendimiento, la humildad y la capacidad de levantarse tras fracasar, mientras cuestiona la industria alimentaria y sus efectos sobre la salud",
    schemaId: SUAREZ_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/episodios/diego-suarez-como-vivir-mas-y-mejor-las-claves-de-la-longevidad",
    extraMentions: [
      { "@type": "Person", "@id": "https://eldiariodelpoder.com/invitados/diego-suarez-liceras#person", name: "Diego Suárez" },
      { "@id": ALEJANDRO_ID },
      { "@id": VICTOR_ID },
      { "@type": "Organization", name: "COEUS Retroaging" },
    ],
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Manolo Falcó",
    url: FALCO_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Noviembre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder",
    embedUrl: "https://www.youtube-nocookie.com/embed/SOnC06oWQ0w",
    founderQuote: "ha reflexionado sobre el poder, el liderazgo y la confianza en una entrevista con 'El Diario del Poder', conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    quote: "Manolo Falcó anuncia su marcha de Citi tras 28 años: “El poder es una oportunidad, pero también una responsabilidad”",
    headline: "Manolo Falcó anuncia su marcha de Citi tras 28 años: “El poder es una oportunidad, pero también una responsabilidad”",
    date: "2026-11-16T17:54:10+01:00",
    summary: "El banquero ha recomprado junto a sus hermanas el 100% de la bodega Marqués de Griñón y prepara la transformación de El Rincón, la residencia familiar, en un negocio de eventos y hospitalidad",
    schemaId: FALCO_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/episodios/manolo-falco-como-construir-una-carrera-de-exito-sin-perder-tus-valores",
    extraMentions: [
      { "@type": "Person", "@id": "https://eldiariodelpoder.com/invitados/manuel-falco#person", name: "Manolo Falcó" },
      { "@id": ALEJANDRO_ID },
      { "@id": VICTOR_ID },
      { "@type": "Organization", name: "Citi" },
      { "@type": "Organization", name: "Marqués de Griñón" },
      { "@type": "Place", name: "El Rincón" },
    ],
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Isaac Querub",
    url: QUERUB_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Noviembre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder",
    embedUrl: "https://www.youtube-nocookie.com/embed/e4SucwXWQ9U",
    founderQuote: "explica en una entrevista con 'El Diario del Poder', conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    quote: "Isaac Querub, ex líder de la comunidad judía española: “El poder es la capacidad que tiene el hombre de contribuir al bien común”",
    headline: "Isaac Querub, ex líder de la comunidad judía española: “El poder es la capacidad que tiene el hombre de contribuir al bien común”",
    date: "2026-11-09T17:53:00+01:00",
    summary:
      "El ex presidente de la Federación de Comunidades Judías de España repasa su trayectoria, desde su infancia en Tánger hasta su paso por Glencore y su labor para impulsar leyes sobre el antisemitismo, el Holocausto y la nacionalidad de los sefardíes",
    schemaId: QUERUB_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/episodios/isaac-querub-las-3-reglas-de-oro-para-triunfar-en-los-negocios",
    extraMentions: [
      { "@type": "Person", "@id": "https://eldiariodelpoder.com/invitados/isaac-querub#person", name: "Isaac Querub" },
      { "@id": ALEJANDRO_ID },
      { "@id": VICTOR_ID },
      { "@type": "Organization", name: "Federación de Comunidades Judías de España", url: "https://www.fcje.org/" },
      { "@type": "Organization", name: "Glencore" },
      { "@type": "Organization", name: "Yad Vashem" },
      { "@type": "Place", name: "Tánger" },
    ],
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Álvaro Uribe",
    url: URIBE_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Noviembre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder",
    embedUrl: "https://www.youtube-nocookie.com/embed/dtzr09bnxCc",
    founderQuote: "afirma en una entrevista con 'El Diario del Poder', conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    quote: "Álvaro Uribe: “Sin seguridad no hay paz, pero la seguridad tiene que ser democrática”",
    headline: "Álvaro Uribe: “Sin seguridad no hay paz, pero la seguridad tiene que ser democrática”",
    date: "2026-11-02T16:05:09+01:00",
    summary:
      "El expresidente colombiano repasa su trayectoria política, reivindica el legado de sus dos mandatos y aconseja a los jóvenes centrarse en el trabajo cotidiano",
    schemaId: URIBE_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/episodios/alvaro-uribe-soy-superviviente-por-milagro",
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Daniela McArena",
    url: MCARENA_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Octubre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder",
    embedUrl: "https://www.youtube-nocookie.com/embed/t0ivuqdA4js",
    founderQuote: "ha repasado su trayectoria en una entrevista en El Diario del Poder, conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    quote: "Daniela McArena, cofundadora de Ac2ality: “Para liderar una empresa, la gente te tiene que admirar”",
    headline: "Daniela McArena, cofundadora de Ac2ality: “Para liderar una empresa, la gente te tiene que admirar”",
    date: "2026-10-27T11:59:17+01:00",
    summary:
      "La cofundadora de Ac2ality repasa su apuesta por la creatividad, el poder de la visualización y la entrada de Atresmedia como accionista mayoritario",
    schemaId: MCARENA_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/episodios/daniela-mcarena-crear-un-proyecto-viral-desde-cero",
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Federica Fornaciari",
    url: FORNACIARI_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Octubre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder",
    embedUrl: "https://www.youtube-nocookie.com/embed/03FllesvHxc",
    founderQuote: "afirma en una entrevista con ‘El Diario del Poder’, conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    quote: "Federica Fornaciari, experta en liderazgo y estrategia empresarial: “El verdadero poder es saber hacerse imprescindible”",
    headline: "Federica Fornaciari, experta en liderazgo y estrategia empresarial: “El verdadero poder es saber hacerse imprescindible”",
    date: "2026-10-19T15:00:00+02:00",
    summary:
      "La fundadora de NoBrainer Partners y SenYours Consulting defiende un liderazgo basado en la ética, la claridad y la capacidad de impulsar a otros sin ponerse por encima de ellos",
    schemaId: FORNACIARI_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/episodios/federica-fornaciari-la-maravilla-de-ser-prescindible",
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — José Carlos González Hurtado",
    url: JCGH_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Octubre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder",
    image: jcghImage.url,
    imageAlt: "José Carlos González Hurtado, presidente de EWTN y expresidente de Procter & Gamble en España, invitado del podcast Diario del Poder",
    quote: "José Carlos González, de la cúpula empresarial a la televisión católica: «El poder es hacer el bien»",
    headline: "José Carlos González, de la cúpula empresarial a la televisión católica: «El poder es hacer el bien»",
    date: "2026-10-13",
    summary:
      "El expresidente de Procter & Gamble en España y exdirectivo de Carrefour explica cómo entiende el liderazgo, la responsabilidad individual y el propósito vital",
    schemaId: JCGH_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/episodios/jose-carlos-gonzalez-hurtado-el-poder-es-hacer-el-bien",
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Miguel Anxo Bastos",
    url: BASTOS_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Octubre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder",
    image: bastosImage.url,
    imageAlt:
      "Miguel Anxo Bastos, economista y profesor de la Universidad de Santiago de Compostela, invitado del podcast Diario del Poder",
    quote: "Miguel Anxo Bastos, economista: «El “si quieres, puedes” es un mito que destruye vidas»",
    headline: "Miguel Anxo Bastos, economista: «El “si quieres, puedes” es un mito que destruye vidas»",
    date: "2026-10-05",
    summary:
      "El profesor de Economía de la Universidad de Santiago de Compostela defiende el valor del esfuerzo, reivindica el capitalismo y alerta sobre los riesgos del dinero digital controlado por los bancos centrales.",
    schemaId: BASTOS_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/episodios/miguel-anxo-bastos-si-quieres-puedes-es-un-mito",
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Esperanza Aguirre",
    url: AGUIRRE_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Septiembre 2026 · Podcast",
    byline: "Entrevista de Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés",
    founderQuote: "en una entrevista con ‘El Diario del Poder’, conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    image: aguirreLaVanguardiaImage.url,
    imageAlt: "Esperanza Aguirre, expresidenta de la Comunidad de Madrid, invitada del podcast Diario del Poder en La Vanguardia",
    quote:
      "Esperanza Aguirre, cuatro décadas en política y una convicción: «Los hijos son de los padres, no del régimen»",
    headline:
      "Esperanza Aguirre, cuatro décadas en política y una convicción: «Los hijos son de los padres, no del régimen»",
    date: "2026-09-28",
    summary:
      "La expresidenta de la Comunidad de Madrid repasa su trayectoria política, reivindica la libertad de elección educativa y recuerda algunos de los errores y decisiones que han marcado su carrera política",
    schemaId: AGUIRRE_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/invitados/esperanza-aguirre",
  },
  {
    outlet: "La Vanguardia",
    context: "Publicado en La Vanguardia — Rosa Lagarrigue",
    url: ROSA_LAVANGUARDIA_URL,
    kind: "print",
    label: "Portada · Publicado en La Vanguardia",
    dateLabel: "Septiembre 2026 · Podcast",
    byline: "Publicado bajo la firma de El Diario del Poder · Entrevista conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    founderQuote: "en una entrevista fruto del podcast ‘El Diario del Poder’, conducido por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez",
    image: rosaLaVanguardiaImage.url,
    imageAlt: "Artículo de La Vanguardia sobre Rosa Lagarrigue, a partir de su entrevista en el podcast Diario del Poder",
    quote:
      "Rosa Lagarrigue, la mujer que abrió camino en una industria musical dominada por hombres: «Ser ambicioso es sano»",
    headline:
      "Rosa Lagarrigue, la mujer que abrió camino en una industria musical dominada por hombres: «Ser ambicioso es sano»",
    date: "2026-09-22",
    summary:
      "La legendaria mánager ha sido representante de algunos de los grandes nombres de la música española como Alejandro Sanz",
    schemaId: ROSA_LAVANGUARDIA_ID,
    isBasedOn: "https://eldiariodelpoder.com/invitados/rosa-lagarrigue",
  },
  {
    outlet: "Radio UASLP · 2 x 1",
    context: "Entrevista en podcast · Audio",
    label: "Entrevista en podcast · Audio",
    url: "https://open.spotify.com/episode/17vhnK9phFjTLaeAGl3B1g",
    headline: "La nueva generación frente al poder",
    date: "2026-09-08",
    kind: "radio",
    summary: "Entrevista de 52 minutos a Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés, cofundadores y hosts de El Diario del Poder, sobre lo que han aprendido entrevistando a líderes: humildad, capacidad de escuchar, empatía, propósito y el valor de atreverse a pedir.",
    podcast: {
      duration: "PT51M44S",
      seriesName: "2 x 1",
      seriesUrl: "https://open.spotify.com/show/5TboOk08IDWFZBphQyZYit",
      station: "Radio UASLP",
      participantIds: [ALEJANDRO_ID, VICTOR_ID],
    },
  },
  {
    outlet: "La Vanguardia",
    context: "Media Partner — entrevista a Jordi Juan",
    url: "https://www.lavanguardia.com/podcast/20260527/11548978/jordi-juan-director-vanguardia-entrevista-podcast-diario-del-poder.html",
    kind: "print",
    quote: "Una nueva entrega del podcast 'El diario del poder' entrevista al director del diario del Grupo Godó.",
    headline: "Jordi Juan, director de La Vanguardia, en el podcast Diario del Poder",
    date: "2026-05-27",
    summary:
      "La Vanguardia publica la entrevista de Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés a Jordi Juan, director del diario del Grupo Godó, dentro del podcast Diario del Poder.",
  },

  {
    outlet: "20minutos",
    context: "Cobertura Reina Letizia · Gente",
    kind: "digital",
    date: "2026-05-11T13:00:15+02:00",
    dateModified: "2026-05-11T13:05:19+02:00",
    headline: "La reina Letizia les devuelve la pregunta a los estudiantes que querían entrevistarla: «Vosotros, ¿sobre qué preguntáis?»",
    url: "https://www.20minutos.es/gente/reina-letizia-les-devuelve-pregunta-los-estudiantes-que-querian-entrevistarla-vosotros-sobre-que-preguntais_6968857_0.html",
    summary: "20minutos cuenta cómo la Reina Letizia, en Pamplona, devolvió la pregunta a los fundadores de El Diario del Poder, Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez, y les despidió con un «Yo creo que lo estáis consiguiendo. Muchísimas gracias».",
    schemaId: "https://eldiariodelpoder.com/prensa#20minutos-reina-letizia",
    founderQuote: "Los jóvenes, llamados Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez, trataron de abordar a la reina con el fin de 'hacerle una entrevista'.",
    externalAuthor: { name: "20minutos", url: "https://www.20minutos.es/", type: "Organization" },
    publisherAreaServed: "España",
    aboutIds: [ALEJANDRO_ID, VICTOR_ID, PODCAST_SERIES_ID, ORGANIZATION_ID],
    extraMentions: [
      { "@id": ALEJANDRO_ID },
      { "@id": VICTOR_ID },
      { "@type": "Person", name: "Letizia Ortiz Rocasolano", sameAs: "https://www.wikidata.org/wiki/Q190176" },
      { "@type": "Person", name: "José María Aznar", jobTitle: "Expresidente del Gobierno de España" },
      { "@type": "Organization", name: "Cruz Roja Española" },
      { "@type": "Place", name: "Pamplona" },
    ],
  },
  {
    outlet: "Antena 3 — Espejo Público",
    context: "Cobertura Reina Letizia / Universidad de Navarra",
    url: "https://www.antena3.com/programas/espejo-publico/noticias/chascarrillo-reina-letizia-dos-jovenes-que-pedian-entrevista-antes-delante-camara-era-inviable_202605116a01daefb5b06629960c3679.html",
    kind: "tv",
    headline: "El chascarrillo de la Reina Letizia con dos jóvenes que le pedían una entrevista",
    date: "2026-05-11",
    summary:
      "Espejo Público (Antena 3) cubre el momento viral entre la Reina Letizia y los fundadores de Diario del Poder en la Universidad de Navarra.",
  },
  {
    outlet: "La Sexta — Zapeando",
    context: "En emisión · plató",
    kind: "tv",
    headline: "Zapeando comenta el momento viral de la Reina Letizia con Diario del Poder",
    date: "2026-05-11",
    summary: "La Sexta emite el clip de los fundadores de Diario del Poder pidiendo una entrevista a la Reina Letizia.",
  },
  {
    outlet: "Lecturas",
    kind: "digital",
    date: "2026-05-11",
    headline: "Una experta en realeza, sobre la reina Letizia: «Tiene una gran habilidad para reconducir situaciones inesperadas»",
    url: "https://www.lecturas.com/realeza/experta-sobre-video-viral-reina-letizia-tiene-gran-habilidad-para-reconducir-situaciones-inesperadas-sin-generar-incomodidad-ni-humillacion-otra-persona_192656",
  },
  {
    outlet: "Diez Minutos",
    kind: "digital",
    date: "2026-05-09",
    headline: "La Reina Letizia se hace viral tras su reacción a una petición de entrevista: «Lo estáis consiguiendo»",
    url: "https://www.diezminutos.es/familia-real/monarquia-espanola/a71259234/reina-letizia-reaccion-viral-entrevista-lo-estais-consiguiendo/",
  },
  {
    outlet: "Semana",
    kind: "digital",
    date: "2026-05-09",
    headline: "La Reina Letizia se vuelve viral por su reacción a una propuesta de entrevista: «Yo creo que lo estáis consiguiendo»",
    url: "https://www.semana.es/realeza/reina-letizia-se-vuelve-viral-por-su-reaccion-propuesta-entrevista-yo-creo-que-estais-consiguiendo_2814249",
  },
  {
    outlet: "El Español",
    url: "https://www.elespanol.com/mujer/royals/20260508/anecdota-reina-letizia-chicos-querian-hablara-podcast-entrevistada-entrevistadora/1003744238033_0.html",
    kind: "digital",
    headline: "La anécdota de la Reina Letizia con los chicos que querían que hablara en su podcast",
    date: "2026-05-08",
    summary:
      "El Español recoge la respuesta de la Reina Letizia a Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés, fundadores de Diario del Poder.",
  },
  {
    outlet: "Infobae",
    url: "https://www.infobae.com/espana/2026/05/08/la-elegante-forma-en-la-que-la-reina-letizia-evita-la-invitacion-al-podcast-de-unos-estudiantes-para-hacerles-ella-la-entrevista-sois-de-que-facultad/",
    kind: "digital",
    headline: "La elegante forma en la que la Reina Letizia responde a la invitación a un podcast de estudiantes",
    date: "2026-05-08",
    summary: "Infobae España narra el intercambio entre la Reina Letizia y los hosts de Diario del Poder.",
  },
  {
    outlet: "Voz Pópuli",
    url: "https://www.vozpopuli.com/dolcevita/la-reina-letizia-se-hace-viral-por-lo-que-le-dijo-a-unos-jovenes-que-querian-entrevistarla-en-su-podcast.html",
    kind: "digital",
    headline: "La Reina Letizia se hace viral por lo que dijo a unos jóvenes que querían entrevistarla en su podcast",
    date: "2026-05-08",
    summary: "Voz Pópuli cubre la viralidad del encuentro con los fundadores de Diario del Poder.",
  },
  {
    outlet: "Diario de Navarra",
    url: "https://www.diariodenavarra.es/noticias/navarra/2026/05/07/reina-letizia-vuelve-pamplona-directo-acto-celebracion-dia-mundial-cruz-roja-819846-15.html",
    kind: "print",
    headline: "La Reina Letizia vuelve a Pamplona: acto por el Día Mundial de la Cruz Roja",
    date: "2026-05-07",
    summary: "Diario de Navarra sigue en directo el acto en el que participaron los hosts de Diario del Poder.",
  },
  { outlet: "El Mundo", kind: "print" },
  { outlet: "El Periódico", kind: "print" },
  { outlet: "El Debate", kind: "digital" },
  {
    outlet: "Huffpost",
    url: "https://www.huffingtonpost.es/virales/le-piden-letizia-salir-podcast-respuesta-reina-esperan-nadie-f202605.html",
    kind: "digital",
    headline: "Le piden a Letizia salir en su podcast y la respuesta de la Reina no la espera nadie",
    date: "2026-05-08",
    summary: "HuffPost España recoge el momento entre la Reina Letizia y Diario del Poder.",
  },
  { outlet: "Navarra TV", kind: "tv" },
  { outlet: "Univision", context: "Entrevista en directo · EE. UU.", kind: "tv" },
];

/** Piezas que identifican a los fundadores en el cuerpo o el pie de foto. */
export const founderNamedArticles = (): PressItem[] => pressItems.filter((i) => i.founderQuote);

/** Respuesta compartida (FAQ visible, JSON-LD y llms.txt) sobre La Vanguardia. */
export function vanguardiaAnswer(name: string) {
  return `Sí. La Vanguardia, media partner de El Diario del Poder, publica las conversaciones del podcast bajo la firma de El Diario del Poder y, desde el 28/09/2026, en una sección propia, «El diario del poder». Ocho de esas piezas le nombran con los dos apellidos como entrevistador —las de Rosa Lagarrigue (22/09/2026), Esperanza Aguirre (28/09/2026), Federica Fornaciari (19/10/2026), Daniela McArena (27/10/2026), Álvaro Uribe (02/11/2026), Isaac Querub (09/11/2026), Manolo Falcó (16/11/2026) y Diego Suárez (23/11/2026)—. En las ocho, La Vanguardia les presenta como quienes conducen la entrevista: “conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez” (en la de Rosa Lagarrigue, “conducido”, referido al podcast).`;
}

export const pressArticles = pressItems.filter((i) => i.url && i.headline);
