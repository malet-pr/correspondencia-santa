"use client";

import { useRef, type FormEvent } from "react";
import { MAX_CARTA_CARACTERES } from "@/lib/santa";

interface SugerenciaRapida {
  etiqueta: string;
  texto: string;
}

const SUGERENCIAS_RAPIDAS: SugerenciaRapida[] = [
  {
    etiqueta: "Deseo para mi familia",
    texto:
      "Querido Santa, este año quiero pedir salud, paz y muchos momentos felices junto a mi familia.",
  },
  {
    etiqueta: "Regalo creativo",
    texto:
      "Hola Santa, me haría mucha ilusión recibir un libro de aventuras o materiales para dibujar y crear nuevas historias.",
  },
  {
    etiqueta: "Agradecimiento",
    texto:
      "Querido Santa, gracias por todo lo bueno que compartimos este año. Prometo seguir cuidando y ayudando a quienes me rodean.",
  },
  {
    etiqueta: "Nochebuena mágica",
    texto:
      "Santa, espero que el trineo ilumine el cielo de mi ciudad esta Nochebuena y deje mucha alegría en cada hogar.",
  },
];

interface FormularioCartaProps {
  nombre: string;
  ciudad: string;
  carta: string;
  enviando: boolean;
  error: string | null;
  onChangeNombre: (valor: string) => void;
  onChangeCiudad: (valor: string) => void;
  onChangeCarta: (valor: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function FormularioCarta({
  nombre,
  ciudad,
  carta,
  enviando,
  error,
  onChangeNombre,
  onChangeCiudad,
  onChangeCarta,
  onSubmit,
}: FormularioCartaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const aplicarSugerencia = (textoSugerencia: string) => {
    const recortado = textoSugerencia.slice(0, MAX_CARTA_CARACTERES);
    onChangeCarta(recortado);
    textareaRef.current?.focus();
  };

  const caracteresRestantes = MAX_CARTA_CARACTERES - carta.length;

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="rounded-3xl border border-[#decbb2] bg-[#fffdf7] p-5 shadow-[0_18px_45px_-22px_rgba(72,38,24,0.28)] sm:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-3 border-b border-[#efe2d0] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--oscuro)/10 px-3 py-1 text-xs font-semibold tracking-wide text-(--oscuro) uppercase">
            <span aria-hidden="true">✉️</span> Escritorio Postal
          </span>
          <h2
            id="titulo-formulario"
            className="mt-2 titulo-tema text-2xl font-semibold text-[#241914]"
          >
            Escribe tu carta
          </h2>
          <p className="mt-1 text-sm text-[#57453a]">
            Cuéntale a Santa tus deseos desde cualquier rincón del mundo.
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="campo-nombre"
              className="mb-1.5 block text-sm font-semibold text-[#2e2019]"
            >
              Tu nombre
            </label>
            <input
              id="campo-nombre"
              name="nombre"
              type="text"
              autoComplete="name"
              placeholder="Ej. Sofía Martínez"
              value={nombre}
              onChange={(e) => onChangeNombre(e.target.value)}
              disabled={enviando}
              required
              className="w-full rounded-xl border border-[#d4bfa4] bg-white px-3.5 py-2.5 text-base text-[#241914] placeholder:text-[#8f7c6f] transition focus:border-(--tinta) focus:ring-2 focus:ring-(--tinta)/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-65"
            />
          </div>

          <div>
            <label
              htmlFor="campo-ciudad"
              className="mb-1.5 block text-sm font-semibold text-[#2e2019]"
            >
              Tu ciudad
            </label>
            <input
              id="campo-ciudad"
              name="ciudad"
              type="text"
              autoComplete="address-level2"
              placeholder="Ej. Guadalajara"
              value={ciudad}
              onChange={(e) => onChangeCiudad(e.target.value)}
              disabled={enviando}
              required
              className="w-full rounded-xl border border-[#d4bfa4] bg-white px-3.5 py-2.5 text-base text-[#241914] placeholder:text-[#8f7c6f] transition focus:border-(--tinta) focus:ring-2 focus:ring-(--tinta)/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-65"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-wide text-[#5a463a] uppercase">
              Sugerencias rápidas
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
              <button
                key={sugerencia.etiqueta}
                type="button"
                disabled={enviando}
                onClick={() => aplicarSugerencia(sugerencia.texto)}
                className="cursor-pointer rounded-full border border-[#d8c1a3] bg-[#faf2e4] px-3 py-1.5 text-xs font-medium text-[#4a3427] transition hover:border-(--tinta) hover:bg-(--tinta)/10 hover:text-(--oscuro) focus-visible:ring-2 focus-visible:ring-(--tinta) focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              >
                + {sugerencia.etiqueta}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-2">
            <label
              htmlFor="campo-carta"
              className="block text-sm font-semibold text-[#2e2019]"
            >
              Tu carta para Santa
            </label>
            <span
              aria-live="polite"
              className={`text-xs font-medium ${
                caracteresRestantes <= 40
                  ? "text-(--tinta)"
                  : "text-[#634f43]"
              }`}
            >
              {carta.length} / {MAX_CARTA_CARACTERES}
            </span>
          </div>
          <textarea
            ref={textareaRef}
            id="campo-carta"
            name="carta"
            rows={5}
            maxLength={MAX_CARTA_CARACTERES}
            placeholder="Querido Santa, este año..."
            value={carta}
            onChange={(e) =>
              onChangeCarta(e.target.value.slice(0, MAX_CARTA_CARACTERES))
            }
            disabled={enviando}
            required
            className="w-full resize-y rounded-xl border border-[#d4bfa4] bg-white px-3.5 py-3 text-base leading-relaxed text-[#241914] placeholder:text-[#8f7c6f] transition focus:border-(--tinta) focus:ring-2 focus:ring-(--tinta)/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-65"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-(--tinta)/30 bg-(--tinta)/10 px-4 py-3 text-sm font-medium text-[#75141a]"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-(--tinta) px-5 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-(--oscuro) focus-visible:ring-2 focus-visible:ring-(--tinta) focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-wait disabled:opacity-75"
        >
          <span aria-hidden="true">{enviando ? "🛷" : "🎄"}</span>
          <span>
            {enviando
              ? "Enviando al Polo Norte..."
              : "Enviar carta al Polo Norte"}
          </span>
        </button>
      </form>
    </section>
  );
}
