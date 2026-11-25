import { Link } from "@tanstack/react-router";
import founderAlejandro from "@/assets/founder-alejandro.webp";
import founderVictor from "@/assets/founder-victor.webp";
import { FOUNDER_ALEJANDRO_ALT, FOUNDER_VICTOR_ALT } from "@/data/founderImages";

/** Bloque compacto con las fotos de los dos fundadores y sus nombres enlazados. */
export function FoundersByline({ label, line }: { label: string; line?: string }) {
  return (
    <div className="border-t border-border pt-8 mt-12">
      <p className="mono-label mb-5">{label}</p>
      <ul className="flex flex-wrap gap-6">
        <li className="flex items-center gap-3">
          <img src={founderAlejandro} alt={FOUNDER_ALEJANDRO_ALT} width={96} height={96} loading="lazy" decoding="async" className="h-10 w-10 rounded-full border border-border object-cover" />
          <Link to="/alejandro-sanchez-martinez" className="underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"><span translate="no" className="notranslate">Alejandro Sánchez Martínez</span></Link>
        </li>
        <li className="flex items-center gap-3">
          <img src={founderVictor} alt={FOUNDER_VICTOR_ALT} width={96} height={96} loading="lazy" decoding="async" className="h-10 w-10 rounded-full border border-border object-cover" />
          <Link to="/victor-hugo-gandarilla-de-andres" className="underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"><span translate="no" className="notranslate">Víctor Hugo Gandarilla de Andrés</span></Link>
        </li>
      </ul>
      {line && <p className="mt-5 text-muted-foreground">{line}</p>}
    </div>
  );
}
