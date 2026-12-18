"use client";

import type { CartaReciente } from "@/lib/santa";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonNavidenoProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  enviando: boolean;
  postalActual: CartaReciente | null;
  cartasRecientes: CartaReciente[];
  cargandoRecientes: boolean;
  onSeleccionarCarta: (carta: CartaReciente) => void;
}

function formatearFecha(fechaISO: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(fechaISO));
  } catch {
    return "";
  }
}

export function BuzonNavideno({
  pestanaActiva,
  onCambiarPestana,
  enviando,
  postalActual,
  cartasRecientes,
  cargandoRecientes,
  onSeleccionarCarta,
}: BuzonNavidenoProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className="borde-correo-navideno rounded-3xl p-1.5 shadow-[0_20px_50px_-22px_rgba(22,66,45,0.35)]"
    >
      <div className="flex h-full flex-col rounded-[20px] bg-[#fffdf7] p-5 sm:p-7">
        <div className="mb-5 flex flex-col gap-4 border-b border-[#efe2d0] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-(--tinta)/10 px-3 py-1 text-xs font-semibold tracking-wide text-(--tinta) uppercase">
              <span aria-hidden="true">📮</span> Buzón Navideño
            </span>
            <h2
              id="titulo-buzon"
              className="mt-2 titulo-tema text-2xl font-semibold text-[#241914]"
            >
              Correo del Polo Norte
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Vistas del buzón"
            className="grid grid-cols-2 rounded-xl border border-[#e3d2bc] bg-[#f7efe2] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={pestanaActiva === "postal"}
              onClick={() => onCambiarPestana("postal")}
              className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-(--oscuro) focus-visible:outline-none ${
                pestanaActiva === "postal"
                  ? "bg-(--oscuro) text-white shadow-sm"
                  : "text-[#4a372c] hover:text-[#241914]"
              }`}
            >
              Postal de Santa
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pestanaActiva === "recientes"}
              onClick={() => onCambiarPestana("recientes")}
              className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-(--oscuro) focus-visible:outline-none ${
                pestanaActiva === "recientes"
                  ? "bg-(--oscuro) text-white shadow-sm"
                  : "text-[#4a372c] hover:text-[#241914]"
              }`}
            >
              Cartas recientes ({cartasRecientes.length})
            </button>
          </div>
        </div>

        {pestanaActiva === "postal" ? (
          <div className="flex flex-1 flex-col justify-center">
            {enviando ? (
              <div
                aria-live="polite"
                className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#d7be9e] bg-[#fbf5ea] px-6 py-10 text-center"
              >
                <div className="mb-4 flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-(--tinta)/12 text-3xl">
                  🧝
                </div>
                <p className="titulo-tema text-xl font-semibold text-[#241914]">
                  Los elfos están entregando tu carta...
                </p>
                <p className="mt-2 max-w-sm text-sm text-[#5c483d]">
                  Rodolfo prepara el camino nevado mientras Santa lee tu mensaje
                  junto a la chimenea.
                </p>
              </div>
            ) : postalActual ? (
              <article className="papel-postal rounded-2xl border-2 border-[#d8be9b] p-5 shadow-inner sm:p-6">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-[#d8be9b] pb-4">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-(--tinta) uppercase">
                      Postal Oficial del Polo Norte
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#4d3b30]">
                      Para:{" "}
                      <span className="font-semibold text-[#241914]">
                        {postalActual.nombre}
                      </span>{" "}
                      · {postalActual.ciudad}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border-2 border-(--tinta)/45 bg-[#faf1e3] px-3 py-2 text-right">
                    <span className="text-xl" aria-hidden="true">
                      🦌
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-(--tinta) uppercase">
                        Matasellos
                      </p>
                      <p className="text-xs font-semibold text-[#241914]">
                        {postalActual.selloPostal}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="whitespace-pre-line font-serif text-[15.5px] leading-7 text-[#281c16]">
                  {postalActual.respuesta}
                </div>

                <div className="mt-6 rounded-xl border border-[#e6d5be] bg-[#faf3e7] px-4 py-3">
                  <p className="text-xs font-semibold tracking-wide text-[#6b5446] uppercase">
                    Tu carta enviada ({formatearFecha(postalActual.createdAt)})
                  </p>
                  <p className="mt-1 text-sm text-[#433329]">
                    “{postalActual.carta}”
                  </p>
                </div>
              </article>
            ) : (
              <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#d7be9e] bg-[#fbf5ea] px-6 py-10 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-(--oscuro)/10 text-3xl">
                  🎄
                </div>
                <h3 className="titulo-tema text-xl font-semibold text-[#241914]">
                  Tu postal aparecerá aquí
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5c483d]">
                  Completa el formulario con tu nombre, tu ciudad y tu carta
                  para Santa. En unos instantes recibirás una postal personalizada
                  desde el Polo Norte.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1">
            {cargandoRecientes ? (
              <div className="flex min-h-[260px] items-center justify-center text-sm font-medium text-[#5c483d]">
                Revisando el saco de correspondencia...
              </div>
            ) : cartasRecientes.length === 0 ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#d7be9e] bg-[#fbf5ea] px-6 py-10 text-center">
                <span className="mb-3 text-3xl" aria-hidden="true">
                  ❄️
                </span>
                <p className="font-serif text-lg font-semibold text-[#241914]">
                  Aún no hay cartas en el buzón
                </p>
                <p className="mt-1.5 max-w-sm text-sm text-[#5c483d]">
                  Sé la primera persona en enviar una carta al Polo Norte hoy.
                </p>
              </div>
            ) : (
              <ul className="max-h-[460px] space-y-3 overflow-y-auto pr-1">
                {cartasRecientes.map((item) => {
                  const esActiva = postalActual?.id === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSeleccionarCarta(item)}
                        className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition focus-visible:ring-2 focus-visible:ring-(--oscuro) focus-visible:outline-none ${
                          esActiva
                            ? "border-(--tinta) bg-(--tinta)/6"
                            : "border-[#e6d5be] bg-[#fffaf1] hover:border-[#c8a97e] hover:bg-[#faf1e2]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-bold text-[#241914]">
                            {item.nombre}{" "}
                            <span className="font-normal text-[#634f43]">
                              · {item.ciudad}
                            </span>
                          </p>
                          <span className="text-xs font-medium text-[#6b5446]">
                            {formatearFecha(item.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-sm text-[#4a372c]">
                          {item.carta}
                        </p>
                        <p className="mt-2 text-xs font-semibold text-(--oscuro)">
                          Ver postal de respuesta →
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
