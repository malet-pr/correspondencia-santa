import type { CSSProperties } from "react";

interface ConfiguracionCopo {
  izquierda: string;
  tamanoPx: number;
  duracionSeg: number;
  retrasoSeg: number;
  derivaPx: number;
  opacidad: number;
  tipo: "cristal" | "punto";
  soloEscritorio?: boolean;
}

const COPOS_DE_NIEVE: ConfiguracionCopo[] = [
  { izquierda: "5%", tamanoPx: 14, duracionSeg: 13, retrasoSeg: -2, derivaPx: 16, opacidad: 0.78, tipo: "cristal" },
  { izquierda: "14%", tamanoPx: 7, duracionSeg: 16, retrasoSeg: -9, derivaPx: -14, opacidad: 0.7, tipo: "punto" },
  { izquierda: "25%", tamanoPx: 12, duracionSeg: 15, retrasoSeg: -5, derivaPx: 18, opacidad: 0.75, tipo: "cristal" },
  { izquierda: "37%", tamanoPx: 6, duracionSeg: 18, retrasoSeg: -12, derivaPx: -12, opacidad: 0.65, tipo: "punto" },
  { izquierda: "48%", tamanoPx: 14, duracionSeg: 14, retrasoSeg: -1, derivaPx: 14, opacidad: 0.8, tipo: "cristal" },
  { izquierda: "59%", tamanoPx: 7, duracionSeg: 17, retrasoSeg: -8, derivaPx: -16, opacidad: 0.7, tipo: "punto" },
  { izquierda: "70%", tamanoPx: 13, duracionSeg: 15, retrasoSeg: -4, derivaPx: 14, opacidad: 0.75, tipo: "cristal" },
  { izquierda: "81%", tamanoPx: 6, duracionSeg: 19, retrasoSeg: -14, derivaPx: -12, opacidad: 0.65, tipo: "punto" },
  { izquierda: "90%", tamanoPx: 14, duracionSeg: 14, retrasoSeg: -6, derivaPx: 12, opacidad: 0.78, tipo: "cristal" },
  { izquierda: "96%", tamanoPx: 7, duracionSeg: 17, retrasoSeg: -11, derivaPx: -10, opacidad: 0.7, tipo: "punto" },
  { izquierda: "9%", tamanoPx: 11, duracionSeg: 20, retrasoSeg: -15, derivaPx: 20, opacidad: 0.65, tipo: "cristal", soloEscritorio: true },
  { izquierda: "19%", tamanoPx: 8, duracionSeg: 14, retrasoSeg: -3, derivaPx: -16, opacidad: 0.72, tipo: "punto", soloEscritorio: true },
  { izquierda: "30%", tamanoPx: 13, duracionSeg: 21, retrasoSeg: -17, derivaPx: 12, opacidad: 0.68, tipo: "cristal", soloEscritorio: true },
  { izquierda: "42%", tamanoPx: 8, duracionSeg: 15, retrasoSeg: -7, derivaPx: -18, opacidad: 0.72, tipo: "punto", soloEscritorio: true },
  { izquierda: "53%", tamanoPx: 12, duracionSeg: 18, retrasoSeg: -10, derivaPx: 14, opacidad: 0.7, tipo: "cristal", soloEscritorio: true },
  { izquierda: "64%", tamanoPx: 8, duracionSeg: 16, retrasoSeg: -9, derivaPx: -14, opacidad: 0.72, tipo: "punto", soloEscritorio: true },
  { izquierda: "75%", tamanoPx: 11, duracionSeg: 22, retrasoSeg: -18, derivaPx: 16, opacidad: 0.65, tipo: "cristal", soloEscritorio: true },
  { izquierda: "85%", tamanoPx: 8, duracionSeg: 15, retrasoSeg: -1, derivaPx: -14, opacidad: 0.72, tipo: "punto", soloEscritorio: true },
  { izquierda: "33%", tamanoPx: 12, duracionSeg: 17, retrasoSeg: -8, derivaPx: 12, opacidad: 0.68, tipo: "cristal", soloEscritorio: true },
  { izquierda: "67%", tamanoPx: 7, duracionSeg: 19, retrasoSeg: -13, derivaPx: -12, opacidad: 0.7, tipo: "punto", soloEscritorio: true },
];

export function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      {COPOS_DE_NIEVE.map((copo, indice) => {
        const estilo = {
          left: copo.izquierda,
          width: `${copo.tamanoPx}px`,
          height: `${copo.tamanoPx}px`,
          opacity: copo.opacidad,
          animationDuration: `${copo.duracionSeg}s`,
          animationDelay: `${copo.retrasoSeg}s`,
          "--deriva": `${copo.derivaPx}px`,
        } as CSSProperties;

        const clasesVisibilidad = copo.soloEscritorio ? "hidden sm:block" : "";

        if (copo.tipo === "cristal") {
          return (
            <svg
              key={indice}
              viewBox="0 0 24 24"
              fill="none"
              style={estilo}
              className={`copo-nieve copo-cristal ${clasesVisibilidad}`}
            >
              <path
                d="M12 2v20M4.93 6.5l14.14 11M19.07 6.5L4.93 17.5M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          );
        }

        return (
          <span
            key={indice}
            style={estilo}
            className={`copo-nieve copo-punto ${clasesVisibilidad}`}
          />
        );
      })}
    </div>
  );
}
