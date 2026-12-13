export const santas = {
  clasico: {
    nombre: "Santa Clásico",
    descripcion: "La magia y la calidez de la Navidad de siempre.",
    emoji: "🎅",
    marca: "❄",
  },
  sarcastico: {
    nombre: "Santa Sarcástico",
    descripcion: "Un toque de ironía y mucho espíritu navideño.",
    emoji: "😏",
    marca: "¡!",
  },
  programador: {
    nombre: "Santa Programador",
    descripcion: "Donde los deseos se convierten en código.",
    emoji: "💻",
    marca: "</>",
  },
  mago: {
    nombre: "Santa Mago",
    descripcion: "Un mundo de hechizos, aventuras y magia navideña.",
    emoji: "🧙",
    marca: "✧",
  },
};

export type Personalidad = keyof typeof santas;
export const personalidades = Object.keys(santas) as Personalidad[];

export function esPersonalidad(valor: unknown): valor is Personalidad {
  return typeof valor === "string" && Object.hasOwn(santas, valor);
}
