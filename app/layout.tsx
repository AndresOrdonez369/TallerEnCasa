import type { Metadata } from "next";
import { Archivo, Azeret_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--fuente-archivo",
  display: "swap",
});

const azeret = Azeret_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--fuente-azeret",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Taller en Casa — Cerámica hecha en Pasto desde hace 40 años",
  description:
    "Fabricamos las figuras que otros revenden. Kits para pintar cerámica en casa, figuras en bizcocho, insumos y piezas grandes por encargo. Pasto, Nariño.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO">
      <body className={`${archivo.variable} ${azeret.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
