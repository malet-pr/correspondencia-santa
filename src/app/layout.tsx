import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Cinzel_Decorative, Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  variable: "--font-serif-postal",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--fraunces",
  subsets: ["latin"],
  weight: "700",
});

const mono = JetBrains_Mono({
  variable: "--mono",
  subsets: ["latin"],
  weight: "700",
});

const cinzel = Cinzel_Decorative({
  variable: "--cinzel",
  subsets: ["latin"],
  weight: "700",
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Polo Norte Express",
  description:
    "Escribe tu carta navideña a Santa Claus y recibe una postal mágica directa desde el taller del Polo Norte.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${plusJakarta.variable} ${lora.variable} ${fraunces.variable} ${mono.variable} ${cinzel.variable} min-h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#dfd0b8] text-[#241914] selection:bg-[#9b1c24]/20 selection:text-[#6e1118]">
        {children}
      </body>
    </html>
  );
}
