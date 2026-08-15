"use client";

import { useState } from "react";
import { FiguraBuho, FiguraGato, PatronesFigura, PiezaFracturada } from "./figuras";
import { FiguraKit } from "./figuras-kit";

type Clave = "casa" | "navidad" | "encargo" | "repara";

const VARIANTES: Record<
  Clave,
  {
    palabra: string;
    rotulo: string;
    frase: string;
    cota: string;
    escala: string;
    accion: string;
    href: string;
  }
> = {
  casa: {
    palabra: "en casa",
    rotulo: "5 kits · 3 niveles",
    frase:
      "Figuras, pinturas, pinceles y los tutoriales de quien las fabrica. Escoges tema y nivel; nosotros mandamos la caja.",
    cota: "14 cm",
    escala: "1:1",
    accion: "Ver los 5 kits",
    href: "/kits",
  },
  navidad: {
    palabra: "de Navidad",
    rotulo: "Pesebres pintados · 3 tamaños",
    frase:
      "Pesebres de cerámica pintados a mano, en tres tamaños, con envío a todo el país. El que se arma cada diciembre y crece cada año.",
    cota: "25 cm",
    escala: "1:2",
    accion: "Ver los pesebres",
    href: "/pesebres",
  },
  encargo: {
    palabra: "por encargo",
    rotulo: "Piezas grandes · a pedido",
    frase:
      "Piezas grandes pintadas a mano, hechas para tu espacio. Escoges del catálogo o nos mandas tu idea.",
    cota: "50 cm",
    escala: "1:3",
    accion: "Ver el catálogo",
    href: "/piezas",
  },
  repara: {
    palabra: "que repara",
    rotulo: "Restauración de piezas",
    frase:
      "Reconstruimos lo que falta, empatamos la superficie y devolvemos el color. Lo que se rompió no siempre se perdió.",
    cota: "Var.",
    escala: "1:1",
    accion: "Mandar fotos de mi pieza",
    href: "/restauracion",
  },
};

const ORDEN: Clave[] = ["casa", "navidad", "encargo", "repara"];

