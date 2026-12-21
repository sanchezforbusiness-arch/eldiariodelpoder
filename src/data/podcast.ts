import jordiJuanAssetEp from "@/assets/guest-jordi-juan.png.asset.json";
import rosaAssetEp from "@/assets/guest-rosa-lagarrigue.png.asset.json";
import aguirreAssetEp from "@/assets/guest-esperanza-aguirre.jpg.asset.json";
import jcghAssetEp from "@/assets/guest-jc-gonzalez-hurtado.png.asset.json";
import bastosAssetEp from "@/assets/guest-miguel-anxo-bastos.jpg.asset.json";
import andresImg from "@/assets/bts-andres-rodriguez.webp";
import lassoImg from "@/assets/bts-guillermo-lasso.webp";
import aznarImg from "@/assets/bts-aznar-dialogos.webp";
import echavarrenImg from "@/assets/guest-echavarren.webp";
import fornaciariImg from "@/assets/guest-8.webp";
import danielaAssetEp from "@/assets/guest-daniela-macarena.png.asset.json";
import { danielaChapters, danielaQuotes, danielaFaq } from "./danielaEpisode";
import { uribeChapters, uribeQuotes, uribeFaq } from "./uribeEpisode";
import { querubChapters, querubQuotes, querubFaq } from "./querubEpisode";
import { falcoChapters, falcoQuotes, falcoFaq } from "./falcoEpisode";
import { suarezChapters, suarezQuotes, suarezFaq } from "./suarezEpisode";
import { castanonChapters, castanonQuotes, castanonFaq, CASTANON_BIO } from "./castanonEpisode";
import { villarejoChapters, villarejoQuotes, villarejoFaq, VILLAREJO_BIO } from "./villarejoEpisode";

const jordiJuanImg = jordiJuanAssetEp.url;

export type EpisodeEntry = {
  /** Número de orden mostrado en la interfaz (calculado por fecha, 01 = más reciente) */
  n: string;
  /** Número real y permanente del episodio en la serie (1 = el primero grabado) */
  episodeNumber: number;
  /** Imagen de portada del episodio */
  image: string;
  /** URL slug: /episodios/<slug> */
  slug: string;
  /** ID del vídeo de YouTube del episodio, si está en el canal */
  youtubeId?: string;
  /** Slug del invitado en /invitados/<guestSlug> */
  guestSlug?: string;
  /** Transcripción en párrafos (pendiente de rellenar) */
  transcript?: string[];
  /** No bajar la primera letra del título al componer el H1 (nombres propios como Forbes) */
  keepTitleCase?: boolean;
  guest: string;
  title: string;
  url: string;
  description: string;
  role?: string;
  date?: string;
  duration?: string;
  durationSeconds?: number;
  chapters?: { start: number; title: string }[];
  quotes?: { text: string; start: number }[];
  faq?: { question: string; answer: string; start?: number }[];
  seoTitle?: string;
  seoDescription?: string;
  videoTitle?: string;
  videoUploadDate?: string;
  /** H1 literal facilitado; si falta, se compone con invitado y título. */
  heading?: string;
  /** Texto alternativo literal de la miniatura; si falta, se usa el del invitado. */
  imageAlt?: string;
  /** Línea de apoyo o patrocinio del episodio, tal como se facilitó. */
  supportNote?: string;
};

const episodesRaw: Omit<EpisodeEntry, "n">[] = [
  {
    episodeNumber: 19,
    image: "https://i.ytimg.com/vi/YoKA_VNC_r0/maxresdefault.jpg",
    imageAlt: "Marcos de Quinto, exvicepresidente mundial de Coca-Cola, en El Diario del Poder",
    slug: "marcos-de-quinto-coca-cola-he-desobedecido-todo",
    youtubeId: "YoKA_VNC_r0",
    guestSlug: "marcos-de-quinto",
    transcript: [],
    guest: "Marcos de Quinto",
    role: "Exvicepresidente ejecutivo y director mundial de marketing de Coca-Cola",
    date: "2026-12-21",
    keepTitleCase: true,
    title: "«Yo he desobedecido todo lo que te puedas imaginar»: Coca-Cola por dentro",
    url: "https://www.youtube.com/watch?v=YoKA_VNC_r0",
    description:
      "Marcos de Quinto entró en Coca-Cola con 23 años tras responder a un anuncio en el periódico y salió 35 años después como vicepresidente ejecutivo y director mundial de marketing. En El Diario del Poder cuenta por qué desobedecía a la central de Atlanta, la historia de Santa Claus y Coca-Cola, la guerra con Red Bull, el «marketing negro», por qué el marketing emocional gana al racional, su definición del poder y su legado: «ser olvidado». Las afirmaciones y cifras son del entrevistado.",
  },
  {
    episodeNumber: 18,
    image: "https://i.ytimg.com/vi/n1yDq8iPGGI/maxresdefault.jpg",
    imageAlt: "Aline Finat, presidenta de la Orden de Malta en España, en El Diario del Poder",
    slug: "aline-finat-el-poder-es-servicio",
    guestSlug: "aline-finat",
    transcript: [],
    guest: "Aline Finat",
    role: "Presidenta de la Orden de Malta en España",
    date: "2026-12-14",
    keepTitleCase: true,
    title: "«El poder es servicio»: dentro de la Orden de Malta",
    url: "https://www.youtube.com/watch?v=n1yDq8iPGGI",
    description:
      "Aline Finat, presidenta de la Orden de Malta en España, explica en El Diario del Poder por qué para ella «el poder es servicio». Habla de los más de 900 años de la Orden, de los «nuestros señores» del Beato Gerardo, de liderar a más de 1.100 voluntarios, de la soledad como gran enfermedad de nuestro siglo, de la fe y de lo que aprendió en Lourdes.",
  },
  {
    episodeNumber: 17,
    image: "https://i.ytimg.com/vi/gtiyBe-uai8/maxresdefault.jpg",
    imageAlt: "Javier Fernández-Castañón, de Palantir, en El Diario del Poder",
    slug: "javier-fernandez-castanon-palantir-espana",
    youtubeId: "gtiyBe-uai8",
    guestSlug: "javier-fernandez-castanon",
    transcript: [],
    guest: "Javier Fernández-Castañón",
    role: "Enterprise Lead de Palantir para España y Portugal",
    date: "2026-12-07",
    duration: "1h 17m 39s",
    durationSeconds: 4659,
    chapters: castanonChapters,
    quotes: castanonQuotes,
    faq: castanonFaq,
    heading: "Javier Fernández-Castañón (Palantir): «Lo único que nos queda es la reputación»",
    supportNote: "Con el apoyo de UNIR (Máster en Ciberseguridad).",
    seoTitle: "Palantir España: Javier Fernández-Castañón rompe el silencio | El Diario del Poder",
    seoDescription:
      "El responsable de Palantir en España y Portugal explica quién controla su tecnología, sus límites en democracia, Ucrania, la IA y tus datos.",
    videoTitle: "Palantir rompe su silencio: Ucrania, la IA y quién puede apagarlo | El Diario Del Poder",
    title: "Palantir rompe su silencio: Ucrania, la IA y quién puede apagarlo",
    url: "https://www.youtube.com/watch?v=gtiyBe-uai8",
    description:
      "¿Quién controla realmente Palantir, la tecnológica más discutida del mundo? Por primera vez, su responsable en España y Portugal, Javier Fernández-Castañón, lo explica en El Diario del Poder: Ucrania, la IA, tus datos y el «kill switch». Palantir lleva 23 años en bolsa sin equipo de comunicación, de marketing ni de ventas. Habla de los límites de Palantir en una democracia, de la soberanía tecnológica europea, del RGPD, del lock-in, de la «ontología» de Palantir y de su consejo a los jóvenes: «Haced cosas». Las afirmaciones y cifras son del entrevistado.",
  },
  {
    episodeNumber: 16,
    image: "https://i.ytimg.com/vi/lzd1-XZZihM/maxresdefault.jpg",
    slug: "jose-manuel-villarejo-rompe-su-silencio",
    youtubeId: "lzd1-XZZihM",
    guestSlug: "jose-manuel-villarejo",
    transcript: [],
    guest: "José Manuel Villarejo",
    role: "Excomisario del Cuerpo Nacional de Policía",
    date: "2026-11-26",
    duration: "1h 34m 01s",
    durationSeconds: 5641,
    chapters: villarejoChapters,
    quotes: villarejoQuotes,
    faq: villarejoFaq,
    seoTitle: "Entrevista a Villarejo: Pedro Sánchez, el CNI y las cloacas del Estado | Diario del Poder",
    seoDescription:
      "Entrevista completa a José Manuel Villarejo: el excomisario rompe su silencio sobre Pedro Sánchez, el CNI, la Corona y las cloacas del Estado.",
    videoTitle: "Villarejo rompe su silencio: Pedro Sánchez, el CNI y las cloacas del Estado | El Diario Del Poder",
    title: "Villarejo rompe su silencio: Pedro Sánchez, el CNI y las cloacas del Estado",
    url: "https://www.youtube.com/watch?v=lzd1-XZZihM",
    description:
      "José Manuel Villarejo, excomisario del Cuerpo Nacional de Policía, rompe su silencio en El Diario del Poder: cuenta su versión sobre las cloacas del Estado, el CNI, Pedro Sánchez, la Corona, los audios, su detención y los años en prisión. Desde su entrada en la policía en los años setenta y el 23-F visto desde una comisaría hasta el informe Veritas, Corinna, Ceuta y Marruecos y aquello de lo que se arrepiente. Las afirmaciones son del entrevistado y se publican como su versión de los hechos. Entrevista íntegra, sin cortes.",
  },
  {
    episodeNumber: 15,
    image: "https://i.ytimg.com/vi/hbAYYXzxhOU/maxresdefault.jpg",
    slug: "diego-suarez-como-vivir-mas-y-mejor-las-claves-de-la-longevidad",
    youtubeId: "hbAYYXzxhOU",
    guestSlug: "diego-suarez-liceras",
    transcript: [],
    guest: "Diego Suárez",
    role: "Presidente de COEUS Retroaging",
    date: "2026-11-23",
    duration: "1h 36m 29s",
    durationSeconds: 5789,
    chapters: suarezChapters,
    quotes: suarezQuotes,
    faq: suarezFaq,
    seoTitle: "Diego Suárez: las claves de la longevidad | Diario del Poder",
    seoDescription:
      "Diego Suárez, presidente de COEUS Retroaging, habla de éxito, fracaso, poder y longevidad: edad biológica, nutrición, fuerza, sol y sueño.",
    videoTitle: "Cómo vivir más y mejor: las claves de la longevidad con Diego Suárez | El Diario Del Poder",
    title: "Cómo vivir más y mejor: las claves de la longevidad",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261123/11691342/diego-suarez-millon-euros-negocios-longevidad-secreto-exito-tropezarte-cinco-veces-levantarte-seis.html",
    description:
      "Diego Suárez Liceras, presidente de COEUS Retroaging, cuenta cómo pasó de una familia humilde y de trabajar en Telefónica con 18 años a ganar su primer millón a los 28, perderlo todo y volver a empezar: «el secreto del éxito es tropezarte cinco veces y levantarte seis». Habla del poder —«cuando tienes demasiado poder, creo que el poder termina corrompiéndote»—, de la diferencia entre lealtad y confianza, de su papel como proveedor de material sanitario durante la pandemia y de longevidad: edad biológica, nutrición, azúcar, ejercicio de fuerza, sol y sueño. Sus opiniones sobre alimentación y salud son valoraciones personales y no sustituyen el consejo médico.",
  },
  {
    episodeNumber: 14,
    image: "https://i.ytimg.com/vi/SOnC06oWQ0w/maxresdefault.jpg",
    slug: "manolo-falco-como-construir-una-carrera-de-exito-sin-perder-tus-valores",
    youtubeId: "SOnC06oWQ0w",
    guestSlug: "manuel-falco",
    transcript: [],
    guest: "Manolo Falcó",
    role: "Presidente de la Banca de Inversión y Corporativa Global de Citi",
    date: "2026-11-16",
    duration: "1h 00m 30s",
    durationSeconds: 3630,
    chapters: falcoChapters,
    quotes: falcoQuotes,
    faq: falcoFaq,
    seoTitle: "Manolo Falcó: carrera de éxito y valores | Diario del Poder",
    seoDescription:
      "Manolo Falcó comparte cómo tomar decisiones, construir confianza y asumir riesgos sin perder la humildad, la familia ni los valores.",
    videoTitle: "Manolo Falcó: Cómo construir una carrera de éxito sin perder tus valores | El Diario Del Poder",
    videoUploadDate: "2026-11-16T06:00:55-08:00",
    title: "Cómo construir una carrera de éxito sin perder tus valores",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261116/11685229/manolo-falco-anuncia-marcha-citi-28-anos-oportunidad-responsabilidad.html",
    description:
      "Manolo Falcó comparte las lecciones que lo llevaron a liderar en la banca internacional: cómo tomar decisiones, construir confianza, asumir riesgos y alcanzar el éxito sin perder la humildad, la familia ni los valores.",
  },
  {
    episodeNumber: 13,
    image: "https://i.ytimg.com/vi/e4SucwXWQ9U/maxresdefault.jpg",
    slug: "isaac-querub-las-3-reglas-de-oro-para-triunfar-en-los-negocios",
    youtubeId: "e4SucwXWQ9U",
    guestSlug: "isaac-querub",
    transcript: [],
    guest: "Isaac Querub",
    role: "Expresidente de la Federación de Comunidades Judías de España",
    date: "2026-11-09",
    duration: "52m 41s",
    durationSeconds: 3161,
    chapters: querubChapters,
    quotes: querubQuotes,
    faq: querubFaq,
    seoTitle: "Isaac Querub: las 3 reglas de oro de los negocios | Diario del Poder",
    seoDescription:
      "Entrevista a Isaac Querub, expresidente de la FCJE: de Tánger a Glencore, las 3 reglas de oro de Marc Rich, el poder, la libertad y las tres leyes.",
    title: "Las 3 reglas de oro para triunfar en los negocios",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261109/11680189/isaac-querub-ex-lider-comunidad-judia-espanola-capacidad-hombre-contribuir-comun.html",
    description:
      "Isaac Querub repasa su trayectoria: de Tánger a Madrid en 1966, el Liceo Francés e ICADE, 22 años en Marc Rich y Glencore —consejero delegado a los 33—, las 3 reglas de oro de Marc Rich («Primera, las relaciones personales. Segundo, las relaciones personales y tercero, las relaciones personales»), qué es el poder, la libertad, sus mentores y las tres leyes aprobadas por unanimidad durante su presidencia de la FCJE. Conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez.",
  },
  {
    episodeNumber: 12,
    image: "https://i.ytimg.com/vi/dtzr09bnxCc/maxresdefault.jpg",
    slug: "alvaro-uribe-soy-superviviente-por-milagro",
    youtubeId: "dtzr09bnxCc",
    guestSlug: "alvaro-uribe",
    transcript: [],
    guest: "Álvaro Uribe",
    role: "Expresidente de Colombia",
    date: "2026-11-02",
    duration: "15m 33s",
    durationSeconds: 933,
    chapters: uribeChapters,
    quotes: uribeQuotes,
    faq: uribeFaq,
    seoTitle: "Álvaro Uribe: «Soy superviviente por milagro» | Diario del Poder",
    seoDescription:
      "Entrevista a Álvaro Uribe, expresidente de Colombia: el país que heredó en 2002, la seguridad democrática, la fe, su legado y su consejo a los jóvenes.",
    title: "Soy superviviente por milagro",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261102/11674281/alvaro-uribe-seguridad-hay-paz-seguridad-democratica.html",
    description:
      "Álvaro Uribe repasa medio siglo de vida pública: nacer en plena violencia política, el país que heredó en 2002 (cuatro millones de colombianos fuera y jóvenes que querían irse «sin tiquete de regreso»), el paso del círculo vicioso al virtuoso («más seguridad, más inversión, menos pobreza»), la seguridad democrática frente a «la seguridad de las viejas dictaduras», la fe, el asesinato de su padre y su legado material e inmaterial. Consejo final a los jóvenes: «Hagan bien lo del día a día». Conducida por Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés.",
  },
  {
    episodeNumber: 11,
    image: danielaAssetEp.url,
    slug: "daniela-mcarena-crear-un-proyecto-viral-desde-cero",
    youtubeId: "t0ivuqdA4js",
    guestSlug: "daniela-macarena",
    transcript: [],
    guest: "Daniela McArena",
    role: "Cofundadora de Ac2ality",
    date: "2026-10-26",
    duration: "1h 01m 07s",
    durationSeconds: 3667,
    chapters: danielaChapters,
    quotes: danielaQuotes,
    faq: danielaFaq,
    seoTitle: "Daniela McArena (Ac2ality): crear un proyecto viral desde cero | Diario del Poder",
    seoDescription:
      "Entrevista a Daniela McArena, cofundadora de Ac2ality: cómo nació, la venta a Atresmedia, cómo lidera y los 29 momentos clave de la conversación.",
    title: "Crear un proyecto viral desde cero",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261027/11669209/daniela-mcarena-cofundadora-ac2ality-liderar-empresa-gente-te-admirar.html",
    description:
      "Daniela McArena es cofundadora de Ac2ality (2020), el medio de noticias en español más seguido de TikTok, con Atresmedia como accionista mayoritario. En esta conversación explica cómo nació Ac2ality, su venta a Atresmedia, cómo lidera a su equipo y el panel de visualización que utiliza desde los diez años. «Para liderar una empresa, la gente te tiene que admirar.»",
  },
  {
    episodeNumber: 10,
    image: fornaciariImg,
    slug: "federica-fornaciari-la-maravilla-de-ser-prescindible",
    youtubeId: "03FllesvHxc",
    guestSlug: "federica-fornaciari",
    transcript: [],
    guest: "Federica Fornaciari",
    role: "Fundadora de NoBrainer Partners y SenYours Consulting",
    date: "2026-10-19",
    title: "La maravilla de ser prescindible",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261019/11662685/federica-fornaciari-experta-liderazgo-estrategia-empresarial-verdadero-hacerse-prescindible.html",
    description:
      "La fundadora de NoBrainer Partners y SenYours Consulting defiende un liderazgo basado en la ética, la claridad y la capacidad de impulsar a otros sin ponerse por encima de ellos. Sobre el poder: «El poder es ser imprescindible solo mientras una persona crece y, cuando llega a su pico, saber quitarte de en medio sin ningún celo. Esa es la maravilla de ser prescindible».",
  },
  {
    episodeNumber: 9,
    image: jcghAssetEp.url,
    slug: "jose-carlos-gonzalez-hurtado-el-poder-es-hacer-el-bien",
    youtubeId: "GeOpCzkA0pA",
    guestSlug: "jose-carlos-gonzalez-hurtado",
    transcript: [],
    guest: "José Carlos González Hurtado",
    role: "Presidente de EWTN",
    date: "2026-10-13",
    title: "El poder es hacer el bien",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261013/11657651/jose-carlos-gonzalez-cupula-empresarial-television-catolica.html",
    description:
      "El expresidente de Procter & Gamble en España y exdirectivo de Carrefour, hoy presidente de EWTN, explica cómo entiende el liderazgo, la responsabilidad individual y el propósito vital. Sobre el poder: «Es la capacidad para hacer el bien, para cambiar el mundo».",
  },
  {
    episodeNumber: 8,
    image: bastosAssetEp.url,
    slug: "miguel-anxo-bastos-si-quieres-puedes-es-un-mito",
    youtubeId: "YdFiuLe6c1g",
    guestSlug: "miguel-anxo-bastos",
    transcript: [],
    guest: "Miguel Anxo Bastos",
    role: "Economista · Profesor de la Universidad de Santiago de Compostela",
    date: "2026-10-05",
    title: "El «si quieres, puedes» es un mito",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261005/11651520/miguel-anxo-bastos-economista-quieres-puedes-mito-destruye-vidas.html",
    description:
      "El profesor de Economía de la Universidad de Santiago de Compostela cuestiona el «si quieres, puedes», defiende el esfuerzo y el capitalismo —«convierte nuestro egoísmo, nuestra codicia, en miel»— y alerta del dinero programable de los bancos centrales: «El problema no es si lo van a hacer, es que pueden hacerlo». Con la participación de Pablo Gómez, CEO y fundador de Metlabs.",
  },
  {
    episodeNumber: 7,
    image: aguirreAssetEp.url,
    slug: "esperanza-aguirre-cuatro-decadas-en-politica",
    guestSlug: "esperanza-aguirre",
    transcript: [],
    guest: "Esperanza Aguirre",
    role: "Expresidenta de la Comunidad de Madrid",
    date: "2026-09-28",
    title: "Cuatro décadas en política",
    url: "https://www.lavanguardia.com/podcast/el-diario-del-poder/20260928/11645564/esperanza-aguirre-cuatro-decadas-politica-conviccion-hijos-son-padres-regimen.html",
    description:
      "La expresidenta de la Comunidad de Madrid repasa cuatro décadas en política: la libertad de elección educativa («Los hijos son de los padres, no del régimen»), la enseñanza bilingüe que pasó de 25 colegios a cerca del 80% de los centros de la región, los errores que reconoce, sus dos dimisiones y su consejo a los jóvenes: «Hay que esforzarse».",
  },
  {
    episodeNumber: 6,
    image: rosaAssetEp.url,
    slug: "rosa-lagarrigue-ser-ambicioso-es-sano",
    guestSlug: "rosa-lagarrigue",
    transcript: [],
    guest: "Rosa Lagarrigue",
    role: "Fundadora de RLM · Manager de artistas",
    date: "2026-09-22",
    title: "Ser ambicioso es sano",
    url: "https://www.lavanguardia.com/podcast/20260922/11641554/rosa-lagarrigue-mujer-abrio-camino-industria-musical-dominada-hombres-ambicioso-sano.html",
    description:
      "La legendaria mánager, representante de algunos de los grandes nombres de la música española como Alejandro Sanz, explica cómo abrió camino en una industria dominada por hombres y por qué ser ambicioso es sano.",
  },
  {
    episodeNumber: 5,
    image: jordiJuanImg,
    slug: "jordi-juan-la-teoria-de-los-cajones",
    youtubeId: "onHImjPIYJI",
    guestSlug: "jordi-juan",
    transcript: [],
    guest: "Jordi Juan",
    role: "Director de La Vanguardia",
    date: "2026-05-27",
    duration: "1h 04m",
    title: "La teoría de los cajones para afrontar la crisis",
    url: "https://www.lavanguardia.com/podcast/20260527/11548978/jordi-juan-director-vanguardia-entrevista-podcast-diario-del-poder.html",
    description:
      "El director de La Vanguardia explica cómo se dirige un periódico centenario en plena crisis de los medios, su método de los cajones para tomar decisiones y el futuro del periodismo en español.",
  },
  {
    episodeNumber: 4,
    image: andresImg,
    slug: "andres-rodriguez-forbes-lujo-y-poder",
    youtubeId: "nTtgtxG7UNs",
    guestSlug: "andres-rodriguez",
    transcript: [],
    guest: "Andrés Rodríguez",
    role: "Presidente de Forbes España",
    date: "2026-04-18",
    duration: "1h 12m",
    title: "Forbes, lujo y poder desde la Forbes House",
    keepTitleCase: true,
    url: "https://youtu.be/nTtgtxG7UNs",
    description:
      "El presidente de Forbes España habla de construir un imperio editorial, del negocio del lujo y de qué separa a quien tiene dinero de quien tiene influencia.",
  },
  {
    episodeNumber: 3,
    image: lassoImg,
    slug: "guillermo-lasso-gobernar-en-crisis",
    youtubeId: "2XZuIBfyBH0",
    guestSlug: "guillermo-lasso",
    transcript: [],
    guest: "Guillermo Lasso",
    role: "Expresidente de Ecuador",
    date: "2026-03-06",
    duration: "58m",
    title: "Gobernar en plena crisis",
    url: "https://youtu.be/2XZuIBfyBH0",
    description:
      "El expresidente de Ecuador relata cómo se toman decisiones de Estado bajo presión, la reforma económica de su gobierno y el precio personal del poder.",
  },
  {
    episodeNumber: 2,
    image: aznarImg,
    slug: "jose-maria-aznar-liderar-un-pais",
    youtubeId: "ZydPM-xkYvA",
    guestSlug: "jose-maria-aznar",
    transcript: [],
    guest: "José María Aznar",
    role: "Expresidente del Gobierno de España",
    date: "2026-02-11",
    duration: "1h 21m",
    title: "Liderar un país",
    url: "https://youtu.be/ZydPM-xkYvA",
    description:
      "El expresidente del Gobierno de España repasa el liderazgo político, la relación con Europa y Estados Unidos y los consejos que daría a la nueva generación.",
  },
  {
    episodeNumber: 1,
    image: echavarrenImg,
    slug: "mikel-echavarren-real-estate-ciclos",
    youtubeId: "ARO5S1I5cg8",
    guestSlug: "mikel-echavarren",
    transcript: [],
    guest: "Mikel Echavarren",
    role: "CEO de Colliers España",
    date: "2026-01-22",
    duration: "1h 05m",
    title: "Real estate, ciclos y dinero inteligente",
    url: "https://youtu.be/ARO5S1I5cg8",
    description:
      "El CEO de Colliers España analiza los ciclos inmobiliarios, dónde está hoy el dinero inteligente y cómo leer el mercado antes de que gire.",
  },
];

