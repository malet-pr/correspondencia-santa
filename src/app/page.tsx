"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PantallaBienvenida } from "@/components/PantallaBienvenida";
import { santas, type Personalidad } from "@/lib/personalidades";
import { CorrespondenciaApp } from "@/components/CorrespondenciaApp";
import { NieveFondo } from "@/components/NieveFondo";

export default function HomePage() {
  const [id, seleccionar] = useState<Personalidad | null>(null);
  const [borrador, actualizar] = useState({ nombre: "", ciudad: "", carta: "" });
  const principal = useRef<HTMLElement>(null);

  function cambiarSanta(nuevo: Personalidad | null) {
    seleccionar(nuevo);
    principal.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  return (
    <div data-tema={id ?? "clasico"} className="estafeta relative flex flex-1 flex-col">
      <NieveFondo />
      <header className="border-b border-[#e4d3bc] bg-(--oscuro) text-[#fffdf7] shadow-sm">
        <div className="relative z-20 mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#fffdf7]/12 px-3 py-1 text-xs font-semibold tracking-wider text-[#fffdf7] uppercase">
              <span aria-hidden="true">❄</span> Estafeta Oficial del Polo Norte
            </p>
            <h1 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              La Correspondencia de Santa
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#e6efe9] sm:text-base">
              Envía tu carta navideña directo al taller de los elfos y recibe una
              postal festiva personalizada para ti y tu ciudad.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 xl:shrink-0">
            {id && (
              <button onClick={() => cambiarSanta(null)}
                className="flex cursor-pointer items-center gap-2 rounded-2xl border border-white/50 px-3 py-2 text-sm hover:bg-white/10">
                <Image src={santas[id].retrato} alt="" width={52} height={52} />
                <span>
                  <span className="block font-bold">{santas[id].nombre}</span>
                  ← Cambiar Santa
                </span>
              </button>
            )}
            <div className="flex items-center gap-3 self-start rounded-2xl border border-[#fffdf7]/20 bg-black/20 px-4 py-3 text-sm lg:self-center">
              <span className="text-2xl" aria-hidden="true">
                🛷
              </span>
              <div>
                <p className="font-semibold text-[#fffdf7]">Servicio Express</p>
                <p className="text-xs text-[#d6e6dc]">
                  Trineo &amp; Rodolfo listos para despegar
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main ref={principal} tabIndex={-1} className="outline-none relative z-20 mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {id ? (
          <CorrespondenciaApp key={id} personalidad={id} borrador={borrador} actualizar={actualizar} />
        ) : (
          <PantallaBienvenida elegir={cambiarSanta} />
        )}
      </main>

      <footer className="border-t border-[#cbb89b] bg-[#d5c3a7] py-5 text-center text-xs font-medium text-[#3b2c23]">
        <span className="relative z-20">
          La Correspondencia de Santa · Servicio Postal Navideño del Polo Norte
        </span>
      </footer>
    </div>
  );
}
