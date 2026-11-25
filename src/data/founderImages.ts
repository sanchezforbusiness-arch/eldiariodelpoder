// Fotos de los fundadores servidas desde /public con URL absoluta estable (JSON-LD).
export const FOUNDER_ALEJANDRO_IMAGE_URL = "https://eldiariodelpoder.com/images/founder-alejandro.webp";
export const FOUNDER_VICTOR_IMAGE_URL = "https://eldiariodelpoder.com/images/founder-victor.webp";
export const FOUNDER_ALEJANDRO_ALT = "Alejandro Sánchez Martínez, cofundador de El Diario del Poder";
export const FOUNDER_VICTOR_ALT = "Víctor Hugo Gandarilla de Andrés, cofundador de El Diario del Poder";

export const founderImageObject = (url: string, name: string) => ({
  "@type": "ImageObject",
  url,
  contentUrl: url,
  width: 724,
  height: 1086,
  caption: name,
});

export const alejandroImage = founderImageObject(FOUNDER_ALEJANDRO_IMAGE_URL, "Alejandro Sánchez Martínez");
export const victorImage = founderImageObject(FOUNDER_VICTOR_IMAGE_URL, "Víctor Hugo Gandarilla de Andrés");

const SITE = "https://eldiariodelpoder.com";
export const absoluteImageUrl = (url: string) => (/^https?:\/\//.test(url) ? url : `${SITE}${url.startsWith("/") ? "" : "/"}${url}`);