/** Ordenados por fecha descendente; el número visible se calcula, no se mantiene a mano. */
/** Vídeo, capítulos, citas literales y preguntas de cada episodio, verificados contra los subtítulos. */
const EPISODE_EXTRAS: Record<string, Partial<EpisodeEntry>> = {
  "marcos-de-quinto-coca-cola-he-desobedecido-todo": {
    duration: "1h 20m 24s",
    durationSeconds: 4824,
    videoUploadDate: "2026-12-21T15:00:00+01:00",
    videoTitle: "Ex jefe de Coca-Cola: la verdad sobre Santa Claus | Marcos de Quinto",
    heading: "Marcos de Quinto (Coca-Cola): «Yo he desobedecido todo lo que te puedas imaginar»",
    seoTitle: "Marcos de Quinto, ex Coca-Cola: Santa Claus, Red Bull y marketing",
    seoDescription:
      "El exvicepresidente mundial de Coca-Cola cuenta por qué desobedecía a Atlanta, la historia de Santa Claus, la guerra con Red Bull y qué es el poder.",
    chapters: [
      { start: 0, title: "Avance del episodio" },
      { start: 108, title: "Quién es Marcos de Quinto: infancia y el colegio de los hijos del cine" },
      { start: 324, title: "Activista de izquierdas y la huida a Nottingham" },
      { start: 472, title: "Cómo entró en Coca-Cola: un anuncio en el periódico" },
      { start: 711, title: "«Yo he desobedecido todo lo que te puedas imaginar»" },
      { start: 788, title: "Toros en vez de baloncesto: Sprite en Tailandia" },
      { start: 873, title: "La «resultadocracia»: cómo ganar libertad en una multinacional" },
      { start: 994, title: "Marketing emocional vs. racional" },
      { start: 1179, title: "Storytelling: lo que Coca-Cola y Disney hacen igual" },
      { start: 1373, title: "El «milagro» de Coca-Cola: Carlos de Inglaterra y el zulú" },
      { start: 1474, title: "La «masa de persuasión»: desobedecer a Atlanta… y ganar" },
      { start: 1654, title: "«Una marca es una promesa cumplida»" },
      { start: 1726, title: "Cómo cambió la imagen de la cerveza sin un solo anuncio" },
      { start: 1955, title: "El «marketing negro»: por qué crees más a un tertuliano" },
      { start: 1982, title: "Influencers, escándalos y personajes creados con IA" },
      { start: 2109, title: "¿Inventó Coca-Cola a Santa Claus? Y la idea del ratoncito Pérez" },
      { start: 2191, title: "Nike y la emoción que no tiene precio" },
      { start: 2304, title: "Red Bull: «Esto no es seducir, esto es destruir»" },
      { start: 2477, title: "Liderar con humor: la lección de Mortadelo y Filemón" },
      { start: 2612, title: "«Me dedico a perder dinero»: desierto, motos clásicas y miel" },
      { start: 2805, title: "Libertad: «¿Quién les ha dado permiso?»" },
      { start: 3009, title: "Kerouac y la verdadera libertad" },
      { start: 3046, title: "Sociedad civil: cuentas públicas auditadas por las Big Four" },
      { start: 3159, title: "Los cinco aviones de Coca-Cola y la retribución en especie" },
      { start: 3314, title: "Los tres únicos derechos fundamentales, según Agustín Laje" },
      { start: 3541, title: "¿Qué es el poder?" },
      { start: 3672, title: "Si un político cambia de opinión: referéndum o elecciones" },
      { start: 3815, title: "«Aquí hay dos Españas»" },
      { start: 3934, title: "Más fácil divorciarse que despedir a un empleado" },
      { start: 3983, title: "Fondos Next Generation: los aviones que nunca llegaron" },
      { start: 4034, title: "España vs. Estados Unidos: «We the people» y las armas" },
      { start: 4195, title: "Un mensaje en el cielo: «Tonto el que lo lea»" },
      { start: 4241, title: "El sentido de su vida: «No lo sé»" },
      { start: 4329, title: "Su consejo a los jóvenes" },
      { start: 4371, title: "Por qué no se va de España" },
      { start: 4493, title: "El precio del éxito: 24 horas en alerta" },
      { start: 4651, title: "Su legado: «ser olvidado»" },
    ],
    quotes: [
      { start: 734, text: "Yo he desobedecido todo lo que te puedas imaginar" },
      { start: 1031, text: "El marketing racional de alguna manera se ha demostrado ser una estupidez" },
      { start: 1666, text: "Una marca es una promesa cumplida" },
      { start: 2347, text: "Esto no es seducir, esto es destruir" },
      { start: 3814, text: "Aquí hay dos Españas, pero no son a las que se refería Machado" },
    ],
    faq: [
      {
        question: "¿Quién es Marcos de Quinto?",
        answer:
          "Economista por la Universidad Complutense de Madrid. Entró en Coca-Cola en 1982, presidió Coca-Cola España y fue vicepresidente ejecutivo y director mundial de marketing de The Coca-Cola Company (2015-2017). Fue diputado (2019-2020) y es autor de «Notas desde la trinchera» (Deusto).",
        start: 108,
      },
      {
        question: "¿Inventó Coca-Cola a Santa Claus?",
        answer:
          "Según Marcos de Quinto, la imagen de Santa Claus que todo el mundo tiene es la que Coca-Cola le dio a fuerza de usar ese personaje en sus anuncios. Es su versión: lo cuenta en el minuto 35.",
        start: 2109,
      },
      {
        question: "¿Por qué dice que desobedecía a la central de Coca-Cola?",
        answer:
          "Porque, según él, en una multinacional la libertad se gana con resultados, lo que llama «resultadocracia». Cuenta que propuso patrocinar toros en Tailandia en lugar de baloncesto para Sprite, y ganó.",
        start: 711,
      },
      {
        question: "¿Qué pasó entre Coca-Cola y Red Bull?",
        answer:
          "Marcos de Quinto cuenta que Coca-Cola atacó los márgenes de Red Bull a través de Monster: «Esto no es seducir, esto es destruir. Y es marketing». Es su relato de los hechos.",
        start: 2304,
      },
      {
        question: "¿Qué es el poder para Marcos de Quinto?",
        answer:
          "Distingue un poder obvio, el de quien tiene dinero, armas o maneja el Boletín Oficial del Estado, y otro que todos tenemos dentro: la capacidad y la valentía de influir en otros, asociarse y plantar cara a los abusos.",
        start: 3541,
      },
      {
        question: "¿Qué legado quiere dejar?",
        answer: "Ninguno grandilocuente: dice que todos debemos aprender a que vamos a ser olvidados.",
        start: 4651,
      },
    ],
  },
  "federica-fornaciari-la-maravilla-de-ser-prescindible": {
    youtubeId: "03FllesvHxc",
    duration: "50m 29s",
    durationSeconds: 3029,
    seoTitle: "Federica Fornaciari: liderazgo, éxito y soledad | Entrevista",
    seoDescription:
      "Federica Fornaciari habla del precio oculto del éxito, del mayor error de un líder, de aprender a decir que no y de por qué ser prescindible es poder.",
    chapters: [
      { start: 0, title: "¿Quién es Federica Fornaciari?" },
      { start: 242, title: "El regalo que le enseñó a decir que no" },
      { start: 459, title: "El mayor error que puede cometer un líder" },
      { start: 632, title: "¿Las empresas ponen realmente a las personas en el centro?" },
      { start: 802, title: "El peligro de la inteligencia artificial no es la tecnología" },
      { start: 1059, title: "La decisión empresarial más difícil" },
      { start: 1265, title: "Cuando hay que elegir entre la empresa y las personas" },
      { start: 1383, title: "Éxito y felicidad no son lo mismo" },
      { start: 1534, title: "Los fracasos que no se ven detrás del éxito" },
      { start: 1776, title: "Qué significa realmente tener poder" },
      { start: 1940, title: "Las renuncias personales de una carrera brillante" },
      { start: 2158, title: "Por qué la insatisfacción puede convertirse en una droga" },
      { start: 2410, title: "Cómo mide el éxito Federica Fornaciari" },
      { start: 2546, title: "De la inseguridad a encontrar la paz" },
      { start: 2607, title: "El propósito y la importancia de dejar un legado" },
      { start: 2794, title: "¿Cómo quiere ser recordada?" },
      { start: 2895, title: "El valor de tener un buen mentor" },
    ],
    quotes: [
      { start: 1803, text: "Tú eres mucho más que lo que haces" },
      { start: 1810, text: "De estos fracasos se aprende muchísimo" },
      { start: 1943, text: "La maravilla de ser prescindible, esto es poder" },
      {
        start: 1950,
        text: "Me quito de encima porque han llegado a un punto donde son mejores que yo y estoy solo feliz de esto",
      },
    ],
    faq: [
      {
        question: "¿Qué es el poder para Federica Fornaciari?",
        answer:
          "Saber retirarse cuando la otra persona ya ha crecido: «La maravilla de ser prescindible, esto es poder». Añade que el poder conlleva responsabilidad y que se gana con años de discernimiento.",
        start: 1940,
      },
      {
        question: "¿Qué consejo le enseñó a decir que no?",
        answer:
          "Que decir sí a cualquier opción y a cualquier persona diluye el valor y el tiempo propios, y quita prioridad a lo más importante, como los amigos cercanos y la familia. Lo considera uno de los regalos más importantes que ha recibido.",
        start: 459,
      },
      {
        question: "¿Qué dice Federica Fornaciari del fracaso?",
        answer:
          "Que está más agradecida a los fracasos y a los sufrimientos que ha pasado, porque permiten relativizar lo demás. También considera un fracaso no ser capaz de pedir ayuda.",
        start: 1776,
      },
      {
        question: "¿Qué legado quiere dejar?",
        answer:
          "Haber tenido un impacto en las empresas y, sobre todo, que quienes trabajaron con ella recuerden que aprendieron algo o que los hizo mejores personas.",
        start: 2895,
      },
    ],
  },
  "jose-carlos-gonzalez-hurtado-el-poder-es-hacer-el-bien": {
    youtubeId: "GeOpCzkA0pA",
    duration: "1h 00m 57s",
    durationSeconds: 3657,
    seoTitle: "José Carlos González-Hurtado: ciencia, fe y éxito",
    seoDescription:
      "El presidente de EWTN España expone las evidencias que, según defiende, apuntan a Dios y habla de éxito, fracaso, talento y poder. Entrevista completa.",
    chapters: [
      { start: 0, title: "Los momentos más impactantes de la entrevista" },
      { start: 97, title: "¿Quién es José Carlos González-Hurtado?" },
      { start: 260, title: "Los valores que marcaron su trayectoria" },
      { start: 508, title: "Querer no basta: cómo convertir una meta en realidad" },
      { start: 613, title: "Cómo descubrir y desarrollar tu talento" },
      { start: 740, title: "El fracaso empresarial que le dio una gran lección" },
      { start: 941, title: "Su fórmula para alcanzar el éxito" },
      { start: 1250, title: "Por qué la fe puede hacernos más felices" },
      { start: 1443, title: "¿Qué pruebas existen de que Jesús fue Dios?" },
      { start: 2061, title: "¿Por qué algunas personas rechazan a Dios?" },
      { start: 2376, title: "¿Debemos interpretar la Biblia literalmente?" },
      { start: 2517, title: "Milagros, ciencia y un universo diseñado" },
      { start: 3049, title: "Qué es el poder y cuál es el propósito de la vida" },
      { start: 3342, title: "El mensaje que dejaría a los jóvenes" },
      { start: 3483, title: "El legado que quiere dejar" },
    ],
    quotes: [
      { start: 520, text: "Los deseos no se convierten en realidad, salvo que actúes sobre ellos" },
      { start: 798, text: "Se aprende mucho de los errores" },
      { start: 2558, text: "Nuestra existencia es contingente" },
      {
        start: 3075,
        text: "Es la capacidad para hacer cosas, la capacidad para cambiar el mundo, la capacidad para hacer el bien",
      },
    ],
    faq: [
      {
        question: "¿Qué es el poder para José Carlos González-Hurtado?",
        answer:
          "«Es la capacidad para hacer cosas, la capacidad para cambiar el mundo, la capacidad para hacer el bien». Reconoce que es una palabra que está muy denigrada.",
        start: 3049,
      },
      {
        question: "¿Basta con querer algo para conseguirlo?",
        answer:
          "No. Sostiene que «los deseos no se convierten en realidad, salvo que actúes sobre ellos» y que hay que ser estratégico: elegir aquello para lo que uno tiene cualidades. Pone de ejemplo que jugó al baloncesto porque era alto y muy malo al fútbol.",
        start: 508,
      },
      {
        question: "¿Qué argumento da sobre la existencia de Dios?",
        answer:
          "Parte de un argumento filosófico: la existencia humana es contingente y, por tanto, necesita de alguien cuya existencia sea esencial. Cita los argumentos de Leibniz y de Gödel. Es la opinión del entrevistado.",
        start: 2517,
      },
      {
        question: "¿Qué libros ha publicado José Carlos González-Hurtado?",
        answer:
          "«Nuevas evidencias científicas de la existencia de Dios» y «Jesús es Dios», que centra parte de esta conversación.",
        start: 1443,
      },
    ],
  },
  "miguel-anxo-bastos-si-quieres-puedes-es-un-mito": {
    youtubeId: "YdFiuLe6c1g",
    duration: "57m 35s",
    durationSeconds: 3455,
    seoTitle: "Miguel Anxo Bastos: Bitcoin, euro digital y capitalismo",
    seoDescription:
      "Miguel Anxo Bastos explica por qué el Estado no debería controlar tu dinero: Bitcoin, euro digital, patrón oro, capitalismo y el mito del «si quieres, puedes».",
    chapters: [
      { start: 0, title: "La frase que lo define y sus raíces en la Galicia rural" },
      { start: 259, title: "De estudiar a los ateos a reafirmar su fe" },
      { start: 478, title: "Cómo nació su pasión por la economía" },
      { start: 534, title: "Por qué el capitalismo funciona y el comunismo fracasa" },
      { start: 735, title: "¿El mejor sistema o el menos malo?" },
      { start: 837, title: "Qué responder a quien critica al empresario" },
      { start: 1068, title: "Dedícate a lo que se te da bien, no solo a lo que te gusta" },
      { start: 1360, title: "Talento, trabajo duro y estoicismo" },
      { start: 1669, title: "La propiedad privada en la era tecnológica: llega Bitcoin" },
      { start: 1853, title: "1971: el fin del patrón oro" },
      { start: 2006, title: "Stablecoins: el negocio detrás del dólar digital" },
      { start: 2162, title: "El peligro de las CBDC: cuando el Estado controla tu dinero" },
      { start: 2340, title: "Blockchain y la tokenización de la propiedad" },
      { start: 2449, title: "Por qué en España se ve al empresario como un ladrón" },
      { start: 2692, title: "Qué haría si fuera ministro de Economía" },
      { start: 2879, title: "Familia y religión: los últimos frenos al Estado" },
      { start: 3043, title: "El consejo a su yo de 20 años" },
      { start: 3202, title: "Su propósito: el deber frente al placer" },
      { start: 3291, title: "El legado que quiere dejar a los jóvenes" },
    ],
    quotes: [
      { start: 900, text: "Todos somos empresarios" },
      { start: 1699, text: "El comercio suaviza las relaciones entre personas y las hace más pacíficas" },
      { start: 1858, text: "Si lo que yo ahorro no vale nada, entonces voy a vivir al día" },
      { start: 2233, text: "No digo que lo vayan a hacer, el problema es que lo pueden hacer" },
    ],
    faq: [
      {
        question: "¿Qué opina Miguel Anxo Bastos de Bitcoin?",
        answer:
          "Lo compara con el oro: cree que evita que el futuro de quien ahorra esté en manos de otras personas, porque la inflación empuja a vivir al día en lugar de ahorrar.",
        start: 1853,
      },
      {
        question: "¿Qué le preocupa del euro digital y de las CBDC?",
        answer:
          "La tecnología que hay detrás. Como medio de pago no le ve diferencia con Bizum o una tarjeta, pero advierte de que es dinero programable.",
        start: 2162,
      },
      {
        question: "¿Cuándo terminó el patrón oro?",
        answer:
          "Bastos explica que se fue rompiendo a lo largo del siglo XX y que el último paso fue en 1971, con Nixon.",
        start: 1890,
      },
      {
        question: "¿Quién más participa en la conversación?",
        answer:
          "Pablo Gómez, CEO y fundador de Metlabs, que conversa con él sobre Bitcoin, stablecoins y tokenización.",
        start: 1700,
      },
    ],
  },
  "esperanza-aguirre-cuatro-decadas-en-politica": {
    youtubeId: "ZcB6bsjsmbY",
    duration: "30m 44s",
    durationSeconds: 1844,
    seoTitle: "Esperanza Aguirre: poder, educación y política | Entrevista",
    seoDescription:
      "Esperanza Aguirre repasa cuarenta años en política: qué es el poder, el precio que ha pagado, la educación, sus referentes y el error que hoy corregiría.",
    chapters: [
      { start: 0, title: "Introducción: infancia, familia y primeros valores" },
      { start: 131, title: "De estudiar Derecho a la política: sus inicios en el Ayuntamiento de Madrid" },
      { start: 354, title: "Su primer cargo político: concejala de Medio Ambiente" },
      { start: 423, title: "Qué es el poder para Esperanza Aguirre" },
      { start: 481, title: "El precio del éxito: «todos los días me llaman corrupta»" },
      { start: 644, title: "Sus logros en Madrid: educación bilingüe y libertad de elegir" },
      { start: 928, title: "Los problemas de la juventud y el nivel educativo actual" },
      { start: 1005, title: "La enseñanza de la historia de España y la leyenda negra" },
      { start: 1140, title: "Quién es fuera de la política y su versión de la Segunda República" },
      { start: 1324, title: "Sus referentes: Thatcher, Churchill y el deporte" },
      { start: 1401, title: "El consejo a su yo de 20 años: «no busques las soluciones fáciles»" },
      { start: 1596, title: "Qué es el éxito y el problema de la vivienda de los jóvenes" },
      { start: 1677, title: "El error de su carrera que cambiaría" },
      { start: 1754, title: "El legado que quiere dejar a los jóvenes" },
    ],
    quotes: [
      { start: 478, text: "El poder hay que utilizarlo para acrecentar las libertades de los ciudadanos" },
      { start: 519, text: "Que todos los días me llamen corrupta" },
      { start: 1192, text: "Mientras Dios me dé salud, seguiré en la política" },
      { start: 1694, text: "Hacen falta más viviendas porque somos muchos más" },
    ],
    faq: [
      {
        question: "¿Qué es el poder para Esperanza Aguirre?",
        answer:
          "«El poder hay que utilizarlo para acrecentar las libertades de los ciudadanos», ya sea desde un ayuntamiento, una comunidad autónoma o el Gobierno de la nación.",
        start: 478,
      },
      {
        question: "¿Qué precio dice haber pagado por su carrera?",
        answer:
          "Que la llamen corrupta a diario en las redes. Responde que, si hubiera habido algún indicio de que hizo algo incorrecto en lo económico, estaría en todos los medios.",
        start: 512,
      },
      {
        question: "¿Quiénes son sus referentes?",
        answer: "Margaret Thatcher y Winston Churchill en política. En el deporte, menciona a Severiano Ballesteros.",
        start: 1371,
      },
      {
        question: "¿Qué error de su carrera corregiría?",
        answer:
          "Mantendría el real decreto de mejora de la enseñanza de las humanidades en secundaria, de su etapa como ministra de Educación y Cultura.",
        start: 1700,
      },
    ],
  },
  "rosa-lagarrigue-ser-ambicioso-es-sano": {
    youtubeId: "PRKJenZJpJo",
    duration: "1h 04m 54s",
    durationSeconds: 3894,
    seoTitle: "Rosa Lagarrigue: Mecano, Alejandro Sanz y Raphael",
    seoDescription:
      "La mánager Rosa Lagarrigue cuenta cómo fichó a Mecano, descubrió a Alejandro Sanz y recibió una carta de Raphael. Entrevista completa en El Diario del Poder.",
    chapters: [
      { start: 0, title: "Introducción: quién es Rosa Lagarrigue" },
      { start: 24, title: "Sus orígenes: de Chile a Francia y España" },
      { start: 112, title: "Los valores de sus padres: libertad e independencia" },
      { start: 321, title: "Miguel Bosé: amigos desde el colegio" },
      { start: 513, title: "El secreto de su intuición: sentido común antes que estrategia" },
      { start: 607, title: "De bailarina a mánager: Sicilia, Israel e Inglaterra" },
      { start: 792, title: "Sus inicios como mánager de Miguel Bosé" },
      { start: 1078, title: "Por qué crea su propia empresa, RLM" },
      { start: 1253, title: "Cómo fichó a Mecano" },
      { start: 1393, title: "El día que descubrió a Alejandro Sanz" },
      { start: 1596, title: "Trabajar con Raphael" },
      { start: 1681, title: "Cómo descubrió a Rozalén" },
      { start: 1781, title: "Lecciones de los artistas: psicología y timing" },
      { start: 1864, title: "Su vida personal: familia, amigos y equilibrio" },
      { start: 2102, title: "Qué es el poder para Rosa Lagarrigue" },
      { start: 2263, title: "Su filosofía de la felicidad" },
      { start: 2503, title: "Su propósito vital: «ser feliz»" },
      { start: 2659, title: "Los hitos que más han marcado su carrera" },
      { start: 2787, title: "Sus referentes en la industria musical" },
      { start: 2884, title: "El entrevistador comparte su propia historia con la música" },
      { start: 3034, title: "Cómo evitar que la fama destruya a un artista" },
      { start: 3242, title: "Mensaje para los jóvenes que escuchan el podcast" },
      { start: 3425, title: "Si dejara la música, ¿a qué se dedicaría Rosa?" },
      { start: 3489, title: "El precio que pagó por su éxito" },
      { start: 3591, title: "Poder y responsabilidad" },
      { start: 3615, title: "El legado que quiere dejar" },
      { start: 3782, title: "El artista que le gustaría traer al podcast" },
      { start: 3878, title: "Despedida" },
    ],
    quotes: [
      { start: 1432, text: "Mecano estaba llenando estadios y yo voy y firmo este pipiolo" },
      { start: 2125, text: "Para mí el poder es realmente poder ayudar a la gente con más facilidad que otros" },
      { start: 3040, text: "Es muy importante cómo te rodeas" },
      { start: 3652, text: "Mi legado es dejar unos hijos con la cabeza bien puesta" },
    ],
    faq: [
      {
        question: "¿Cómo fichó Rosa Lagarrigue a Mecano?",
        answer:
          "José María Cano le pidió que tradujera del italiano unas letras de Angelo Branduardi. Después le propuso ser mánager del grupo porque querían triunfar fuera de España. Ella comió con los tres, fue a verlos a un concierto y aceptó.",
        start: 1253,
      },
      {
        question: "¿Cómo descubrió a Alejandro Sanz?",
        answer:
          "Le habló de su talento Íñigo Zabala, de Warner. Ella considera que su acierto fue interesarse por él cuando Mecano estaba en su mayor éxito.",
        start: 1393,
      },
      {
        question: "¿Cómo empezó a trabajar con Raphael?",
        answer:
          "Raphael le escribió una carta a mano para invitarla a comer, tras recuperarse de su trasplante, y le pidió que llevara su carrera.",
        start: 1596,
      },
      {
        question: "¿Qué es el poder para Rosa Lagarrigue?",
        answer:
          "«Para mí el poder es realmente poder ayudar a la gente con más facilidad que otros». Incluye en él poder ser generosa.",
        start: 2102,
      },
      {
        question: "¿Cómo se evita que la fama destruya a un artista?",
        answer:
          "Con los pies en la tierra y rodeándose bien. La mánager aconseja y avisa cuando ve a alguien que se acerca por interés.",
        start: 3034,
      },
    ],
  },
  "jordi-juan-la-teoria-de-los-cajones": {
    youtubeId: "onHImjPIYJI",
    duration: "49m 04s",
    durationSeconds: 2944,
    seoTitle: "Jordi Juan, director de La Vanguardia: periodismo y poder",
    seoDescription:
      "Jordi Juan, director de La Vanguardia, habla de la distancia entre el periodista y el poder, del cierre de Spanair y del precio que ha pagado su familia.",
    chapters: [
      { start: 0, title: "Nueva etapa del podcast y partners" },
      { start: 165, title: "Avance de la entrevista" },
      { start: 283, title: "Sus primeros años" },
      { start: 589, title: "Cómo su juventud marcó su forma de entender el poder" },
      { start: 712, title: "Qué se malinterpreta del poder mediático" },
      { start: 914, title: "Su salida de La Vanguardia en 2009" },
      { start: 1131, title: "La mañana del cierre de Spanair" },
      { start: 1576, title: "El precio emocional y la empresa que fundó" },
      { start: 2028, title: "Decir la verdad cerca del poder" },
      { start: 2280, title: "Por qué importan hoy los medios tradicionales" },
      { start: 2606, title: "El legado que quiere dejar" },
      { start: 2656, title: "El precio que pagó" },
      { start: 2801, title: "Su pregunta para el siguiente invitado" },
    ],
    quotes: [
      { start: 758, text: "Hay muchas teorías de la conspiración en todo lo que hacemos" },
      { start: 2055, text: "Has de mantener un cierto distanciamiento" },
      { start: 2076, text: "Ni los políticos, ni los empresarios, ni los científicos pueden ser amigos tuyos" },
      { start: 2662, text: "Los que más lo han pagado es mi familia" },
    ],
    faq: [
      {
        question: "¿Puede un periodista ser amigo de los poderosos?",
        answer:
          "Jordi Juan cree que no: «Ni los políticos, ni los empresarios, ni los científicos pueden ser amigos tuyos». Defiende un trato habitual, pero con cierto distanciamiento.",
        start: 2028,
      },
      {
        question: "¿Qué se malinterpreta del poder de los medios?",
        answer:
          "Que detrás de cada noticia haya una intención. Dice que todo es mucho más sencillo y que a veces es fruto de la casualidad.",
        start: 712,
      },
      {
        question: "¿Qué papel tuvo en el cierre de Spanair?",
        answer:
          "Era responsable de Relaciones Institucionales y Comunicación de la compañía. Recuerda que los directivos decidieron dar la cara en los medios.",
        start: 1131,
      },
      {
        question: "¿Qué precio ha pagado por su carrera?",
        answer:
          "Cree que el precio lo ha pagado sobre todo su familia, por los horarios y las vacaciones interrumpidas, como el día del atentado de las Ramblas.",
        start: 2656,
      },
    ],
  },
  "andres-rodriguez-forbes-lujo-y-poder": {
    youtubeId: "nTtgtxG7UNs",
    duration: "1h 01m 18s",
    durationSeconds: 3678,
    seoTitle: "Cómo se hace la lista Forbes: Andrés Rodríguez, Forbes España",
    seoDescription:
      "Andrés Rodríguez explica cómo se hace la lista Forbes de los más ricos de España, qué defectos tiene y por qué rehipotecó su casa para lanzar Esquire.",
    chapters: [
      { start: 0, title: "Avance" },
      { start: 76, title: "Bienvenida a Forbes House" },
      { start: 127, title: "Sus inicios en la música" },
      { start: 363, title: "El Independiente, El Sol y el cierre de dos periódicos" },
      { start: 490, title: "Rehipotecar su casa para emprender" },
      { start: 752, title: "Cómo lanzó Esquire sin dinero" },
      { start: 837, title: "Cómo consigue ser rentable un medio" },
      { start: 923, title: "¿Periodista o empresario?" },
      { start: 964, title: "Pablo Gómez, emprendimiento e inteligencia artificial" },
      { start: 1463, title: "Qué recomienda a un emprendedor" },
      { start: 1612, title: "Quién entra en la lista Forbes y cómo se hace" },
      { start: 1823, title: "Los defectos de la lista" },
      { start: 2075, title: "¿Hay grandes fortunas fuera de la lista?" },
      { start: 2298, title: "Qué valores tienen en común los más ricos" },
      { start: 2538, title: "Amancio Ortega y las nuevas generaciones" },
      { start: 2703, title: "Cómo nació Forbes House" },
      { start: 3069, title: "El legado que quiere dejar" },
      { start: 3457, title: "Lo que haría diferente" },
      { start: 3491, title: "El libro que regalaría a un joven emprendedor" },
    ],
    quotes: [
      { start: 1652, text: "No es perfecta" },
      { start: 1840, text: "Porque seguimos la metodología americana no restamos la deuda" },
      { start: 2315, text: "Hay muchos tipos de ricos" },
      { start: 2575, text: "Ojalá tuviéramos 10 Amancios Ortegas en distintos sectores en nuestro país" },
    ],
    faq: [
      {
        question: "¿Cómo se hace la lista Forbes de los más ricos de España?",
        answer:
          "Con la misma metodología que usan todas las ediciones de Forbes en el mundo. Andrés Rodríguez la describe como sencilla, muy laboriosa y no perfecta.",
        start: 1612,
      },
      {
        question: "¿Qué defectos tiene la lista Forbes?",
        answer:
          "El principal matiz es que no resta la deuda, porque sigue la metodología americana. Forbes lo publica junto a la lista.",
        start: 1823,
      },
      {
        question: "¿Qué opina de Amancio Ortega?",
        answer:
          "Lo considera un titán y cree que los españoles le deben su visión. Le gustaría que la dejara escrita o la contara en una entrevista, y se ofrece a hacerla.",
        start: 2538,
      },
      {
        question: "¿Cómo lanzó Esquire en España?",
        answer:
          "Rehipotecó su casa y publicó la revista en octubre de 2007, cuando se acercaba la crisis. Dice que entonces no lo sabía.",
        start: 490,
      },
    ],
  },
  "guillermo-lasso-gobernar-en-crisis": {
    youtubeId: "2XZuIBfyBH0",
    duration: "56m 38s",
    durationSeconds: 3398,
    seoTitle: "Guillermo Lasso, expresidente de Ecuador | Entrevista completa",
    seoDescription:
      "Guillermo Lasso cuenta cómo fue gobernar Ecuador en plena pandemia, el paro de junio de 2022, la acogida a los venezolanos y su consejo a los jóvenes.",
    chapters: [
      { start: 0, title: "Avance" },
      { start: 131, title: "Su infancia: el menor de 11 hermanos" },
      { start: 221, title: "Los valores de su casa" },
      { start: 253, title: "Su paso a la política" },
      { start: 360, title: "Cómo se vive el rechazo electoral" },
      { start: 664, title: "¿Sintió miedo?" },
      { start: 1030, title: "Cuando supo que el país se iba a paralizar" },
      { start: 1317, title: "Las emociones de aquellos momentos" },
      { start: 1442, title: "Decidir cuando puede haber más conflicto" },
      { start: 1540, title: "Las relaciones durante su mandato" },
      { start: 1661, title: "Su refugio emocional" },
      { start: 1743, title: "La situación de Venezuela" },
      { start: 2343, title: "Qué siente después de haber sido presidente" },
      { start: 2542, title: "Lo que aprendió sobre sí mismo" },
      { start: 2640, title: "¿Dejan más cicatrices la política o la soledad?" },
      { start: 2899, title: "Su consejo a los jóvenes que quieran servir" },
      { start: 3139, title: "Cómo quiere que le recuerde su nieto" },
    ],
    quotes: [
      { start: 664, text: "Miedo no. Sentí una emoción profunda" },
      { start: 2645, text: "Ni la política ni la soledad. No me han dejado cicatrices. Yo soy un tipo feliz" },
      { start: 2903, text: "Que entre en política. Que no tenga miedo" },
      { start: 2964, text: "Mientras yo sea presidente de la República, el Banco Guayaquil no puede comprar un banco" },
    ],
    faq: [
      {
        question: "¿Qué situación encontró Guillermo Lasso al llegar a la presidencia?",
        answer:
          "Habla de cuatro crisis a la vez: la pandemia, la económica, la de seguridad y una crisis moral de corrupción. Según él, el país tenía 20.000 dosis de vacunas para 17 millones de habitantes.",
        start: 664,
      },
      {
        question: "¿Cómo vivió sus derrotas electorales?",
        answer:
          "No las considera un rechazo. Recuerda que le auguraban un 1 o un 2 % de los votos por ser banquero y sacó el 23 % en su primera campaña.",
        start: 360,
      },
      {
        question: "¿Por qué acogió Ecuador a los venezolanos durante su mandato?",
        answer:
          "Porque antes Estados Unidos, Venezuela y España habían acogido a los ecuatorianos que emigraron. Decidió una política totalmente abierta.",
        start: 1743,
      },
      {
        question: "¿Qué consejo da a un joven que quiere servir?",
        answer:
          "«Que entre en política. Que no tenga miedo». Cree que sale con problemas quien llega con malas intenciones.",
        start: 2899,
      },
      {
        question: "¿Por qué no dejó que su banco comprara otro?",
        answer:
          "Porque era presidente y nadie iba a creer que la operación se había hecho bien: «Mientras yo sea presidente de la República, el Banco Guayaquil no puede comprar un banco».",
        start: 2940,
      },
    ],
  },
  "jose-maria-aznar-liderar-un-pais": {
    youtubeId: "ZydPM-xkYvA",
    duration: "34m 29s",
    durationSeconds: 2069,
    seoTitle: "José María Aznar: poder, ETA, inmigración e IA | Entrevista",
    seoDescription:
      "Entrevista a José María Aznar, publicada el 16 de marzo de 2026: el poder y el populismo, el atentado de ETA, la inmigración, la IA y el futuro de España.",
    chapters: [
      { start: 0, title: "Avance" },
      { start: 92, title: "El atentado de ETA del 19 de abril de 1995" },
      { start: 206, title: "Las personas que más le han marcado" },
      { start: 371, title: "«Sin orden no hay libertad»" },
      { start: 480, title: "¿Cree en Dios?" },
      { start: 580, title: "Qué es el poder y qué es el populismo" },
      { start: 707, title: "¿El poder corrompe?" },
      { start: 780, title: "El día después de dejar el Gobierno" },
      { start: 917, title: "¿Nuevo orden mundial? «Desorden mundial»" },
      { start: 1048, title: "Cómo debe ser la economía de un país" },
      { start: 1140, title: "El arma más poderosa del siglo XXI" },
      { start: 1202, title: "Inteligencia artificial: «una amenaza existencial»" },
      { start: 1306, title: "¿Tiene España un problema de inmigración?" },
      { start: 1511, title: "«Las peores manos posibles» y el futuro de España" },
      { start: 1686, title: "¿Están preparados los jóvenes?" },
      { start: 1786, title: "Qué necesita España para ser una potencia mundial" },
      { start: 1930, title: "El consejo a sus nietos" },
      { start: 2021, title: "El legado que quiere dejar" },
    ],
    quotes: [
      { start: 595, text: "El poder es un medio para hacer cosas" },
      { start: 1227, text: "Una amenaza existencial" },
      { start: 1603, text: "Creo en el futuro de España" },
      { start: 1848, text: "O estás sentado en la mesa o eres parte del menú" },
    ],
    faq: [
      {
        question: "¿Qué es el poder para José María Aznar?",
        answer: "«El poder es un medio para hacer cosas». Critica que el populismo lo trate como un fin en sí mismo.",
        start: 580,
      },
      {
        question: "¿Qué opina Aznar de la inteligencia artificial?",
        answer: "La considera una amenaza existencial para el ser humano y advierte de que es un arma poderosísima.",
        start: 1202,
      },
      {
        question: "¿Qué dice Aznar de la inmigración en España?",
        answer:
          "Reconoce un problema de orden y de control de fronteras. Defiende una inmigración legal y ordenada y que la ley sea la misma para todos.",
        start: 1306,
      },
      {
        question: "¿Cuándo se publicó esta entrevista?",
        answer:
          "El 16 de marzo de 2026, meses antes de las elecciones generales del 29 de noviembre. No valora su resultado.",
      },
    ],
  },
  "mikel-echavarren-real-estate-ciclos": {
    youtubeId: "ARO5S1I5cg8",
    duration: "1h 12m 01s",
    durationSeconds: 4321,
    seoTitle: "Mikel Echavarren: ¿tiene solución la crisis de la vivienda?",
    seoDescription:
      "Mikel Echavarren explica por qué cree que la crisis de la vivienda en España tardaría entre 15 y 20 años en resolverse, y habla de invertir y emprender.",
    chapters: [
      { start: 0, title: "Presentación" },
      { start: 52, title: "Sus orígenes" },
      { start: 366, title: "La habilidad clave para crecer" },
      { start: 483, title: "¿Empresario o empleado?" },
      { start: 628, title: "Cómo cuidar la relación entre socios" },
      { start: 824, title: "¿Tiene España una crisis de la vivienda?" },
      { start: 980, title: "Qué solución tiene la vivienda para los jóvenes" },
      { start: 1336, title: "Antes de la crisis inmobiliaria" },
      { start: 1821, title: "Cómo es un buen jefe" },
      { start: 2121, title: "Cómo invertir en el sector inmobiliario" },
      { start: 2346, title: "Qué requiere la inteligencia artificial" },
      { start: 2472, title: "Cómo gestionó la pandemia" },
      { start: 2702, title: "El consejo que no daría a la juventud" },
      { start: 2967, title: "Lo que le pone nervioso" },
      { start: 3108, title: "Qué ley quitaría" },
      { start: 3397, title: "Un consejo de humildad" },
      { start: 3575, title: "El legado que quiere dejar" },
      { start: 3667, title: "Familia y trabajo" },
      { start: 4011, title: "Lo que le enseñan los maratones" },
      { start: 4210, title: "Su consejo para el próximo presidente de Colliers" },
    ],
    quotes: [
      { start: 826, text: "Crisis de oferta de vivienda" },
      { start: 1352, text: "Aterrizaje suave sobre un bosque de pinos" },
      { start: 2171, text: "Para invertir en inmobiliario hay que invertir en cosas líquidas" },
      { start: 3134, text: "La ley de sucesiones es un escándalo" },
    ],
    faq: [
      {
        question: "¿Por qué hay una crisis de la vivienda en España?",
        answer:
          "Mikel Echavarren la atribuye a la falta de oferta: según sus cifras, la población crece entre 500.000 y 600.000 personas al año y se construyen entre 80.000 y 100.000 viviendas. Añade el estancamiento de la productividad.",
        start: 824,
      },
      {
        question: "¿Tiene solución para los jóvenes?",
        answer:
          "No a corto plazo, según él. Calcula que, cambiando la forma de gestionar España, llevaría entre 15 y 20 años.",
        start: 980,
      },
      {
        question: "¿Qué aconseja para invertir en el sector inmobiliario?",
        answer:
          "Invertir en activos líquidos, tener antes el dinero y endeudarse lo justo. Aclara que él no tiene inversiones inmobiliarias. No es asesoramiento financiero.",
        start: 2121,
      },
      {
        question: "¿Qué leyes quitaría?",
        answer: "La de sucesiones, que considera un escándalo, y la ley de la vivienda, que califica de absurda.",
        start: 3108,
      },
    ],
  },
  "aline-finat-el-poder-es-servicio": {
    youtubeId: "n1yDq8iPGGI",
    duration: "31m 54s",
    durationSeconds: 1914,
    seoTitle: "Aline Finat y la Orden de Malta: «El poder es servicio»",
    seoDescription:
      "Aline Finat, presidenta de la Orden de Malta en España, habla de servir, de la soledad, de Lourdes, de la fe y de liderar a más de 1.100 voluntarios.",
    chapters: [
      { start: 0, title: "Avance del episodio" },
      { start: 120, title: "«Quien no vive para servir, no sirve para vivir»: presentación de Aline Finat" },
      { start: 176, title: "Una infancia austera y el perro de la carretera" },
      { start: 273, title: "Sus primeros voluntariados y la llegada a la Orden de Malta" },
      { start: 437, title: "Lourdes: «Estaba totalmente equivocada»" },
      { start: 502, title: "Consejo para quien quiera empezar a servir" },
      { start: 549, title: "«No es solo dar un plato de comida»" },
      { start: 586, title: "«Nuestros señores»: el legado del Beato Gerardo" },
      { start: 660, title: "Lavar los pies: una semana dedicada a un solo invitado" },
      { start: 826, title: "Cómo se lidera a más de 1.100 voluntarios" },
      { start: 975, title: "¿Qué es el poder?" },
      { start: 1086, title: "La fe en el día a día" },
      { start: 1146, title: "¿Qué es más importante, la fe o el servir?" },
      { start: 1239, title: "La gran enfermedad de este siglo: la soledad" },
      { start: 1390, title: "Qué le diría a una persona joven" },
      { start: 1501, title: "Si Dios estuviera aquí sentado" },
      { start: 1572, title: "El precio de servir" },
      { start: 1658, title: "Su propósito y su legado" },
      { start: 1811, title: "La Orden de Malta, un Estado soberano sin territorio" },
    ],
    quotes: [
      { start: 470, text: "Soy yo la que tiene que estar agradecida" },
      { start: 985, text: "El poder es servicio" },
      { start: 1000, text: "Creo que es muy importante dar ejemplo" },
      { start: 1286, text: "La persona que está enfrente no es más que tú, no es menos que tú" },
    ],
    faq: [
      {
        question: "¿Quién es Aline Finat?",
        answer:
          "La presidenta de la Orden de Malta en España. En esta entrevista cuenta cómo llegó al voluntariado y cómo se lidera a más de 1.100 voluntarios.",
        start: 120,
      },
      {
        question: "¿Qué es el poder para Aline Finat?",
        answer: "«El poder es servicio». Lo define como responsabilidad, ejemplo y estar al servicio de los demás.",
        start: 975,
      },
      {
        question: "¿Qué es la Orden de Malta?",
        answer:
          "Aline Finat la describe como un Estado soberano sin territorio, con más de 900 años de historia y sede en Roma, dedicado a la defensa de la fe y al servicio a los necesitados.",
        start: 1811,
      },
      {
        question: "¿Por qué llaman «nuestros señores» a las personas que atienden?",
        answer:
          "Porque así lo instituyó su fundador, el Beato Gerardo, hace más de 900 años en el hospital de Jerusalén: quien ayuda se pone a su servicio.",
        start: 586,
      },
      {
        question: "¿Cuál es, según ella, la gran enfermedad de este siglo?",
        answer:
          "La soledad y el aislamiento. Cuenta que hay quien acude solo a tomar un café para poder hablar con alguien.",
        start: 1239,
      },
    ],
  },
  "javier-fernandez-castanon-palantir-espana": {
    seoTitle: "Palantir España rompe su silencio: Javier Fernández-Castañón",
  },
  "jose-manuel-villarejo-rompe-su-silencio": {
    seoTitle: "José Manuel Villarejo rompe su silencio | Entrevista completa",
  },
  "daniela-mcarena-crear-un-proyecto-viral-desde-cero": {
    seoTitle: "Daniela McArena (Ac2ality): crear un proyecto viral",
  },
};

