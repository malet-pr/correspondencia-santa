import { esPersonalidad, type Personalidad } from "./personalidades";

export const MAX_CARTA_CARACTERES = 500;
export const MAX_CARTAS_RECIENTES = 50;

export interface SolicitudCarta {
  personalidad: Personalidad;
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaReciente {
  id: string;
  personalidad: Personalidad;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  selloPostal: string;
  createdAt: string;
}

export type ResultadoValidacion =
  | { ok: true; datos: SolicitudCarta }
  | { ok: false; error: string };

const SELLOS_POSTALES = [
  "Taller del Polo Norte · Vía Aérea",
  "Estafeta Real de los Elfos",
  "Ruta Nocturna de Rodolfo",
  "Correo Expreso del Trineo",
] as const;

export function validarSolicitudCarta(payload: unknown): ResultadoValidacion {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "El cuerpo de la solicitud no es válido." };
  }

  const record = payload as Record<string, unknown>;
  const { personalidad = "clasico" } = record;
  if (!esPersonalidad(personalidad)) {
    return { ok: false, error: "Elige un Santa válido." };
  }
  const nombre = typeof record.nombre === "string" ? record.nombre.trim() : "";
  const ciudad = typeof record.ciudad === "string" ? record.ciudad.trim() : "";
  const carta = typeof record.carta === "string" ? record.carta.trim() : "";

  if (!nombre) {
    return { ok: false, error: "Por favor escribe tu nombre." };
  }
  if (!ciudad) {
    return { ok: false, error: "Por favor indica tu ciudad." };
  }
  if (!carta) {
    return { ok: false, error: "Tu carta para Santa no puede estar vacía." };
  }
  if (carta.length > MAX_CARTA_CARACTERES) {
    return {
      ok: false,
      error: `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres.`,
    };
  }

  return {
    ok: true,
    datos: { personalidad, nombre, ciudad, carta },
  };
}

declare global {
  var __buzonesSanta: Map<Personalidad, CartaReciente[]> | undefined;
}

function obtenerAlmacen(personalidad: Personalidad): CartaReciente[] {
  const buzones = globalThis.__buzonesSanta ??= new Map<Personalidad, CartaReciente[]>();
  const cartas = buzones.get(personalidad) ?? [];
  buzones.set(personalidad, cartas);
  return cartas;
}

export function guardarCarta(
  datos: SolicitudCarta,
  respuesta: string
): CartaReciente {
  const almacen = obtenerAlmacen(datos.personalidad);
  const selloPostal =
    SELLOS_POSTALES[almacen.length % SELLOS_POSTALES.length];

  const nuevaCarta: CartaReciente = {
    id: crypto.randomUUID(),
    personalidad: datos.personalidad,
    nombre: datos.nombre,
    ciudad: datos.ciudad,
    carta: datos.carta,
    respuesta,
    selloPostal,
    createdAt: new Date().toISOString(),
  };

  almacen.unshift(nuevaCarta);
  if (almacen.length > MAX_CARTAS_RECIENTES) {
    almacen.length = MAX_CARTAS_RECIENTES;
  }

  return nuevaCarta;
}

export function obtenerCartasRecientes(personalidad: Personalidad): CartaReciente[] {
  return [...obtenerAlmacen(personalidad)];
}
