/**
 * Sujetos dibujados de cada kit y silueta genérica para piezas sin fotografía.
 *
 * CONTENIDO DE MUESTRA: dibujos técnicos autorales. Se reemplazan por
 * fotografía de producto cuando exista.
 * La Regla del Esmalte: estos colores solo viven dentro de una pieza.
 */

import type { ClaveFigura } from "@/data/kits";
import type { CategoriaPieza } from "@/data/piezas";

const VERDE = "var(--color-esmalte-verde)";
const OCRE = "var(--color-esmalte-ocre)";
const VINO = "var(--color-esmalte-vino)";
const TURQUESA = "var(--color-esmalte-turquesa)";
const YESO = "var(--color-yeso)";

/** Trazo del dibujo: sigue la tinta de la superficie donde vive. */
const T = "currentColor";

function Santo() {
  return (
    <g stroke={T} strokeWidth="2" strokeLinejoin="round" fill="none">
      <circle cx="100" cy="52" r="30" stroke={OCRE} strokeWidth="2.4" />
      <path d="M76 214 C 70 150 78 108 100 96 C 122 108 130 150 124 214 Z" fill={YESO} stroke={T} />
      <path d="M70 214 C 64 152 74 104 100 88 C 126 104 136 152 130 214 Z" fill={TURQUESA} stroke={T} opacity="0.96" />
      <path d="M100 88 C 118 100 126 146 122 214" stroke={YESO} strokeWidth="1.2" opacity="0.55" />
      <path d="M100 88 C 82 100 74 146 78 214" stroke={YESO} strokeWidth="1.2" opacity="0.55" />
      <circle cx="100" cy="66" r="17" fill={YESO} stroke={T} strokeWidth="1.6" />
      <path d="M83 62 a 17 17 0 0 1 34 0" fill={TURQUESA} stroke={T} strokeWidth="1.4" />
      <path d="M88 132 L112 132 M100 120 L100 152" stroke={OCRE} strokeWidth="2.4" />
      <rect x="64" y="214" width="72" height="14" fill={VINO} stroke={T} strokeWidth="1.6" />
    </g>
  );
}

function Anime() {
  return (
    <g stroke={T} strokeWidth="2" strokeLinejoin="round" fill="none">
      <path d="M74 216 C 70 178 78 158 100 158 C 122 158 130 178 126 216 Z" fill={VINO} stroke={T} />
      <path d="M74 190 C 62 194 58 206 62 216 M126 190 C 138 194 142 206 138 216" strokeWidth="1.8" />
      <circle cx="100" cy="102" r="52" fill={YESO} stroke={T} />
      <path
        d="M48 96 C 52 52 74 34 100 34 C 126 34 148 52 152 96 C 140 78 128 70 116 74 C 112 58 96 56 88 68 C 74 66 58 76 48 96 Z"
        fill={TURQUESA}
        stroke={T}
        strokeWidth="1.8"
      />
      <ellipse cx="80" cy="110" rx="12" ry="16" fill={T} stroke="none" />
      <ellipse cx="120" cy="110" rx="12" ry="16" fill={T} stroke="none" />
      <circle cx="84" cy="104" r="4.5" fill={YESO} stroke="none" />
      <circle cx="124" cy="104" r="4.5" fill={YESO} stroke="none" />
      <path d="M92 132 q 8 8 16 0" strokeWidth="2" />
      <circle cx="66" cy="126" r="6" fill={OCRE} stroke="none" opacity="0.8" />
      <circle cx="134" cy="126" r="6" fill={OCRE} stroke="none" opacity="0.8" />
      <rect x="66" y="216" width="68" height="14" fill={OCRE} stroke={T} strokeWidth="1.6" />
    </g>
  );
}

function Casa() {
  return (
    <g stroke={T} strokeWidth="2" strokeLinejoin="round" fill="none">
      {/* maceta */}
      <path d="M40 214 L48 138 L120 138 L128 214 Z" fill={VERDE} stroke={T} />
      <rect x="36" y="124" width="96" height="16" fill={YESO} stroke={T} strokeWidth="1.8" />
      <path d="M56 166 h 56 M52 188 h 64" stroke={YESO} strokeWidth="1.6" opacity="0.7" />
      {/* portalápices */}
      <path d="M138 214 L138 152 L180 152 L180 214 Z" fill={OCRE} stroke={T} />
      <path d="M146 152 L146 130 M156 152 L156 120 M166 152 L166 134" strokeWidth="2.4" stroke={T} />
      <circle cx="146" cy="126" r="4" fill={VINO} stroke="none" />
      <circle cx="156" cy="116" r="4" fill={TURQUESA} stroke="none" />
      <circle cx="166" cy="130" r="4" fill={VERDE} stroke="none" />
      {/* jabonera */}
      <path d="M28 232 L36 214 L132 214 L140 232 Z" fill={TURQUESA} stroke={T} />
      <path d="M60 222 h 12 M84 222 h 12" stroke={YESO} strokeWidth="1.6" opacity="0.8" />
    </g>
  );
}