export const episodeList: EpisodeEntry[] = episodesRaw
  .map((e) => ({ ...e, ...EPISODE_EXTRAS[e.slug] }))
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
  .map((e, i) => ({ ...e, n: String(i + 1).padStart(2, "0") }));

/**
 * Episodios destacados en el bloque superior de /episodios, en el orden mostrado.
 * Se mantiene a mano: añade, quita o reordena slugs para cambiar la selección.
 */
export const FEATURED_EPISODE_SLUGS = [
  "javier-fernandez-castanon-palantir-espana",
  "andres-rodriguez-forbes-lujo-y-poder",
  "jose-maria-aznar-liderar-un-pais",
  "guillermo-lasso-gobernar-en-crisis",
  "alvaro-uribe-soy-superviviente-por-milagro",
];

export type GuestEntry = {
  /** URL slug: /invitados/<slug> */
  slug: string;
  name: string;
  /** Grafía alternativa del nombre (JSON-LD alternateName) */
  alternateName?: string | string[];
  sameAs?: string[];
  birthDate?: string;
  birthPlace?: string;
  alumniOf?: { name: string; sameAs?: string };
  organization?: {
    id: string;
    name: string;
    url: string;
    foundingDate?: string;
    /** false cuando el invitado trabaja en la organización pero no la fundó */ guestIsFounder?: boolean;
    sameAs: string[];
    parentOrganization?: { name: string; sameAs: string[] };
  };
  /** Organizaciones a las que ha estado vinculado (JSON-LD affiliation) */
  affiliation?: { name: string; url?: string }[];
  /** Reconocimiento descrito con precisión (JSON-LD award) */
  award?: string;
  books?: { name: string; publisher: string; isbn: string; datePublished: string; url: string }[];
  role: string;
  bio: string;
  /** Entrevista grabada sin episodio publicado: no mostrar reproducción ni marcado de episodio. */
  interviewStatus?: "recorded";
  /** ID del vídeo de YouTube de la entrevista, si está publicada */
  youtubeId?: string;
  /** Enlace alternativo a la entrevista (medio externo) */
  externalUrl?: string;
  /** Resumen largo de la conversación, en párrafos */
  summary: string[];
  /** Temas tratados (también usados como keywords) */
  topics: string[];
  /** Ideas clave extraídas de la conversación (contenido real, no inventado) */
  keyIdeas?: string[];
  /** Capítulos del vídeo: marca de tiempo en segundos + título */
  chapters?: { seconds: number; title: string }[];
  /** Preguntas y respuestas reales de la conversación */
  qa?: { q: string; a: string }[];
  /** Transcripción en párrafos */
  transcript?: string[];
  /** Título y descripción para buscadores; si faltan, se componen. */
  seoTitle?: string;
  seoDescription?: string;
  /** Slugs de invitados relacionados (enlazado interno) */
  relatedSlugs?: string[];
};

