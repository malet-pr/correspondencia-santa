import { NextResponse } from "next/server";
import {
  generarRespuesta,
  guardarCarta,
  obtenerCartasRecientes,
  validarSolicitudCarta,
} from "@/lib/santa";

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json({ cartas }, { status: 200 });
}

export async function POST(request: Request) {
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json(
      { error: "No pudimos leer el formato JSON de tu carta." },
      { status: 400 }
    );
  }

  const validacion = validarSolicitudCarta(cuerpo);
  if (!validacion.ok) {
    return NextResponse.json({ error: validacion.error }, { status: 400 });
  }

  // Await permite reemplazar generarRespuesta por una llamada asíncrona a IA sin cambiar la ruta.
  const respuesta = await Promise.resolve(generarRespuesta(validacion.datos));
  const cartaGuardada = guardarCarta(validacion.datos, respuesta);

  return NextResponse.json(
    {
      carta: cartaGuardada,
      respuesta,
    },
    { status: 201 }
  );
}
