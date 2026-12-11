import { CorrespondenciaApp } from "@/components/CorrespondenciaApp";
import { NieveFondo } from "@/components/NieveFondo";

export default function HomePage() {
  return (
    <div className="relative flex flex-1 flex-col">
      <NieveFondo />
      <header className="border-b border-[#e4d3bc] bg-[#16422d] text-[#fffdf7] shadow-sm">
        <div className="relative z-20 mx-auto flex max-w-6xl flex-col gap-3 px-4 py-7 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#fffdf7]/12 px-3 py-1 text-xs font-semibold tracking-wider text-[#fde8b8] uppercase">
              <span aria-hidden="true">✨</span> Estafeta Oficial del Polo Norte
            </p>
            <h1 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              La Correspondencia de Santa
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#e6efe9] sm:text-base">
              Envía tu carta navideña directo al taller de los elfos y recibe una
              postal festiva personalizada para ti y tu ciudad.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl border border-[#fffdf7]/20 bg-[#103222] px-4 py-3 text-sm lg:self-center">
            <span className="text-2xl" aria-hidden="true">
              🛷
            </span>
            <div>
              <p className="font-semibold text-[#fde8b8]">Servicio Express</p>
              <p className="text-xs text-[#d6e6dc]">
                Trineo &amp; Rodolfo listos para despegar
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-20 mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <CorrespondenciaApp />
      </main>

      <footer className="border-t border-[#cbb89b] bg-[#d5c3a7] py-5 text-center text-xs font-medium text-[#3b2c23]">
        <span className="relative z-20">
          La Correspondencia de Santa · Servicio Postal Navideño del Polo Norte
        </span>
      </footer>
    </div>
  );
}