/** Formatea segundos como 12:34 o 1:02:03 */
export const formatTimecode = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
};

export const guestList: GuestEntry[] = [
  {
    slug: "aline-finat",
    name: "Aline Finat",
    role: "Presidenta de la Orden de Malta en España",
    bio: "Presidenta de la Orden de Malta en España. Empezó como voluntaria y antes fue su hospitalaria, la responsable de la obra asistencial.",
    youtubeId: "n1yDq8iPGGI",
    seoTitle: "Aline Finat: quién es la presidenta de la Orden de Malta",
    seoDescription:
      "Quién es Aline Finat, presidenta de la Orden de Malta en España: su camino de voluntaria a presidenta, sus ideas sobre el poder y la entrevista completa.",
    topics: ["Orden de Malta", "voluntariado", "liderazgo", "servicio", "soledad", "fe"],
    summary: [
      "Aline Finat, presidenta de la Orden de Malta en España, explica en El Diario del Poder por qué para ella «el poder es servicio». Habla de los más de 900 años de la Orden, de los «nuestros señores» del Beato Gerardo, de liderar a más de 1.100 voluntarios, de la soledad como gran enfermedad de nuestro siglo, de la fe y de lo que aprendió en Lourdes.",
      "Aline Finat describe la Orden de Malta como un Estado soberano sin territorio, dedicado a la defensa de la fe y al servicio a los necesitados. Llaman «nuestros señores» a las personas que atienden porque así lo instituyó su fundador en el hospital de Jerusalén: quien ayuda se pone a su servicio.",
    ],
    keyIdeas: [
      "«El poder es servicio».",
      "«La persona que está enfrente no es más que tú, no es menos que tú».",
      "«Soy yo la que tiene que estar agradecida», dice sobre lo que aprendió en Lourdes.",
      "La soledad y el aislamiento son, para ella, la gran enfermedad de este siglo.",
    ],
  },
  {
    slug: "jose-maria-aznar",
    name: "José María Aznar",
    role: "Expresidente del Gobierno de España",
    bio: "Presidente del Gobierno entre 1996 y 2004. Habla de liderazgo político, reformas y legado.",
    youtubeId: "ZydPM-xkYvA",
    topics: ["liderazgo político", "España", "Europa", "reformas económicas", "legado"],
    summary: [
      "José María Aznar fue presidente del Gobierno de España entre 1996 y 2004. En esta conversación con Diario del Poder repasa cómo se toman las decisiones cuando no hay margen de error y qué cambia en una persona cuando pasa por La Moncloa.",
      "Hablamos del papel de España en Europa y en su relación con Estados Unidos, de la disciplina que exige gobernar y de la diferencia entre gestionar el día a día y dejar algo detrás.",
      "Cierra con lo que le diría hoy a una generación que empieza: formarse, tener criterio propio y no confundir ruido con influencia.",
    ],
  },
  {
    slug: "jordi-sevilla",
    name: "Jordi Sevilla",
    role: "Exministro de Administraciones Públicas",
    bio: "Economista. Ministro de Administraciones Públicas (2004-2007) y expresidente de Red Eléctrica.",
    interviewStatus: "recorded",
    topics: ["política española", "economía", "administración pública", "energía", "liderazgo"],
    summary: [
      "Jordi Sevilla es economista y fue ministro de Administraciones Públicas entre 2004 y 2007. Después presidió Red Eléctrica.",
      "En Diario del Poder habla de política económica, de cómo funciona el Estado por dentro y de lo que aprendió pasando del Gobierno a la empresa.",
    ],
  },
  {
    slug: "guillermo-lasso",
    name: "Guillermo Lasso",
    role: "Expresidente de Ecuador",
    bio: "Banquero y presidente de Ecuador (2021-2023). Gobernar en crisis y decisiones de Estado.",
    youtubeId: "2XZuIBfyBH0",
    topics: ["Ecuador", "gobernar en crisis", "banca", "decisiones de Estado", "América Latina"],
    summary: [
      "Guillermo Lasso llegó a la presidencia de Ecuador en 2021 después de una carrera en la banca. Nos cuenta cómo se gobierna un país en plena crisis y qué se siente al firmar decisiones que afectan a millones de personas.",
      "Repasa la reforma económica de su gobierno, la seguridad, y lo que aprendió pasando del sector privado a la primera línea política.",
      "También habla del precio personal del poder: la familia, el desgaste y la vida después de dejar el cargo.",
    ],
  },
  {
    slug: "esperanza-aguirre",
    youtubeId: "ZcB6bsjsmbY",
    name: "Esperanza Aguirre",
    role: "Expresidenta de la Comunidad de Madrid",
    bio: "Referente político español. Poder, prensa y convicciones.",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20260928/11645564/esperanza-aguirre-cuatro-decadas-politica-conviccion-hijos-son-padres-regimen.html",
    topics: [
      "Madrid",
      "política española",
      "libertad",
      "prensa",
      "liderazgo",
      "educación",
      "libertad de elección educativa",
    ],
    summary: [
      "Esperanza Aguirre, expresidenta de la Comunidad de Madrid, repasa en Diario del Poder cuatro décadas en política con una convicción central: «Los hijos son de los padres, no del régimen». Reivindica la libertad de elección educativa como eje de su etapa al frente de Madrid.",
      "Cuenta cómo impulsó la enseñanza bilingüe en la región, que pasó de 25 colegios a cerca del 80% de los centros: «Los niños de barrios pobres hablan inglés perfectamente. Eso me emociona».",
      "Reconoce errores, como retirar un real decreto de humanidades en secundaria tras presiones políticas en su etapa en el Ministerio de Educación: «Quizá era demasiado joven e inexperta. La ley me ordenaba hacerlo y debería haberlo mantenido». Y recuerda sus dos dimisiones: «Cuando hubo indicios de que podía haber habido corrupción en mi partido, dimití las dos veces».",
      "A los jóvenes les deja un consejo, con la disciplina del tenista Carlos Alcaraz como ejemplo: «Hay que esforzarse». Para Aguirre, el poder es una herramienta para actuar y ayudar, no para imponer.",
    ],
    keyIdeas: [
      "«Los hijos son de los padres, no del régimen»: la libertad de elección educativa como convicción central.",
      "La enseñanza bilingüe en Madrid pasó de 25 colegios a cerca del 80% de los centros de la región.",
      "«Los niños de barrios pobres hablan inglés perfectamente. Eso me emociona».",
      "Reconoce como error retirar el real decreto de humanidades en secundaria: «Quizá era demasiado joven e inexperta. La ley me ordenaba hacerlo y debería haberlo mantenido».",
      "«Cuando hubo indicios de que podía haber habido corrupción en mi partido, dimití las dos veces».",
      "Consejo a los jóvenes, con Carlos Alcaraz como ejemplo de disciplina: «Hay que esforzarse».",
    ],
    qa: [
      {
        q: "¿Qué defiende Esperanza Aguirre sobre educación?",
        a: "La libertad de elección educativa: «Los hijos son de los padres, no del régimen».",
      },
      {
        q: "¿Qué resultado tuvo la enseñanza bilingüe que impulsó en Madrid?",
        a: "Pasó de 25 colegios a cerca del 80% de los centros de la región. «Los niños de barrios pobres hablan inglés perfectamente. Eso me emociona».",
      },
      {
        q: "¿Qué error reconoce Esperanza Aguirre de su etapa en el Ministerio de Educación?",
        a: "Retirar un real decreto de humanidades en secundaria tras presiones políticas: «Quizá era demasiado joven e inexperta. La ley me ordenaba hacerlo y debería haberlo mantenido».",
      },
      {
        q: "¿Por qué dimitió Esperanza Aguirre?",
        a: "«Cuando hubo indicios de que podía haber habido corrupción en mi partido, dimití las dos veces».",
      },
      {
        q: "¿Qué consejo da Esperanza Aguirre a los jóvenes?",
        a: "«Hay que esforzarse», poniendo como ejemplo la disciplina del tenista Carlos Alcaraz.",
      },
    ],
  },
  {
    slug: "marcos-de-quinto",
    name: "Marcos de Quinto",
    alternateName: ["Marcos de Quinto Romero"],
    sameAs: ["https://www.wikidata.org/wiki/Q63861537", "https://es.wikipedia.org/wiki/Marcos_de_Quinto"],
    role: "Exvicepresidente mundial de Coca-Cola",
    bio: "Exvicepresidente ejecutivo y director mundial de marketing de The Coca-Cola Company. Presidió Coca-Cola España. Autor de «Notas desde la trinchera» (Deusto).",
    youtubeId: "YoKA_VNC_r0",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261221/11713829/marcos-quinto-exvicepresidente-mundial-coca-cola-he-desobedecido-te-puedas-imaginar.html",
    seoTitle: "Marcos de Quinto: quién es el exvicepresidente de Coca-Cola",
    seoDescription:
      "Quién es Marcos de Quinto: 35 años en Coca-Cola, de un anuncio en el periódico a dirigir el marketing mundial. Sus ideas y la entrevista completa.",
    topics: ["Coca-Cola", "marketing", "Santa Claus", "Red Bull", "marca", "liderazgo", "España"],
    summary: [
      "Marcos de Quinto entró en Coca-Cola con 23 años tras responder a un anuncio en el periódico y salió 35 años después como vicepresidente ejecutivo y director mundial de marketing. En El Diario del Poder cuenta por qué desobedecía a la central de Atlanta y cómo se ganó esa libertad con resultados.",
      "Habla de marketing emocional frente a racional, de la historia de Santa Claus y Coca-Cola, de la guerra con Red Bull, del «marketing negro», de influencers y personajes creados con IA, de su definición del poder, de las «dos Españas» y de su legado. Las afirmaciones son del entrevistado.",
    ],
    keyIdeas: [
      "«Yo he desobedecido todo lo que te puedas imaginar».",
      "«Una marca es una promesa cumplida».",
      "«Esto no es seducir, esto es destruir», sobre la competencia con Red Bull.",
      "Todos debemos aprender a que vamos a ser olvidados.",
    ],
  },
  {
    slug: "javier-tebas",
    name: "Javier Tebas",
    role: "Presidente de LaLiga",
    bio: "El negocio del fútbol español, derechos audiovisuales y gestión deportiva.",
    topics: ["LaLiga", "fútbol", "derechos audiovisuales", "negocio del deporte"],
    summary: [
      "Javier Tebas preside LaLiga y ha transformado el negocio del fútbol español. En esta conversación explica cómo se venden los derechos audiovisuales y por qué el control económico de los clubes cambió la industria.",
      "Hablamos de la competencia con la Premier League, de la internacionalización del producto y de dirigir una organización con intereses enfrentados dentro.",
    ],
  },
  {
    slug: "andres-rodriguez",
    name: "Andrés Rodríguez",
    role: "Presidente y editor de Forbes España",
    bio: "Medios, lujo y la construcción de una marca de prestigio.",
    youtubeId: "nTtgtxG7UNs",
    topics: ["Forbes", "medios", "lujo", "revistas", "marca personal"],
    summary: [
      "Andrés Rodríguez es presidente y editor de Forbes España y fundador de Spainmedia. Desde la Forbes House nos cuenta cómo se levanta un grupo editorial en un sector que llevaba años en caída.",
      "Hablamos del negocio del lujo, de por qué el papel sigue teniendo sentido y de qué separa a quien tiene dinero de quien tiene influencia.",
    ],
  },
  {
    slug: "arturo-coello",
    name: "Arturo Coello",
    role: "Número 1 del mundo de pádel",
    bio: "Alto rendimiento, presión y mentalidad de campeón desde muy joven.",
    topics: ["pádel", "alto rendimiento", "mentalidad", "deporte de élite"],
    summary: [
      "Arturo Coello llegó al número 1 del mundo de pádel siendo muy joven. Nos cuenta cómo se convive con esa presión y qué rutina hay detrás de cada torneo.",
      "Hablamos de la cabeza más que del físico: derrotas, expectativas y sostener el nivel cuando todo el circuito te estudia.",
    ],
  },
  {
    slug: "martin-selles",
    name: "Martín Sellés",
    role: "Presidente de Farmaindustria · ex CEO Johnson & Johnson España",
    bio: "Industria farmacéutica, innovación y salud.",
    topics: ["farmacéutica", "innovación", "salud", "Farmaindustria"],
    summary: [
      "Martín Sellés preside Farmaindustria tras dirigir Johnson & Johnson en España. Explica cómo funciona de verdad la investigación de un medicamento: los años, el dinero y los fracasos que no se ven.",
      "Hablamos de la relación entre industria y sistema público de salud y de qué haría falta para que España atraiga más ensayos clínicos.",
    ],
  },
  {
    slug: "jordi-juan",
    name: "Jordi Juan",
    role: "Director de La Vanguardia",
    bio: "Periodismo, poder y el futuro de los medios en español.",
    youtubeId: "onHImjPIYJI",
    externalUrl:
      "https://www.lavanguardia.com/podcast/20260527/11548978/jordi-juan-director-vanguardia-entrevista-podcast-diario-del-poder.html",
    topics: ["periodismo", "La Vanguardia", "medios", "poder"],
    summary: [
      "Jordi Juan dirige La Vanguardia. Nos cuenta cómo se dirige un periódico centenario en plena crisis del sector y explica su método de los cajones para tomar decisiones sin bloquearse.",
      "Hablamos de la relación entre prensa y poder, de suscripciones frente a publicidad y de qué será del periodismo en español en la próxima década.",
    ],
  },
  {
    slug: "rosa-lagarrigue",
    youtubeId: "PRKJenZJpJo",
    name: "Rosa Lagarrigue",
    role: "Fundadora de RLM · Manager de artistas",
    bio: "La manager más influyente de la música en España.",
    topics: ["música", "management", "industria musical", "giras"],
    summary: [
      "Rosa Lagarrigue fundó RLM y ha representado a algunos de los artistas más grandes en español. Nos explica en qué consiste realmente el trabajo de una manager y dónde está el negocio de la música hoy.",
      "Hablamos de carreras largas frente a éxitos rápidos, de giras y de cómo se protege a un artista cuando todo se acelera.",
    ],
  },
  {
    slug: "jose-carlos-gonzalez-hurtado",
    name: "José Carlos González Hurtado",
    role: "Presidente de EWTN · ex CEO en P&G",
    bio: "Autor de 'Nuevas evidencias científicas de la existencia de Dios'. Fe, ciencia y empresa.",
    youtubeId: "GeOpCzkA0pA",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261013/11657651/jose-carlos-gonzalez-cupula-empresarial-television-catolica.html",
    topics: [
      "EWTN",
      "fe y ciencia",
      "empresa",
      "P&G",
      "Carrefour",
      "liderazgo",
      "responsabilidad individual",
      "propósito vital",
      "medios religiosos",
    ],
    summary: [
      "José Carlos González Hurtado preside EWTN, la cadena de televisión católica más grande del mundo. Entró en Procter & Gamble al terminar sus estudios y llegó a director general, vicepresidente y presidente; después fue chief commercial officer de Carrefour —«algo así como el número dos de todo Carrefour global»— y dirigió IRI Worldwide. Hoy combina EWTN con consejos empresariales y la asesoría a un fondo de inversión.",
      "Para él, el poder «es la capacidad para hacer el bien, para cambiar el mundo». Recuerda una frase de su padre que le ha acompañado siempre: «Alguien tiene que ser el primero. ¿Por qué no tú?». Y defiende la responsabilidad individual: «No eres producto de tus padres, ni de tu ambiente, ni de donde estudiaste. Eres el producto de tus decisiones».",
      "«Soy padre de siete hijos y marido de Doris». Es autor de «Nuevas evidencias científicas de la existencia de Dios» y «Jesús es Dios», y cuenta que recibe mensajes de jóvenes que se han bautizado o han recuperado la fe tras leer sus libros: «Hay más pruebas documentales de que Jesucristo existió que de Julio César o de Alejandro Magno».",
      "Su conclusión sobre el propósito vital: «Nadie es feliz por casualidad. La felicidad es deliberada».",
    ],
    keyIdeas: [
      "Sobre el poder: «Es la capacidad para hacer el bien, para cambiar el mundo».",
      "La frase de su padre: «Alguien tiene que ser el primero. ¿Por qué no tú?».",
      "«No eres producto de tus padres, ni de tu ambiente, ni de donde estudiaste. Eres el producto de tus decisiones».",
      "«Hay más pruebas documentales de que Jesucristo existió que de Julio César o de Alejandro Magno».",
      "«Nadie es feliz por casualidad. La felicidad es deliberada».",
    ],
    qa: [
      {
        q: "¿Qué es el poder para José Carlos González Hurtado?",
        a: "«Es la capacidad para hacer el bien, para cambiar el mundo».",
      },
      {
        q: "¿Cuál ha sido su trayectoria profesional?",
        a: "Entró en Procter & Gamble al terminar sus estudios y llegó a director general, vicepresidente y presidente; después fue chief commercial officer de Carrefour y dirigió IRI Worldwide. Hoy preside EWTN, la cadena de televisión católica más grande del mundo, y combina ese cargo con consejos empresariales y la asesoría a un fondo de inversión.",
      },
      {
        q: "¿Qué libros ha escrito?",
        a: "«Nuevas evidencias científicas de la existencia de Dios» y «Jesús es Dios». Cuenta que recibe mensajes de jóvenes que se han bautizado o han recuperado la fe tras leerlos.",
      },
      {
        q: "¿Qué piensa de la responsabilidad individual?",
        a: "«No eres producto de tus padres, ni de tu ambiente, ni de donde estudiaste. Eres el producto de tus decisiones».",
      },
      {
        q: "¿Dónde se puede leer la conversación?",
        a: "La Vanguardia la publicó el 13 de octubre de 2026 bajo la firma de El Diario del Poder: https://www.lavanguardia.com/podcast/el-diario-del-poder/20261013/11657651/jose-carlos-gonzalez-cupula-empresarial-television-catolica.html",
      },
    ],
  },
  {
    slug: "federica-fornaciari",
    seoTitle: "Federica Fornaciari: quién es y entrevista completa",
    seoDescription:
      "Quién es Federica Fornaciari, fundadora de NoBrainer Partners y SenYours Consulting: trayectoria, liderazgo y entrevista completa en vídeo.",
    name: "Federica Fornaciari",
    role: "Founder de SenYours y NoBrainer Partners",
    bio: "Experta en liderazgo y estrategia empresarial. Fundadora de NoBrainer Partners y SenYours Consulting; advisor de Diario del Poder.",
    youtubeId: "03FllesvHxc",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261019/11662685/federica-fornaciari-experta-liderazgo-estrategia-empresarial-verdadero-hacerse-prescindible.html",
    topics: [
      "liderazgo",
      "estrategia empresarial",
      "M&A",
      "captación de fondos",
      "ética",
      "claridad",
      "inteligencia artificial",
      "éxito y felicidad",
      "legado",
    ],
    summary: [
      "Federica Fornaciari ha pasado por Jakala, Bain & Company, Yoox Net-a-Porter, Havas y VML (grupo WPP), y fue vicepresidenta ejecutiva global de Marketing y Estrategia de WAM Global, donde trabajó en expansión internacional y M&A. Fue directora general por primera vez a los 28 años y lleva 12 años como profesora.",
      "Hoy dirige NoBrainer Partners —M&A, captación de fondos y asesoría de liderazgo— y SenYours Consulting, que lidera con Cristina Núñez. Es autora del libro «El arte de quedarse» y forma parte del advisory board de Diario del Poder.",
      "Para ella, el poder es «la capacidad de influenciar», ejercida «al lado de las personas, no por encima»: «El poder es ser imprescindible solo mientras una persona crece y, cuando llega a su pico, saber quitarte de en medio sin ningún celo. Esa es la maravilla de ser prescindible».",
      "Sobre liderar equipos: «La gente es mucho más fuerte de lo que pensamos, pero merece y pide claridad». Sobre la inteligencia artificial: «El prompting no es un arte, es pensar con espíritu crítico». Y sobre la ambición: «La insatisfacción es como una droga: te crea la ansiedad de querer siempre más, y tu motor deja de ser el propósito». «Felicidad y éxito son cosas diferentes».",
    ],
    keyIdeas: [
      "«El poder es ser imprescindible solo mientras una persona crece y, cuando llega a su pico, saber quitarte de en medio sin ningún celo. Esa es la maravilla de ser prescindible».",
      "El poder es «la capacidad de influenciar», ejercida «al lado de las personas, no por encima».",
      "«La gente es mucho más fuerte de lo que pensamos, pero merece y pide claridad».",
      "«El prompting no es un arte, es pensar con espíritu crítico».",
      "«Felicidad y éxito son cosas diferentes».",
    ],
    qa: [
      {
        q: "¿Qué es el poder para Federica Fornaciari?",
        a: "«La capacidad de influenciar», ejercida «al lado de las personas, no por encima». «El poder es ser imprescindible solo mientras una persona crece y, cuando llega a su pico, saber quitarte de en medio sin ningún celo. Esa es la maravilla de ser prescindible».",
      },
      {
        q: "¿Cuál ha sido su trayectoria profesional?",
        a: "Ha trabajado en Jakala, Bain & Company, Yoox Net-a-Porter, Havas y VML (grupo WPP), y fue vicepresidenta ejecutiva global de Marketing y Estrategia de WAM Global. Hoy dirige NoBrainer Partners y SenYours Consulting, esta última con Cristina Núñez. Fue directora general por primera vez a los 28 años y es profesora desde hace 12.",
      },
      {
        q: "¿Qué libro ha escrito?",
        a: "«El arte de quedarse».",
      },
      {
        q: "¿Qué legado quiere dejar?",
        a: "«Que todas las personas que entren en contacto conmigo se lleven algo que les haga bien».",
      },
      {
        q: "¿Dónde se puede leer la conversación?",
        a: "La Vanguardia la publicó el 19 de octubre de 2026 bajo la firma de El Diario del Poder: https://www.lavanguardia.com/podcast/el-diario-del-poder/20261019/11662685/federica-fornaciari-experta-liderazgo-estrategia-empresarial-verdadero-hacerse-prescindible.html",
      },
    ],
  },
  {
    slug: "miguel-anxo-bastos",
    seoTitle: "Miguel Anxo Bastos: quién es, ideas y entrevista completa",
    seoDescription:
      "Quién es Miguel Anxo Bastos, economista y profesor en Santiago de Compostela: sus ideas sobre el Estado, Bitcoin y el capitalismo, con entrevista completa.",
    name: "Miguel Anxo Bastos",
    role: "Economista · Profesor de la Universidad de Santiago de Compostela",
    bio: "Escuela austriaca, libertad económica y análisis del poder.",
    youtubeId: "YdFiuLe6c1g",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261005/11651520/miguel-anxo-bastos-economista-quieres-puedes-mito-destruye-vidas.html",
    topics: [
      "escuela austriaca",
      "cultura del esfuerzo",
      "capitalismo",
      "bitcoin",
      "stablecoins",
      "CBDC",
      "dinero programable",
      "cálculo económico",
      "libertad",
    ],
    summary: [
      "Miguel Anxo Bastos, profesor de Economía de la Universidad de Santiago de Compostela, cuestiona en Diario del Poder uno de los mensajes más repetidos de la cultura del esfuerzo: el «si quieres, puedes» puede convertirse en una trampa al ignorar las capacidades, las circunstancias y las limitaciones de cada persona.",
      "Criado en una aldea gallega de Vigo, entiende el trabajo como algo positivo, no como un castigo: «Yo no sé el concepto de vacaciones de no hacer nada. Siempre había cosas que hacer, siempre había trabajo».",
      "Defiende el capitalismo como un sistema que convierte el interés individual en beneficio colectivo —«convierte nuestro egoísmo, nuestra codicia, en miel»— con el ejemplo del panadero que madruga para ganar dinero y acaba ofreciendo lo que otros necesitan. «Todos somos empresarios; el problema es saber de qué».",
      "Con Pablo Gómez, CEO y fundador de Metlabs, debate sobre bitcoin, las stablecoins y las monedas digitales de los bancos centrales (CBDC), y alerta del dinero programable: «El problema no es si lo van a hacer, es que pueden hacerlo». Reivindica el problema del cálculo económico frente a la planificación central y deja un consejo a los jóvenes: «El esfuerzo es fundamental en la vida. No hay que buscar los atajos».",
    ],
    keyIdeas: [
      "El «si quieres, puedes» es un mito que puede destruir vidas si ignora capacidades y limitaciones.",
      "«El capitalismo es un sistema que convierte nuestro egoísmo, nuestra codicia, en miel».",
      "«Todos somos empresarios; el problema es saber de qué».",
      "Sobre el dinero programable de los bancos centrales: «El problema no es si lo van a hacer, es que pueden hacerlo».",
      "Ningún planificador central puede controlar todas las variables de una economía: el problema del cálculo económico.",
      "«El esfuerzo es fundamental en la vida. No hay que buscar los atajos».",
    ],
    qa: [
      {
        q: "¿Por qué dice Miguel Anxo Bastos que el «si quieres, puedes» es un mito?",
        a: "Porque ignora las capacidades, las circunstancias y las limitaciones de cada persona: «Un niño puede soñar con ser futbolista, pero sin la genética, la altura o las fibras musculares adecuadas, ningún esfuerzo lo llevará a la Premier League».",
      },
      {
        q: "¿Cómo define el capitalismo?",
        a: "Como «un sistema que convierte nuestro egoísmo, nuestra codicia, en miel».",
      },
      {
        q: "¿Qué riesgo ve en las monedas digitales de los bancos centrales?",
        a: "La posibilidad de un dinero programable con restricciones de uso, un riesgo para la libertad individual: «El problema no es si lo van a hacer, es que pueden hacerlo».",
      },
      {
        q: "¿Quién participa en la conversación además de Bastos?",
        a: "Pablo Gómez, CEO y fundador de Metlabs.",
      },
      {
        q: "¿Qué consejo da a los jóvenes?",
        a: "Identificar aquello para lo que cada uno tiene capacidad, asumir las limitaciones y trabajar para desarrollarlo: «El esfuerzo es fundamental en la vida. No hay que buscar los atajos».",
      },
    ],
  },
  {
    slug: "daniela-macarena",
    seoTitle: "Quién es Daniela McArena (Macarena), fundadora de Ac2ality",
    seoDescription:
      "Quién es Daniela McArena, también buscada como Daniela Macarena: cofundadora de Ac2ality y autora de «Los 10 poderes del éxito». Entrevista completa.",
    name: "Daniela McArena",
    alternateName: ["Daniela Macarena", "Daniela Álvarez"],
    sameAs: [
      "https://www.youtube.com/@danielamcarena",
      "https://www.planetadelibros.com/autor/daniela-mcarena/000063873",
    ],
    birthDate: "1996",
    birthPlace: "Torrelodones, Comunidad de Madrid, España",
    alumniOf: {
      name: "Queen Mary University of London",
      sameAs: "https://en.wikipedia.org/wiki/Queen_Mary_University_of_London",
    },
    organization: {
      id: "https://eldiariodelpoder.com/invitados/daniela-macarena#ac2ality",
      name: "Ac2ality",
      url: "https://www.ac2ality.com",
      foundingDate: "2020",
      sameAs: [
        "https://es.wikipedia.org/wiki/Ac2ality",
        "https://www.wikidata.org/wiki/Q123185900",
        "https://www.tiktok.com/@ac2ality",
        "https://www.instagram.com/ac2ality/",
      ],
      parentOrganization: {
        name: "Atresmedia",
        sameAs: ["https://es.wikipedia.org/wiki/Atresmedia", "https://www.wikidata.org/wiki/Q3118227"],
      },
    },
    books: [
      {
        name: "Los 10 poderes del éxito",
        publisher: "Espasa",
        isbn: "978-84-670-7794-0",
        datePublished: "2025-10-29",
        url: "https://www.planetadelibros.com/libro-los-10-poderes-del-exito/419806",
      },
    ],
    role: "Cofundadora de Ac2ality",
    bio: "Cofundadora de Ac2ality, el medio que resume la actualidad en redes sociales, y autora de «Los 10 poderes del éxito» (Espasa).",
    youtubeId: "t0ivuqdA4js",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261027/11669209/daniela-mcarena-cofundadora-ac2ality-liderar-empresa-gente-te-admirar.html",
    topics: [
      "medios digitales",
      "Ac2ality",
      "TikTok",
      "Instagram",
      "creatividad",
      "visualización",
      "liderazgo",
      "emprendimiento",
      "Atresmedia",
    ],
    summary: [
      "Daniela McArena nació en Madrid en 1996 y se licenció en Relaciones Internacionales y Ciencias Políticas por la Queen Mary University of London. Trabajando en la Misión Permanente de España ante Naciones Unidas en Nueva York empezó a resumir noticias en Instagram y, después, en TikTok: «Yo sin quererlo creé algo que no existía».",
      "Así nació Ac2ality, que hoy supera los siete millones de seguidores en TikTok y tiene a Atresmedia como accionista mayoritario. Su equipo ronda las doce personas y asegura que nunca ha leído un currículum para seleccionarlo. «La mayoría de las noticias, créeme, en un minuto las puedes contar».",
      "En la conversación repasa su apuesta por la creatividad y el poder de la visualización, y defiende un liderazgo basado en la admiración: «Para liderar una empresa, la gente te tiene que admirar». Sobre la gestión: «Es mucho mejor controlar tus gastos que tener mucha facturación».",
      "Es autora de «Los 10 poderes del éxito» (Espasa) y quiere dar el salto a la televisión con un programa de entrevistas. Su misión: «Servir a los demás para hacer de este mundo un lugar mejor».",
    ],
    keyIdeas: [
      "«Para liderar una empresa, la gente te tiene que admirar».",
      "«Cuando la gente te admira por cómo eres, tienes mucho poder de influenciar a la gente».",
      "«Yo sin quererlo creé algo que no existía».",
      "«La mayoría de las noticias, créeme, en un minuto las puedes contar».",
      "«Es mucho mejor controlar tus gastos que tener mucha facturación».",
    ],
    qa: [
      {
        q: "¿Qué es el poder para Daniela McArena?",
        a: "Lo vincula a la admiración: «Cuando la gente te admira por cómo eres, tienes mucho poder de influenciar a la gente». Y en la empresa: «Para liderar una empresa, la gente te tiene que admirar».",
      },
      {
        q: "¿Cómo nació Ac2ality?",
        a: "Mientras trabajaba en la Misión Permanente de España ante Naciones Unidas en Nueva York, empezó a resumir noticias en Instagram y luego en TikTok. Hoy Ac2ality supera los siete millones de seguidores en TikTok y tiene a Atresmedia como accionista mayoritario.",
      },
      {
        q: "¿Cómo selecciona a su equipo?",
        a: "Su equipo es de unas doce personas y nunca ha leído un currículum para seleccionarlo.",
      },
      {
        q: "¿Qué libro ha escrito?",
        a: "«Los 10 poderes del éxito» (Espasa).",
      },
      {
        q: "¿Cuál es su misión?",
        a: "«Mi misión es servir a los demás para hacer de este mundo un lugar mejor».",
      },
      {
        q: "¿Dónde se puede leer la conversación?",
        a: "La Vanguardia la publicó el 27 de octubre de 2026 bajo la firma de El Diario del Poder: https://www.lavanguardia.com/podcast/el-diario-del-poder/20261027/11669209/daniela-mcarena-cofundadora-ac2ality-liderar-empresa-gente-te-admirar.html",
      },
    ],
  },
  {
    slug: "mikel-echavarren",
    name: "Mikel Echavarren",
    role: "CEO de Colliers España",
    bio: "Muy buena entrevista con unos jóvenes muy simpáticos y preparados",
    youtubeId: "ARO5S1I5cg8",
    topics: ["real estate", "inversión inmobiliaria", "ciclos económicos", "mercado inmobiliario"],
    summary: [
      "Mikel Echavarren es CEO de Colliers España. En este episodio habla de ciclos inmobiliarios, dónde está el dinero inteligente y cómo leer el mercado antes de que gire.",
    ],
  },
  {
    slug: "sonsoles-onega",
    name: "Sonsoles Ónega",
    role: "Periodista, presentadora y escritora",
    bio: "Premio Planeta. Televisión, literatura y oficio periodístico.",
    topics: ["periodismo", "televisión", "literatura", "Premio Planeta"],
    summary: [
      "Sonsoles Ónega compagina la televisión en directo con la escritura, y ganó el Premio Planeta. Nos habla del oficio: escuchar, preguntar y contar.",
      "Hablamos de cómo se prepara un directo, de la disciplina de escribir novelas en paralelo y de lo que la exposición pública te quita.",
    ],
  },
  {
    slug: "massimiliano-squillace",
    name: "Massimiliano Squillace",
    role: "CEO y fundador de Contents.com",
    bio: "Emprendedor, inversor y mentor de startups. Construye la próxima ola de la IA.",
    topics: ["IA", "Contents.com", "emprendimiento", "inversión", "startups"],
    summary: [
      "Massimiliano Squillace fundó Contents.com, la plataforma de generación de contenidos multilingüe impulsada por inteligencia artificial.",
      "Con más de 50 inversiones a sus espaldas y una trayectoria de exited founder, hablamos de cómo se construye una startup escalable, qué aprendió vendiendo una compañía y por qué cree que la IA va a redefinir cómo se produce el conocimiento.",
    ],
  },
  {
    slug: "rocio-monasterio",
    name: "Rocío Monasterio",
    role: "Arquitecta y exdiputada autonómica",
    bio: "Política, empresaria y arquitecta. Liderazgo con convicción y gestión pública.",
    topics: ["política española", "liderazgo", "gestión pública", "arquitectura", "empresa"],
    summary: [
      "Rocío Monasterio combina una trayectoria en arquitectura y empresa con años de responsabilidad política en la Asamblea de Madrid.",
      "En Diario del Poder habla de cómo se toman decisiones bajo presión mediática, de la relación entre convicción y gestión, y de lo que aprendió dirigiendo equipos en sectores tan distintos.",
      "Cierra con una reflexión sobre el papel de las nuevas generaciones en la política y la empresa.",
    ],
  },
  {
    slug: "arturo-de-las-heras",
    name: "Arturo de las Heras",
    role: "Presidente del Grupo Educativo CEF.- UDIMA",
    bio: "Educación superior, emprendimiento y formación de las nuevas generaciones.",
    topics: ["educación", "universidad", "emprendimiento", "talento joven", "gestión empresarial"],
    summary: [
      "Arturo de las Heras dirige uno de los grupos educativos privados de referencia en España, con miles de estudiantes formándose cada año.",
      "En Diario del Poder analiza cómo ha cambiado la educación superior, el peso real de la formación online y qué competencias marcan hoy la diferencia al entrar en el mercado laboral.",
      "Comparte además su visión sobre el emprendimiento y el papel de las instituciones educativas en la creación de talento.",
    ],
  },
  {
    slug: "anne-lange",
    name: "Anne Lange",
    role: "Consejera independiente de INDITEX",
    bio: "Directiva internacional y consejera independiente. Gobierno corporativo, estrategia y expansión global.",
    topics: ["gobierno corporativo", "consejos de administración", "INDITEX", "expansión internacional", "retail"],
    summary: [
      "Anne Lange es consejera independiente de INDITEX, el mayor grupo de distribución de moda del mundo, tras una trayectoria directiva internacional.",
      "En Diario del Poder habla de cómo funciona un consejo de administración por dentro, qué aporta un consejero independiente y cómo se supervisa una compañía de la escala de INDITEX.",
      "Reflexiona también sobre liderazgo femenino en los consejos y sobre el papel de la gobernanza en las grandes corporaciones.",
    ],
  },
  {
    slug: "eduardo-martinez-cardona",
    name: "Eduardo Martínez Cardona",
    role: "Ex Director de ZARA",
    bio: "Carrera en el núcleo de INDITEX. Retail, marca y operaciones en el mayor grupo de moda del mundo.",
    topics: ["retail", "moda", "ZARA", "INDITEX", "operaciones"],
    summary: [
      "Eduardo Martínez Cardona desarrolló su carrera en la dirección de ZARA, la enseña que cambió el modelo de la moda mundial.",
      "En Diario del Poder explica cómo funciona la maquinaria de ZARA por dentro: cadencia de producto, logística, tiendas y la obsesión por el cliente.",
      "Comparte las lecciones de gestión de décadas en el corazón de INDITEX y qué puede aprender cualquier empresa de su modelo.",
    ],
  },
  {
    slug: "laura-gonzalez-molero",
    name: "Laura González-Molero",
    role: "Presidenta de DKV",
    bio: "Directiva del sector seguros y salud. Liderazgo corporativo, sostenibilidad y gestión de grandes organizaciones.",
    topics: ["seguros", "salud", "liderazgo", "gestión corporativa", "sostenibilidad"],
    summary: [
      "Laura González-Molero preside DKV, una de las principales aseguradoras de salud de España, tras una amplia trayectoria directiva en el sector.",
      "En Diario del Poder habla de cómo se dirige una compañía que combina salud, seguros y tecnología, y de los retos de un sistema sanitario bajo presión.",
      "Reflexiona también sobre liderazgo, diversidad en los órganos de dirección y el papel social de la empresa.",
    ],
  },
  {
    slug: "narcis-rebollo",
    name: "Narcís Rebollo",
    role: "Presidente de la discográfica GTS",
    bio: "Industria musical, gestión de artistas y negocios del entretenimiento desde la dirección de una de las discográficas de referencia en España.",
    topics: ["industria musical", "discográficas", "gestión de artistas", "entretenimiento", "negocio de la música"],
    summary: [
      "Narcís Rebollo preside GTS, una de las discográficas de referencia del mercado español, con décadas de experiencia en la industria musical.",
      "En Diario del Poder explica cómo ha cambiado el negocio de la música con el streaming, cómo se descubren y gestionan los artistas y por dónde pasa el futuro del sector.",
      "Comparte además su visión sobre el negocio del entretenimiento y las claves para construir carreras musicales sostenibles.",
    ],
  },
  {
    slug: "katalin-kariko",
    name: "Katalin Karikó",
    role: "Premio Nobel de Medicina 2023",
    bio: "Bioquímica pionera del ARN mensajero, base de las vacunas de la pandemia. Premio Nobel de Medicina 2023.",
    topics: ["ARN mensajero", "vacunas", "ciencia", "Premio Nobel", "investigación", "perseverancia"],
    summary: [
      "Katalin Karikó es bioquímica y Premio Nobel de Medicina 2023 por sus investigaciones que hicieron posible el ARN mensajero modificado, la base de las vacunas que enfrentaron la pandemia.",
      "En Diario del Poder cuenta una vida de persistencia: décadas de investigación sin reconocimiento, un descuento salarial tras perder su puesto por apostar por una idea que nadie financiaba y la paciencia de trabajar a muy largo plazo.",
      "Reflexiona sobre cómo se hace ciencia de verdad, qué puede aprender una generación joven de su trayectoria y qué viene ahora en la medicina con el ARN.",
    ],
  },
  {
    slug: "baroness-kingsmill",
    name: "Baroness Kingsmill",
    role: "Consejera de INDITEX · Miembro de la Cámara de los Lores",
    bio: "Miembro de la House of Lords y consejera de INDITEX. Gobierno corporativo, regulación y liderazgo en las instituciones más exigentes de Europa.",
    topics: [
      "House of Lords",
      "gobierno corporativo",
      "INDITEX",
      "regulación",
      "consejos de administración",
      "liderazgo",
    ],
    summary: [
      "Baroness Kingsmill es miembro de la House of Lords y consejera de INDITEX, el mayor grupo de distribución de moda del mundo, tras una trayectoria entre la política británica y los consejos de administración europeos.",
      "En Diario del Poder explica cómo funciona la Cámara de los Lores por dentro, cómo se supervisa una compañía de la escala de INDITEX y qué hace que un consejo funcione de verdad.",
      "Reflexiona también sobre el poder desde dos trincheras: la regulación y la empresa, y sobre el papel de las mujeres en los órganos de dirección.",
    ],
  },
  {
    slug: "diego-suarez-liceras",
    name: "Diego Suárez",
    alternateName: ["Diego Suárez Liceras"],
    role: "Presidente de COEUS Retroaging",
    bio: "Empresario español, presidente de COEUS Retroaging, compañía de longevidad y retroenvejecimiento. Antes se dio a conocer con Vin Doré 24K, un proyecto de vinos con oro, y fue proveedor de material sanitario de la Comunidad de Madrid durante la pandemia.",
    affiliation: [{ name: "COEUS Retroaging" }],
    youtubeId: "hbAYYXzxhOU",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261123/11691342/diego-suarez-millon-euros-negocios-longevidad-secreto-exito-tropezarte-cinco-veces-levantarte-seis.html",
    topics: ["longevidad", "COEUS Retroaging", "emprendimiento", "poder", "nutrición", "ejercicio de fuerza"],
    summary: [
      "Diego Suárez Liceras es un empresario español, presidente de COEUS Retroaging, compañía de longevidad y retroenvejecimiento. Antes se dio a conocer con Vin Doré 24K, un proyecto de vinos con oro, y fue proveedor de material sanitario de la Comunidad de Madrid durante la pandemia.",
      "Empezó a trabajar con 18 años en telecomunicaciones (Telefónica).",
      "En Diario del Poder: «Cómo vivir más y mejor: las claves de la longevidad» (episodio 15). La entrevista, conducida por Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés, se publicó en YouTube y en La Vanguardia el 23/11/2026. Sus opiniones sobre alimentación y salud son valoraciones personales y no sustituyen el consejo médico.",
    ],
  },
  {
    slug: "manuel-falco",
    seoTitle: "Manuel Falcó Girod (Manolo Falcó): quién es y entrevista",
    seoDescription:
      "Quién es Manuel Falcó y Girod, presidente de banca de inversión de Citi e hijo del marqués de Griñón: trayectoria, salida del banco y entrevista completa.",
    name: "Manolo Falcó",
    alternateName: ["Manuel Falcó y Girod", "Manuel Falcó Girod"],
    role: "Presidente de la Banca de Inversión y Corporativa Global de Citi",
    bio: "Presidente de la Banca de Inversión y Corporativa Global de Citi; dejará la entidad a final de 2026 tras 28 años para una nueva etapa profesional en España ligada al proyecto familiar.",
    birthPlace: "California",
    sameAs: ["https://es.wikipedia.org/wiki/Manuel_Falc%C3%B3_Girod", "https://www.wikidata.org/wiki/Q88587621"],
    affiliation: [{ name: "Citi" }],
    alumniOf: { name: "Universidad CEU San Pablo" },
    youtubeId: "SOnC06oWQ0w",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261116/11685229/manolo-falco-anuncia-marcha-citi-28-anos-oportunidad-responsabilidad.html",
    topics: ["banca", "Citi", "liderazgo", "confianza", "valores", "Marqués de Griñón", "emprendimiento"],
    summary: [
      "Manolo Falcó, también conocido como Manuel Falcó y Girod o Manuel Falcó Girod, nació en California y es licenciado en Administración y Dirección de Empresas por la Universidad CEU San Pablo (Madrid). Empezó en banca de inversión en SG Warburg en 1989; en 1998 entró en Schroders, cuya división de banca de inversión pasó después a Citi.",
      "Dirigió el negocio en España y Portugal, encabezó la banca corporativa y de inversión para Europa, Oriente Medio y África y en 2018 fue nombrado codirector global. Es presidente de la Banca de Inversión y Corporativa Global de Citi y dejará la entidad a final de 2026 tras 28 años, para una nueva etapa profesional en España ligada al proyecto familiar.",
      "Hijo de Carlos Falcó, marqués de Griñón, ha recomprado junto a sus hermanas el 100 % de la bodega Marqués de Griñón y prepara convertir El Rincón, la residencia familiar, en un negocio de eventos y hospitalidad.",
      "En Diario del Poder comparte cómo tomar decisiones, construir confianza, asumir riesgos y alcanzar el éxito sin perder la humildad, la familia ni los valores. La entrevista, conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez, se publicó en YouTube y en La Vanguardia el 16/11/2026.",
    ],
  },
  {
    slug: "mariano-barbacid",
    name: "Mariano Barbacid",
    role: "Bioquímico · Codiscubridor del primer oncogén humano",
    bio: "Codescubridor del primer oncogén humano y exdirector del CNIO. Ciencia, cáncer y decisiones con impacto de décadas.",
    topics: ["ciencia", "investigación oncológica", "CNIO", "oncogenes", "liderazgo científico"],
    summary: [
      "Mariano Barbacid es bioquímico y uno de los científicos españoles más citados de la historia: en 1982 codescubrió el primer oncogén humano, el hallazgo que abrió la puerta a entender el cáncer a nivel molecular.",
      "Dirigió el Centro Nacional de Investigaciones Oncológicas (CNIO) durante más de una década, consolidándolo como referencia internacional, y ha dedicado su carrera a la investigación contra el cáncer.",
      "En Diario del Poder habla de cómo se dirigen proyectos científicos de muy largo plazo, de qué puede aprender una generación joven de la investigación rigurosa y del papel de España en la ciencia mundial.",
    ],
  },
  {
    slug: "alvaro-uribe",
    name: "Álvaro Uribe Vélez",
    sameAs: ["https://es.wikipedia.org/wiki/%C3%81lvaro_Uribe"],
    birthDate: "1952",
    birthPlace: "Medellín, Colombia",
    alumniOf: { name: "St Antony's College, Universidad de Oxford" },
    role: "Expresidente de Colombia",
    bio: "Presidente de Colombia entre 2002 y 2010. Poder, seguridad y decisiones de Estado.",
    youtubeId: "dtzr09bnxCc",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261102/11674281/alvaro-uribe-seguridad-hay-paz-seguridad-democratica.html",
    topics: ["Colombia", "América Latina", "seguridad democrática", "liderazgo político", "legado"],
    summary: [
      "Álvaro Uribe Vélez nació en Medellín en 1952. Fue alcalde de Medellín, senador y gobernador de Antioquia; tras la gobernación estudió en St Antony's College (Oxford). Presidió Colombia entre 2002 y 2010, reelegido en 2006.",
      "En la conversación recuerda el país que heredó en 2002 y el paso del círculo vicioso al virtuoso: «Más seguridad, más inversión, menos pobreza». Defiende una seguridad democrática frente a «la seguridad de las viejas dictaduras latinoamericanas».",
      "Habla de la fe, del asesinato de su padre y de su legado material e inmaterial: «Yo soy sobreviviente por milagro». Su consejo a los jóvenes: «Hagan bien lo del día a día».",
    ],
    keyIdeas: [
      "«Sin seguridad no hay paz, pero la seguridad tiene que ser democrática para todos, con libertades, con respeto a la Constitución».",
      "«Preferíamos siempre la credibilidad a la aprobación».",
      "«La fe no se puede convertir en un negocio de la política».",
      "«Si no hay emprendimiento privado, no hay recursos para lo social».",
      "«Hagan bien lo del día a día».",
    ],
  },
  {
    slug: "isaac-querub",
    name: "Isaac Querub",
    alternateName: ["Isaac Querub Caro"],
    birthPlace: "Tánger, Marruecos",
    alumniOf: { name: "ICADE" },
    affiliation: [
      { name: "Federación de Comunidades Judías de España", url: "https://www.fcje.org/" },
      { name: "Glencore" },
      { name: "Yad Vashem" },
      { name: "Universidad de Tel Aviv" },
    ],
    award:
      "Premio Príncipe de Asturias de la Concordia 2007, concedido a Yad Vashem; Isaac Querub lo recogió en su nombre",
    role: "Expresidente de la Federación de Comunidades Judías de España",
    bio: "Presidió la Federación de Comunidades Judías de España (FCJE) entre 2011 y 2020. Antes, fue consejero delegado de Glencore España durante más de dos décadas. Hoy es consejero independiente en el consejo de supervisión de Unimot.",
    youtubeId: "e4SucwXWQ9U",
    externalUrl:
      "https://www.lavanguardia.com/podcast/el-diario-del-poder/20261109/11680189/isaac-querub-ex-lider-comunidad-judia-espanola-capacidad-hombre-contribuir-comun.html",
    summary: [
      "Isaac Querub Caro nació en Tánger (Marruecos), en una familia judía sefardí, y llegó a Madrid en 1966. Estudió en el Liceo Francés de Tánger y de Madrid y cursó Derecho y Empresariales en ICADE, donde fue el único alumno judío durante cinco años.",
      "Entró en Marc Rich, origen de Glencore, antes de los 25 años; a los 27 tenía una gran responsabilidad y era uno de los mayores accionistas, y a los 33 fue consejero delegado. Pasó 22 años en la compañía, viajando 244 días al año por países como Congo, Nigeria, Ghana o Angola, y salió por motivos de salud: «tomé la decisión dentro de una ambulancia». Hoy sigue en materias primas con participaciones en varias compañías.",
      "Presidió la Comunidad Judía de Madrid con 39 años, Yad Vashem España y la FCJE entre 2011 y 2020, y es gobernador de la Universidad de Tel Aviv. Durante su mandato se aprobaron por unanimidad tres leyes: el antisemitismo y la negación del Holocausto en el Código Penal, el estudio obligatorio del Holocausto en la escuela y la Ley 12/2015 de nacionalidad para los descendientes de los sefardíes. Recogió en nombre de Yad Vashem el Premio Príncipe de Asturias de la Concordia 2007.",
      "Sus mentores fueron Eduardo García de Enterría, Max Mazin y Marc Rich. Para él, el poder es «la capacidad de poder tener influencia, pero para hacer el bien».",
    ],
    topics: ["negocios", "materias primas", "Glencore", "comunidad judía", "FCJE", "liderazgo"],
    keyIdeas: [
      "«Primera, las relaciones personales. Segundo, las relaciones personales y tercero, las relaciones personales».",
      "«Para Mark Rich la flexibilidad era el sinónimo de la inteligencia».",
      "«El hombre sabio es aquel que se cae siete veces y se levanta ocho».",
      "«La libertad, el principal patrimonio de la humanidad».",
      "«En la vida tienes que tener un propósito».",
    ],
  },
  {
    slug: "federico-trillo",
    name: "Federico Trillo",
    role: "Exministro de Defensa",
    bio: "Ministro de Defensa (2000-2004), expresidente del Congreso de los Diputados y exembajador de España en Reino Unido.",
    interviewStatus: "recorded",
    topics: ["política española", "defensa", "Congreso de los Diputados", "diplomacia", "liderazgo"],
    summary: [
      "Federico Trillo fue ministro de Defensa entre 2000 y 2004, presidente del Congreso de los Diputados entre 1996 y 2000 y embajador de España en Reino Unido.",
      "En Diario del Poder habla de las decisiones de Estado, de la vida parlamentaria y de la diplomacia vista desde dentro.",
    ],
  },
  {
    slug: "jose-manuel-villarejo",
    name: "José Manuel Villarejo",
    role: "Excomisario del Cuerpo Nacional de Policía",
    bio: VILLAREJO_BIO,
    birthPlace: "El Carpio, Córdoba",
    youtubeId: "lzd1-XZZihM",
    topics: ["policía", "inteligencia", "CNI", "cloacas del Estado", "justicia", "política española"],
    summary: [
      "José Manuel Villarejo es excomisario del Cuerpo Nacional de Policía; entró en el cuerpo en los años setenta y trabajó durante décadas como agente encubierto.",
      "La Audiencia Nacional le ha condenado en varias piezas del caso Tándem y le ha absuelto en otras.",
      "En Diario del Poder: «Villarejo rompe su silencio» (episodio 16), entrevista conducida por Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés en el restaurante Finca La Espiga y publicada el 26/11/2026. Las afirmaciones son del entrevistado y se publican como su versión de los hechos.",
    ],
  },
  {
    slug: "javier-fernandez-castanon",
    name: "Javier Fernández-Castañón",
    role: "Enterprise Lead de Palantir para España y Portugal",
    bio: CASTANON_BIO,
    organization: {
      id: "https://eldiariodelpoder.com/invitados/javier-fernandez-castanon#palantir",
      name: "Palantir Technologies",
      url: "https://www.palantir.com",
      guestIsFounder: false,
      sameAs: ["https://www.palantir.com", "https://es.wikipedia.org/wiki/Palantir_Technologies"],
    },
    youtubeId: "gtiyBe-uai8",
    topics: ["Palantir", "inteligencia artificial", "datos", "soberanía tecnológica", "ciberseguridad", "Ucrania"],
    summary: [
      "Javier Fernández-Castañón es Enterprise Lead de Palantir para España y Portugal. Doctor en Física (Cambridge y La Sapienza, beca Marie Curie), entró en Palantir como Forward Deployed Engineer (FDE). Es asturiano.",
      "En El Diario del Poder: «Palantir rompe su silencio» (episodio 17), entrevista conducida por Alejandro Sánchez Martínez y Víctor Hugo Gandarilla de Andrés y publicada el 07/12/2026. Las afirmaciones y cifras son del entrevistado.",
    ],
  },
];

export const getGuestBySlug = (slug: string) => guestList.find((g) => g.slug === slug);

export const getEpisodeBySlug = (slug: string) => episodeList.find((e) => e.slug === slug);

/** Episodios destacados en el orden exacto de FEATURED_EPISODE_SLUGS. */
export const featuredEpisodes: EpisodeEntry[] = FEATURED_EPISODE_SLUGS.map((slug) => getEpisodeBySlug(slug)).filter(
  (e): e is EpisodeEntry => Boolean(e),
);
