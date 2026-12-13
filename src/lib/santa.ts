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
  creadaEn: string;
}

export type ResultadoValidacion =
  | { ok: true; datos: SolicitudCarta }
  | { ok: false; error: string };

interface PlantillaContexto {
  nombre: string;
  ciudad: string;
  detalleCarta: string;
}

const SELLOS_POSTALES = [
  "Taller del Polo Norte · Vía Aérea",
  "Estafeta Real de los Elfos",
  "Ruta Nocturna de Rodolfo",
  "Correo Expreso del Trineo",
] as const;

const PLANTILLAS_SANTA: Array<(ctx: PlantillaContexto) => string> = [
  ({ nombre, ciudad, detalleCarta }) =>
    `Querido/a ${nombre}:\n\n¡Jo, jo, jo! Muchas gracias por escribirme esta carta desde ${ciudad}. Esta mañana, mientras el taller olía a canela y madera recién cepillada, los elfos me la entregaron junto a la chimenea y la leí con una enorme sonrisa.\n\n${detalleCarta} Ya anoté tu nombre en el pergamino dorado y le pedí a Rodolfo que ilumine bien el camino rumbo a ${ciudad} cuando preparemos el trineo en Nochebuena.\n\nSigue cuidando esa magia navideña en tu hogar.\n\nCon todo mi cariño,\nSanta Claus`,

  ({ nombre, ciudad, detalleCarta }) =>
    `Hola ${nombre}, un abrazo nevado hasta ${ciudad}:\n\nTe agradezco de corazón por tomarte el tiempo de enviarme tus palabras. Apenas llegó tu sobre al Polo Norte, el elfo encargado del correo tocó la campanilla de bronce porque las cartas enviadas desde ${ciudad} siempre traen un brillo especial.\n\n${detalleCarta} En este momento estamos puliendo los cascabeles del trineo y preparando las riendas de Rodolfo para que la noche del 24 sea inolvidable.\n\nQue la alegría y la calidez te acompañen cada día.\n\nTu amigo del Polo Norte,\nSanta Claus`,

  ({ nombre, ciudad, detalleCarta }) =>
    `Mi estimado/a ${nombre} en ${ciudad}:\n\n¡Qué alegría recibir tu carta! Muchísimas gracias por compartir tus pensamientos conmigo. Los elfos del ala norte hicieron una pausa entre lazos rojos y papel dorado para escucharme leer tu mensaje.\n\n${detalleCarta} Ten por seguro que el trineo ya tiene marcada la ruta hacia ${ciudad} en nuestro mapa de estrellas, y Rodolfo está practicando sus vuelos nocturnos entre las auroras boreales.\n\nNunca dejes de creer en la bondad de estas fechas.\n\nCon afecto festivo,\nSanta Claus`,

  ({ nombre, ciudad, detalleCarta }) =>
    `Querido/a ${nombre}:\n\nGracias por esta hermosa carta que viajó desde ${ciudad} hasta nuestro rincón nevado del mundo. Cuando la saqué del buzón principal, hasta los renos se acercaron curiosos, y Rodolfo guiñó su nariz roja como señal de que tu mensaje es muy especial.\n\n${detalleCarta} Mis elfos ya están organizando todo con esmero en el taller para que el trineo despegue puntual y lleno de ilusión hacia ${ciudad}.\n\nTe envío un abrazo lleno de luz navideña.\n\nAtentamente,\nSanta Claus`,

  ({ nombre, ciudad, detalleCarta }) =>
    `Saludos muy especiales para ti, ${nombre}, en ${ciudad}:\n\n¡Jo, jo, jo! Muchas gracias por enviarme tu carta al Polo Norte. Me dio muchísimo gusto leerla junto a una taza de chocolate caliente mientras los elfos afinaban los últimos detalles de los juguetes.\n\n${detalleCarta} Prometo llevar tus buenos deseos muy cerca del corazón cuando el trineo sobrevuele los tejados de ${ciudad} guiado por la luz de Rodolfo.\n\nDisfruta mucho esta temporada con quienes más quieres.\n\nCon cariño,\nSanta Claus`,
];

const variantes: Record<Exclude<Personalidad, "clasico">, (ctx: PlantillaContexto) => string> = {
  sarcastico: ({ nombre, ciudad, detalleCarta }) =>
    `¡Hola, ${nombre}!\n\nTu carta de ${ciudad} llegó justo a tiempo. Los elfos estrenaron un buzón que ordena las cartas por tamaño. Una idea brillante, hasta que llegó una en forma de acordeón.\n\n${detalleCarta}\n\nTe mando un abrazo enorme. Ya intenté envolverlo, pero se me acabó la cinta.\n\nSanta Sarcástico`,
  programador: ({ nombre, ciudad, detalleCarta }) =>
    `¡Hola, ${nombre}!\n\nAcabo de recibir tu carta desde ${ciudad}. Al abrirla, mi programa de luces encendió todo el taller al ritmo de un villancico.\n\n${detalleCarta}\n\nYa marqué ${ciudad} en el mapa del trineo. Solo me falta corregir un error que nos lleva a la cocina cada vez que alguien dice «galletas». Rodolfo insiste en que lo deje así.\n\n¡Feliz Navidad!\nSanta Programador`,
  mago: ({ nombre, ciudad, detalleCarta }) =>
    `¡Saludos, ${nombre}!\n\nUna lechuza de nieve trajo tu carta desde ${ciudad} hasta la torre de mi escuela de magia. Al tocar el sobre con mi varita, las palabras flotaron sobre los libros de hechizos.\n\n${detalleCarta}\n\nEsta noche enviaré una pequeña constelación hacia ${ciudad}. Si ves una estrella que te guiña el ojo, ya sabes de dónde viene.\n\nCon un abrazo encantado,\nSanta Mago`,
};

function extraerDetalleContextual(carta: string): string {
  const texto = carta.toLowerCase();

  if (/(familia|mamá|mama|papá|papa|herman|abuel|hijos|amigos)/.test(texto)) {
    return "Me conmovió mucho leer el cariño que sientes por tus seres queridos; ese es el verdadero espíritu de la Navidad.";
  }
  if (/(paz|salud|amor|esperanza|alegria|alegría|felicidad)/.test(texto)) {
    return "Tus deseos de bienestar y armonía iluminan el Polo Norte más que cualquier guirnalda del taller.";
  }
  if (/(nieve|invierno|frío|frio|estrella|árbol|arbol|luces)/.test(texto)) {
    return "Me encantó imaginar el ambiente invernal y festivo con el que describes estas fechas tan mágicas.";
  }
  if (/(libro|música|musica|guitarra|bici|bicicleta|juego|juguete|pintar|dibuj)/.test(texto)) {
    return "Tus ideas despertaron de inmediato la creatividad en la mesa de carpintería y pintura de mis ayudantes.";
  }

  return "Cada palabra de tu carta llegó llena de entusiasmo e ilusión, y la guardamos con mucho cuidado en nuestro archivo postal.";
}

/**
 * Genera una respuesta cálida y festiva de Santa usando plantillas locales.
 * Punto único de extensión para sustituir fácilmente por una llamada a IA en el futuro.
 */
export function generarRespuesta({
  nombre,
  ciudad,
  carta,
  personalidad,
}: SolicitudCarta): string {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const cartaLimpia = carta.trim();

  const indice = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const plantilla = personalidad === "clasico" ? PLANTILLAS_SANTA[indice] : variantes[personalidad];

  return plantilla({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    detalleCarta: extraerDetalleContextual(cartaLimpia),
  });
}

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
    creadaEn: new Date().toISOString(),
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
