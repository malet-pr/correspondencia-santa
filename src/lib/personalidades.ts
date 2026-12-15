import clasico from "@/assets/santa-clasico.webp";
import sarcastico from "@/assets/santa-sarcastico.webp";
import programador from "@/assets/santa-programador.webp";
import mago from "@/assets/santa-mago.webp";

export const santas = {
  clasico: {
    nombre: "Santa Clásico",
    descripcion: "La magia y la calidez de la Navidad de siempre.",
    retrato: clasico,
    marca: "❄",
  },
  sarcastico: {
    nombre: "Santa Sarcástico",
    descripcion: "Un toque de ironía y mucho espíritu navideño.",
    retrato: sarcastico,
    marca: "¡!",
  },
  programador: {
    nombre: "Santa Programador",
    descripcion: "Donde los deseos se convierten en código.",
    retrato: programador,
    marca: "</>",
  },
  mago: {
    nombre: "Santa Mago",
    descripcion: "Un mundo de hechizos, aventuras y magia navideña.",
    retrato: mago,
    marca: "✧",
  },
};

export type Personalidad = keyof typeof santas;
export const personalidades = Object.keys(santas) as Personalidad[];

export function esPersonalidad(valor: unknown): valor is Personalidad {
  return typeof valor === "string" && Object.hasOwn(santas, valor);
}
