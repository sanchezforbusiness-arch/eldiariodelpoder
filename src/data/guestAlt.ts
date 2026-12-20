import { guestList, episodeList } from "./podcast";

// Invitadas: concordancia del texto alternativo («entrevistada»/«invitada»).
const FEMALE = new Set([
  "aline-finat",
  "anne-lange",
  "baroness-kingsmill",
  "daniela-macarena",
  "esperanza-aguirre",
  "federica-fornaciari",
  "katalin-kariko",
  "laura-gonzalez-molero",
  "rocio-monasterio",
  "rosa-lagarrigue",
  "sonsoles-onega",
]);

/**
 * Texto alternativo de la foto de un invitado: «Nombre, cargo, entrevistado/a en El Diario del Poder».
 * Solo se dice «entrevistado/a» si hay episodio publicado o entrevista grabada; si no, «invitado/a de».
 */
export function guestImageAlt(slugOrName: string): string {
  const g = guestList.find((x) => x.slug === slugOrName) ?? guestList.find((x) => x.name === slugOrName);
  if (!g) return `${slugOrName}, entrevistado en El Diario del Poder`;
  const f = FEMALE.has(g.slug);
  const interviewed = g.interviewStatus === "recorded" || episodeList.some((e) => e.guestSlug === g.slug);
  const tail = interviewed ? (f ? "entrevistada en" : "entrevistado en") : f ? "invitada de" : "invitado de";
  return `${g.name}${g.role ? `, ${g.role}` : ""}, ${tail} El Diario del Poder`;
}
