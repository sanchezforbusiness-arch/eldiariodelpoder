import aznarFaes from "@/assets/bts-aznar-faes.webp";
import aznarFirma from "@/assets/bts-aznar-firma.webp";
import monitor from "@/assets/bts-monitor-aznar.webp";
import lasso from "@/assets/bts-guillermo-lasso.webp";
import andres from "@/assets/bts-andres-rodriguez.webp";
import mikelPalco from "@/assets/bts-mikel-palco.webp";
import hostsPalco from "@/assets/bts-hosts-palco.webp";
import metropolitano from "@/assets/bts-metropolitano.webp";
import urbea from "@/assets/bts-jordi-urbea-talk.webp";
import osasuna from "@/assets/bts-osasuna.webp";
import signingHands from "@/assets/bts-signing-hands.webp";
import setMonitors from "@/assets/bts-set-monitors.webp";
import upload1 from "@/assets/upload-1C6E912A.jpg.asset.json";
import upload2 from "@/assets/upload-56D2680B.jpg.asset.json";
import upload3 from "@/assets/upload-846FDD15.jpg.asset.json";
import upload4 from "@/assets/upload-E1BC5EA9.jpg.asset.json";
import extra1 from "@/assets/backstage-extra-1.jpeg.asset.json";
import extra2 from "@/assets/backstage-extra-2.jpeg.asset.json";
import extra3 from "@/assets/backstage-extra-3.jpeg.asset.json";
import extra4 from "@/assets/backstage-extra-4.jpeg.asset.json";

type Shot = { src: string; alt: string; caption: string; pos?: string };
const shots: Shot[] = [
  { src: aznarFaes, alt: "Grabación de El Diario del Poder: con José María Aznar en FAES", caption: "Aznar · FAES" },
  { src: signingHands, alt: "Grabación de El Diario del Poder: aznar firmando libro", caption: "Firma · A la juventud" },
  { src: setMonitors, alt: "Grabación de El Diario del Poder: set de grabación", caption: "On set" },
  { src: andres, alt: "Grabación de El Diario del Poder: con Andrés Rodríguez", caption: "Forbes · Madrid" },
  { src: lasso, alt: "Grabación de El Diario del Poder: con Guillermo Lasso", caption: "Lasso · Quito" },
  { src: aznarFirma, alt: "Grabación de El Diario del Poder: aznar firmando", caption: "Backstage" },
  { src: monitor, alt: "Grabación de El Diario del Poder: monitor de grabación", caption: "On set" },
  { src: mikelPalco, alt: "Grabación de El Diario del Poder: con Mikel Echavarren en el Metropolitano", caption: "Mikel · Metropolitano" },
  { src: hostsPalco, alt: "Grabación de El Diario del Poder: alejandro y Víctor en el palco", caption: "Hosts" },
  { src: metropolitano, alt: "Grabación de El Diario del Poder: estadio Cívitas Metropolitano", caption: "Cívitas Metropolitano" },
  { src: urbea, alt: "Grabación de El Diario del Poder: jordi Urbea de Ogilvy", caption: "Jordi Urbea · Ogilvy" },
  { src: osasuna, alt: "Grabación de El Diario del Poder: evento con Osasuna", caption: "DDP × Osasuna" },
  { src: upload1.url, alt: "Grabación de El Diario del Poder: detrás de cámaras en el set de Diario del Poder", caption: "Backstage" },
  { src: upload2.url, alt: "Grabación de El Diario del Poder: grabación de un episodio en Madrid", caption: "Backstage" },
  { src: upload3.url, alt: "Grabación de El Diario del Poder: preparativos antes de la entrevista", caption: "Backstage" },
  { src: upload4.url, alt: "Grabación de El Diario del Poder: momento entre toma y toma del podcast", caption: "Backstage" },
  { src: extra1.url, alt: "Grabación de El Diario del Poder: lectura en casa", caption: "Lecturas · Madrid", pos: "object-center" },
  { src: extra2.url, alt: "Grabación de El Diario del Poder: encuentro con la Reina Letizia", caption: "S.M. La Reina · Encuentro" },
  { src: extra3.url, alt: "Grabación de El Diario del Poder: backstage en Madrid", caption: "Madrid · Vistas" },
  { src: extra4.url, alt: "Grabación de El Diario del Poder: backstage tras la grabación", caption: "Después del rodaje" },
];

export function Backstage() {
  const loop = [...shots, ...shots];
  const rowA = loop;
  const rowB = [...shots].reverse().concat([...shots].reverse());
  return (
 <section id="backstage" className="py-16 md:py-32 border-t border-border overflow-hidden">
      <div className="container-ddp mb-8 md:mb-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="eyebrow block mb-4"><span className="dot-gold mr-2" />Detrás de cámara</span>
            <h2 className="tracking-tight text-2xl md:text-display lg:text-display leading-[0.98] font-medium">
              Fuera de guion.
            </h2>
          </div>
          <p className="text-2xs tracking-label uppercase text-muted-foreground max-w-xs">
            Madrid · lo que pasa entre toma y toma
          </p>
        </div>
      </div>

      <div className="space-y-4 md:space-y-5">
        {[
          { items: rowA, classes: "marquee gap-3 sm:gap-4 md:gap-5", firstCount: shots.length },
          { items: rowB, classes: "marquee marquee-slow marquee-reverse gap-3 sm:gap-4 md:gap-5", firstCount: 0 },
        ].map((row, ri) => (
          <div key={ri} className="relative overflow-hidden mask-fade-x">
            <div className={row.classes}>
              {row.items.map((s, i) => (
                <figure
                  key={ri + "-" + i}
                  className="group relative shrink-0 w-[220px] sm:w-[320px] md:w-[400px] aspect-[4/3] overflow-hidden rounded-sm bg-card hover-cinema"
                >
                  <img
                    src={s.src}
                    alt={i < row.firstCount ? s.alt : ""}
                    aria-hidden={i < row.firstCount ? undefined : true}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover ${s.pos ?? "object-center"} grayscale-[0.2] transition-all duration-700`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 text-2xs md:text-2xs tracking-label uppercase text-muted-foreground">
                    {s.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