export function HeroMolde() {
  const [activa, setActiva] = useState<Clave>("casa");
  const [previa, setPrevia] = useState<Clave | null>(null);
  const mostrada = previa ?? activa;
  const v = VARIANTES[mostrada];

  return (
    <section className="banda relative border-b borde-linea">
      <div className="reticula absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center px-6 pt-8 pb-16 md:px-12">
        <div className="w-full max-w-[400px] md:max-w-[440px]">
          <svg
            viewBox="0 0 560 560"
            className="h-auto w-full"
            role="img"
            aria-label={`Molde de dos partes con la pieza ${v.rotulo} en su interior`}
          >
            <PatronesFigura />
            <clipPath id="molde-clip">
              <path d="M160 40 L180 20 L380 20 L400 40 L400 480 L380 500 L180 500 L160 480 Z" />
            </clipPath>

            <path
              d="M160 40 L180 20 L380 20 L400 40 L400 480 L380 500 L180 500 L160 480 Z"
              fill="var(--color-prusia-honda)"
            />

            {/* La silueta nunca cambia; cambia lo que la llena */}
            <g clipPath="url(#molde-clip)">
              {ORDEN.map((clave) => (
                <g
                  key={clave}
                  style={{
                    opacity: clave === mostrada ? 1 : 0,
                    transition: "opacity 400ms var(--ease-plano)",
                  }}
                >
                  {clave === "casa" && (
                    <g transform="translate(80,0)">
                      <FiguraBuho pintada />
                    </g>
                  )}
                  {clave === "navidad" && (
                    <g transform="translate(96,30) scale(1.8)">
                      <FiguraKit clave="santo" />
                    </g>
                  )}
                  {clave === "encargo" && (
                    <g transform="translate(80,0)">
                      <FiguraGato />
                    </g>
                  )}
                  {clave === "repara" && (
                    <g transform="translate(62,22) scale(1.3)">
                      <PiezaFracturada estado="restaurada" />
                    </g>
                  )}
                </g>
              ))}
            </g>

            <path
              d="M160 40 L180 20 L380 20 L400 40 L400 480 L380 500 L180 500 L160 480 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />

            <line
              x1="280"
              y1="20"
              x2="280"
              y2="500"
              stroke="var(--color-bermellon)"
              strokeWidth="1.5"
              className="trazo-anim"
              style={{ ["--largo" as string]: "480" }}
            />

            <circle cx="280" cy="52" r="10" fill="var(--color-prusia)" stroke="var(--color-bermellon)" strokeWidth="1.5" />
            <circle cx="280" cy="468" r="10" fill="var(--color-prusia)" stroke="var(--color-bermellon)" strokeWidth="1.5" />

            {/* Cota de altura — La Regla de la Escala */}
            <g stroke="var(--linea)" strokeWidth="1" fill="none">
              <line x1="120" y1="210" x2="146" y2="210" />
              <line x1="120" y1="464" x2="146" y2="464" />
              <line x1="133" y1="210" x2="133" y2="464" />
              <path d="M129 216 L133 208 L137 216" />
              <path d="M129 458 L133 466 L137 458" />
            </g>
            <text
              x="118"
              y="337"
              transform="rotate(-90 118 337)"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="var(--font-rotulo)"
              fontSize="13"
              letterSpacing="2"
            >
              {v.cota}
            </text>

            <g className="hidden md:block">
              <g stroke="var(--linea)" strokeWidth="1">
                <line x1="291" y1="52" x2="424" y2="52" />
                <line x1="404" y1="150" x2="424" y2="150" />
                <line x1="280" y1="150" x2="404" y2="150" strokeDasharray="3 3" />
              </g>
              <text x="430" y="49" fill="currentColor" fontFamily="var(--font-rotulo)" fontSize="11" letterSpacing="1.6">
                LLAVE DE
              </text>
              <text x="430" y="63" fill="currentColor" fontFamily="var(--font-rotulo)" fontSize="11" letterSpacing="1.6">
                REGISTRO
              </text>
              <text x="430" y="147" fill="var(--color-bermellon)" fontFamily="var(--font-rotulo)" fontSize="11" letterSpacing="1.6">
                LÍNEA DE
              </text>
              <text x="430" y="161" fill="var(--color-bermellon)" fontFamily="var(--font-rotulo)" fontSize="11" letterSpacing="1.6">
                JUNTA
              </text>
            </g>

            <g className="hidden md:block">
              <line x1="24" y1="512" x2="536" y2="512" stroke="var(--linea)" strokeWidth="1" />
              <text x="24" y="534" fill="currentColor" fontFamily="var(--font-rotulo)" fontSize="11" letterSpacing="1.6" opacity="0.85">
                {v.rotulo.toUpperCase()}
              </text>
              <text x="536" y="534" textAnchor="end" fill="currentColor" fontFamily="var(--font-rotulo)" fontSize="11" letterSpacing="1.6" opacity="0.85">
                ESCALA {v.escala} · PASTO, NARIÑO
              </text>
            </g>
          </svg>
        </div>

        <h1 className="mt-7 text-center font-bold leading-[0.92] tracking-[-0.02em] text-[clamp(2.5rem,8vw,6rem)]">
          Taller <span className="text-bermellon">{v.palabra}</span>
        </h1>

        <p className="mt-6 max-w-[48ch] text-center tinta-90">{v.frase}</p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {ORDEN.map((clave) => (
            <button
              key={clave}
              type="button"
              className="llave-chip rotulo"
              aria-pressed={activa === clave}
              onClick={() => setActiva(clave)}
              onMouseEnter={() => setPrevia(clave)}
              onMouseLeave={() => setPrevia(null)}
              onFocus={() => setPrevia(clave)}
              onBlur={() => setPrevia(null)}
            >
              <span className="llave" aria-hidden="true" />
              {VARIANTES[clave].palabra}
            </button>
          ))}
        </div>

        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
          <a href={v.href} className="boton rotulo">
            {v.accion}
          </a>
          <a
            href="https://wa.me/"
            className="boton-fantasma rotulo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Escribir por WhatsApp
          </a>
        </div>

        <p className="rotulo-sm mt-7 tinta-55">
          El taller de cerámica más grande de Pasto · 40 años
        </p>
      </div>
    </section>
  );
}
