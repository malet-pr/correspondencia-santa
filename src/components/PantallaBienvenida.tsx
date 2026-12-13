import { personalidades, santas, type Personalidad } from "@/lib/personalidades";

export function PantallaBienvenida({ elegir }: { elegir: (id: Personalidad) => void }) {
  return (
    <section className="mx-auto max-w-3xl text-center">
      <h2 className="font-serif text-3xl font-bold text-[#16422d] sm:text-4xl">
        ¿A qué Santa quieres escribirle?
      </h2>
      <p className="mt-2 mb-7">Elige tu Santa favorito y envía tu carta al Polo Norte.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        {personalidades.map((id) => {
          const santa = santas[id];
          return (
            <button key={id} data-tema={id} onClick={() => elegir(id)}
              className="estampilla borde-correo-navideno">
              <span className="ilustracion" aria-hidden="true">
                <span className="matasellos">Polo Norte<br />{santa.marca}</span>
                <span className="retrato">{santa.emoji}</span>
              </span>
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
