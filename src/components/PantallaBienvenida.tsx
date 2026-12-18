import Image from "next/image";
import { personalidades, santas, type Personalidad } from "@/lib/personalidades";

export function PantallaBienvenida({ elegir }: { elegir: (id: Personalidad) => void }) {
  return (
    <section className="bienvenida text-center">
      <h2 className="font-serif text-2xl font-bold text-[#16422d] sm:text-3xl">
        ¿A qué Santa quieres escribirle?
      </h2>
      <p className="mt-1 mb-4 text-sm">Elige tu Santa favorito y envía tu carta al Polo Norte.</p>
      <div className="tarjetas grid gap-4 sm:grid-cols-2">
        {personalidades.map((id) => {
          const santa = santas[id];
          return (
            <button key={id} data-tema={id} onClick={() => elegir(id)}
              className="estampilla borde-correo-navideno">
              <span className="ilustracion" aria-hidden="true">
                <span className="matasellos">Polo Norte<br />{santa.marca}</span>
              </span>
              <Image className="retrato" src={santa.retrato} alt="" sizes="170px" loading="eager"/>
              <span className="leyenda">
                <strong>{santa.nombre}</strong>
                {santa.descripcion}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