function Jarron() {
  return (
    <g stroke={T} strokeWidth="2" strokeLinejoin="round" fill="none">
      <path
        d="M62 216 C 48 158 70 122 92 96 C 76 78 80 52 100 44 C 120 52 124 78 108 96 C 130 122 152 158 138 216 Z"
        fill={VINO}
        stroke={T}
      />
      {/* degradado por bandas: la técnica del kit intermedio */}
      <path d="M66 190 q 34 -18 68 0" stroke={OCRE} strokeWidth="2.4" />
      <path d="M62 168 q 38 -20 76 0" stroke={OCRE} strokeWidth="1.6" opacity="0.72" />
      <path d="M64 146 q 36 -18 72 0" stroke={OCRE} strokeWidth="1.2" opacity="0.45" />
      <path d="M84 100 q 16 -10 32 0" stroke={YESO} strokeWidth="1.6" opacity="0.6" />
      <path d="M82 62 L118 62" stroke={T} strokeWidth="1.6" />
      <rect x="56" y="216" width="88" height="14" fill={VERDE} stroke={T} strokeWidth="1.6" />
    </g>
  );
}

function Mascara() {
  return (
    <g stroke={T} strokeWidth="2" strokeLinejoin="round" fill="none">
      <path
        d="M56 96 C 56 46 76 24 100 24 C 124 24 144 46 144 96 C 144 150 128 200 100 216 C 72 200 56 150 56 96 Z"
        fill={OCRE}
        stroke={T}
      />
      {/* craquelado: la técnica del kit avanzado */}
      <g stroke={T} strokeWidth="0.9" opacity="0.5">
        <path d="M70 70 L92 84 L84 112 L104 130 L96 168 M130 76 L112 96 L124 122 L108 146 M62 128 L86 140 M138 150 L114 162 M100 40 L96 62" />
      </g>
      <path d="M74 100 q 14 -14 28 0 q -14 12 -28 0 Z" fill={VINO} stroke={T} strokeWidth="1.6" />
      <path d="M98 100 q 14 -14 28 0 q -14 12 -28 0 Z" fill={VINO} stroke={T} strokeWidth="1.6" />
      <path d="M100 112 L100 142 M86 158 q 14 12 28 0" strokeWidth="2" />
      <path d="M56 96 C 44 88 40 66 50 54 M144 96 C 156 88 160 66 150 54" stroke={TURQUESA} strokeWidth="2.4" />
    </g>
  );
}

const MAPA = { santo: Santo, anime: Anime, casa: Casa, jarron: Jarron, mascara: Mascara };

export function FiguraKit({ clave }: { clave: ClaveFigura }) {
  const Sujeto = MAPA[clave];
  return <Sujeto />;
}

/** Silueta genérica mientras una pieza no tiene fotografía. */
export function SiluetaPieza({ categoria }: { categoria: CategoriaPieza }) {
  const contornos: Record<CategoriaPieza, string> = {
    Religiosa: "M70 214 C 64 152 74 104 100 88 C 126 104 136 152 130 214 Z",
    Animales: "M64 214 C 58 156 76 118 100 118 C 124 118 142 156 136 214 Z",
    Decoración: "M66 214 C 52 160 72 126 92 102 C 78 86 82 62 100 54 C 118 62 122 86 108 102 C 128 126 148 160 134 214 Z",
    Hogar: "M56 214 L64 132 L136 132 L144 214 Z",
    Personajes: "M74 214 C 70 176 78 156 100 156 C 122 156 130 176 126 214 Z",
    Pesebre: "M52 214 L52 130 L100 96 L148 130 L148 214 Z",
  };

  return (
    <g stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinejoin="round">
      <path d={contornos[categoria]} />
      {categoria === "Religiosa" && <circle cx="100" cy="66" r="26" />}
      {categoria === "Animales" && (
        <>
          <circle cx="86" cy="150" r="8" />
          <circle cx="114" cy="150" r="8" />
        </>
      )}
      {categoria === "Personajes" && <circle cx="100" cy="106" r="42" />}
      {categoria === "Pesebre" && <path d="M52 130 L100 96 L148 130" strokeWidth="2.2" />}
      <line x1="100" y1="24" x2="100" y2="220" stroke="var(--color-bermellon)" strokeWidth="1" opacity="0.55" />
      <rect x="56" y="214" width="88" height="14" />
    </g>
  );
}
