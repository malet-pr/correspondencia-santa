"use client";

import { useEffect, useState, type FormEvent } from "react";
import { MAX_CARTA_CARACTERES, type CartaReciente } from "@/lib/santa";
import { BuzonNavideno, type PestanaBuzon } from "@/components/BuzonNavideno";
import { FormularioCarta } from "@/components/FormularioCarta";

export function CorrespondenciaApp() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [postalActual, setPostalActual] = useState<CartaReciente | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaReciente[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  useEffect(() => {
    let cancelado = false;

    async function cargarCartas() {
      try {
        const respuesta = await fetch("/api/carta", { cache: "no-store" });
        if (!respuesta.ok) return;
        const datos = (await respuesta.json()) as { cartas?: CartaReciente[] };
        if (!cancelado && Array.isArray(datos.cartas)) {
          setCartasRecientes(datos.cartas);
        }
      } catch {
        // Silencioso en carga inicial; la lista puede poblarse al enviar.
      } finally {
        if (!cancelado) {
          setCargandoRecientes(false);
        }
      }
    }

    cargarCartas();
    return () => {
      cancelado = true;
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio) {
      setError("Por favor escribe tu nombre antes de enviar la carta.");
      return;
    }
    if (!ciudadLimpia) {
      setError("Por favor indica tu ciudad para que el trineo sepa dónde llegar.");
      return;
    }
    if (!cartaLimpia) {
      setError("Escribe tu carta para Santa antes de enviarla.");
      return;
    }
    if (cartaLimpia.length > MAX_CARTA_CARACTERES) {
      setError(
        `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const respuestaHttp = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const datos = (await respuestaHttp.json()) as {
        carta?: CartaReciente;
        error?: string;
      };

      if (!respuestaHttp.ok || !datos.carta) {
        setError(
          datos.error ||
            "Ocurrió un inconveniente al entregar tu carta. Inténtalo de nuevo."
        );
        return;
      }

      const nuevaPostal = datos.carta;
      setPostalActual(nuevaPostal);
      setCartasRecientes((previas) => [
        nuevaPostal,
        ...previas.filter((item) => item.id !== nuevaPostal.id),
      ]);
      setCarta("");
    } catch {
      setError(
        "No pudimos conectar con el taller del Polo Norte. Verifica tu conexión."
      );
    } finally {
      setEnviando(false);
    }
  };

  const handleSeleccionarCarta = (seleccionada: CartaReciente) => {
    setPostalActual(seleccionada);
    setPestanaActiva("postal");
  };

  return (
    <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <FormularioCarta
          nombre={nombre}
          ciudad={ciudad}
          carta={carta}
          enviando={enviando}
          error={error}
          onChangeNombre={setNombre}
          onChangeCiudad={setCiudad}
          onChangeCarta={setCarta}
          onSubmit={handleSubmit}
        />
      </div>

      <div className="lg:col-span-7">
        <BuzonNavideno
          pestanaActiva={pestanaActiva}
          onCambiarPestana={setPestanaActiva}
          enviando={enviando}
          postalActual={postalActual}
          cartasRecientes={cartasRecientes}
          cargandoRecientes={cargandoRecientes}
          onSeleccionarCarta={handleSeleccionarCarta}
        />
      </div>
    </div>
  );
}
