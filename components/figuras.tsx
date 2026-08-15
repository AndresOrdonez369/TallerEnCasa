/**
 * Dibujos de taller de las piezas.
 *
 * CONTENIDO DE MUESTRA: son dibujos técnicos autorales, no fotografías del
 * catálogo real. Se reemplazan por fotografía de producto recortada dentro de
 * la misma silueta cuando exista el material (ver PLAN.md, Sección 2.2).
 *
 * La Regla del Esmalte: los colores de esmalte solo viven aquí, dentro de una
 * pieza. Nunca en un control, fondo, borde o texto de la interfaz.
 */

const VERDE = "var(--color-esmalte-verde)";
const OCRE = "var(--color-esmalte-ocre)";
const VINO = "var(--color-esmalte-vino)";
const TURQUESA = "var(--color-esmalte-turquesa)";
const YESO = "var(--color-yeso)";
/** Trazo del dibujo: hereda la tinta de la superficie donde vive. */
const T = "currentColor";

export function PatronesFigura() {
  return (
    <defs>
      <pattern
        id="rayado-45"
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line x1="0" y1="0" x2="0" y2="8" stroke={T} strokeWidth="1" opacity="0.45" />
      </pattern>
      <pattern
        id="rayado-45-denso"
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line x1="0" y1="0" x2="0" y2="5" stroke={T} strokeWidth="0.8" opacity="0.32" />
      </pattern>
    </defs>
  );
}

/** Búho — pieza de iniciación, 14 cm. */
export function FiguraBuho({ pintada }: { pintada: boolean }) {
  const cuerpo = pintada ? VERDE : "none";
  const pecho = pintada ? YESO : "url(#rayado-45-denso)";

  return (
    <g stroke={T} strokeWidth={pintada ? 2 : 1.6} strokeLinejoin="round" strokeLinecap="round" opacity={pintada ? 1 : 0.82}>
      <path d="M152 268 L136 218 L182 252 Z" fill={cuerpo} />
      <path d="M248 268 L264 218 L218 252 Z" fill={cuerpo} />

      <path d="M128 432 C 116 330 142 248 200 248 C 258 248 284 330 272 432 Z" fill={cuerpo} />

      <path
        d="M200 300 C 236 300 250 350 246 432 L154 432 C 150 350 164 300 200 300 Z"
        fill={pecho}
        strokeWidth="1.2"
      />

      {/* plumas del pecho: solo en la pieza pintada */}
      {pintada && (
        <g stroke={VERDE} strokeWidth="1.2" fill="none" opacity="0.75">
          <path d="M172 344 q14 12 28 0 M186 372 q14 12 28 0 M168 400 q14 12 28 0" />
        </g>
      )}

      <path d="M140 320 C 128 366 130 400 138 428" fill="none" strokeWidth="1.4" opacity="0.7" />
      <path d="M260 320 C 272 366 270 400 262 428" fill="none" strokeWidth="1.4" opacity="0.7" />

      <circle cx="172" cy="316" r="26" fill={pintada ? YESO : "none"} />
      <circle cx="228" cy="316" r="26" fill={pintada ? YESO : "none"} />
      {pintada && (
        <>
          <circle cx="172" cy="316" r="16" fill={OCRE} stroke="none" />
          <circle cx="228" cy="316" r="16" fill={OCRE} stroke="none" />
          <circle cx="174" cy="318" r="7" fill="var(--color-grafito)" stroke="none" />
          <circle cx="230" cy="318" r="7" fill="var(--color-grafito)" stroke="none" />
        </>
      )}

      <path d="M200 332 L186 356 L214 356 Z" fill={pintada ? OCRE : "none"} />
      <path d="M178 432 L178 444 M222 432 L222 444" fill="none" strokeWidth="2" />
      <rect x="122" y="444" width="156" height="18" fill={pintada ? VINO : "none"} />
    </g>
  );
}

/** Gato sentado — pieza grande por encargo, 50 cm. */
export function FiguraGato() {
  return (
    <g stroke={T} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M268 440 C 306 436 314 392 292 372 C 280 361 264 366 262 380" fill="none" strokeWidth="2.4" />
      <path d="M144 444 C 138 356 158 300 200 300 C 242 300 262 356 256 444 Z" fill={VINO} />
      <path d="M200 336 C 226 336 236 380 232 444 L168 444 C 164 380 174 336 200 336 Z" fill={YESO} strokeWidth="1.2" />
      <path d="M162 262 L154 212 L196 246 Z" fill={VINO} />
      <path d="M238 262 L246 212 L204 246 Z" fill={VINO} />
      <path d="M200 232 C 240 232 262 262 262 292 C 262 322 236 342 200 342 C 164 342 138 322 138 292 C 138 262 160 232 200 232 Z" fill={VINO} />
      <path d="M170 288 C 176 278 188 278 194 288" fill="none" stroke={OCRE} strokeWidth="3" />
      <path d="M206 288 C 212 278 224 278 230 288" fill="none" stroke={OCRE} strokeWidth="3" />
      <path d="M200 302 L192 312 L208 312 Z" fill={OCRE} stroke="none" />
      <path d="M200 312 L200 320 M200 320 C 194 326 186 324 182 318 M200 320 C 206 326 214 324 218 318" fill="none" strokeWidth="1.6" />
      <path d="M176 314 L140 306 M176 320 L142 320 M224 314 L260 306 M224 320 L258 320" fill="none" strokeWidth="1" opacity="0.6" />
      <path d="M172 444 C 168 424 176 414 190 414 M228 444 C 232 424 224 414 210 414" fill="none" strokeWidth="1.6" opacity="0.75" />
      <rect x="132" y="444" width="136" height="20" fill={VERDE} />
    </g>
  );
}

/* ─────────────────────────  PESEBRE  ───────────────────────── */

function FiguraManto({
  x,
  alto,
  manto,
  tunica,
  inclinada = false,
}: {
  x: number;
  alto: number;
  manto: string;
  tunica: string;
  inclinada?: boolean;
}) {
  const base = 300;
  const anchoBase = alto * 0.46;
  const cabeza = base - alto;

  return (
    <g transform={inclinada ? `rotate(-6 ${x} ${base})` : undefined}>
      {/* túnica */}
      <path
        d={`M${x - anchoBase / 2} ${base} C ${x - anchoBase / 2.4} ${base - alto * 0.5} ${x - anchoBase / 3.6} ${cabeza + alto * 0.22} ${x} ${cabeza + alto * 0.2} C ${x + anchoBase / 3.6} ${cabeza + alto * 0.22} ${x + anchoBase / 2.4} ${base - alto * 0.5} ${x + anchoBase / 2} ${base} Z`}
        fill={tunica}
        stroke={T}
        strokeWidth="1.6"
      />
      {/* manto */}
      <path
        d={`M${x - anchoBase / 2.5} ${base} C ${x - anchoBase / 2.9} ${base - alto * 0.46} ${x - anchoBase / 4} ${cabeza + alto * 0.16} ${x} ${cabeza + alto * 0.12} C ${x + anchoBase / 4} ${cabeza + alto * 0.16} ${x + anchoBase / 2.9} ${base - alto * 0.46} ${x + anchoBase / 2.5} ${base} Z`}
        fill={manto}
        stroke={T}
        strokeWidth="1.6"
        opacity="0.96"
      />
      {/* pliegues */}
      <path
        d={`M${x - anchoBase / 5} ${base - alto * 0.1} L${x - anchoBase / 8} ${base - alto * 0.44} M${x + anchoBase / 5} ${base - alto * 0.1} L${x + anchoBase / 8} ${base - alto * 0.44}`}
        stroke={T}
        strokeWidth="1"
        opacity="0.55"
        fill="none"
      />
      {/* rostro */}
      <circle cx={x} cy={cabeza + alto * 0.11} r={alto * 0.1} fill={YESO} stroke={T} strokeWidth="1.4" />
      <path
        d={`M${x - alto * 0.1} ${cabeza + alto * 0.09} a ${alto * 0.1} ${alto * 0.1} 0 0 1 ${alto * 0.2} 0`}
        fill={manto}
        stroke={T}
        strokeWidth="1.2"
      />
      {/* aureola */}
      <circle cx={x} cy={cabeza + alto * 0.11} r={alto * 0.15} fill="none" stroke={OCRE} strokeWidth="1.4" opacity="0.9" />
    </g>
  );
}

function FiguraAnimal({ x, escala, giro = 1 }: { x: number; escala: number; giro?: number }) {
  return (
    <g transform={`translate(${x} 300) scale(${giro * escala} ${escala})`} stroke={T} strokeWidth={1.8 / escala} fill="none">
      <path d="M-34 0 C -36 -26 -28 -38 -6 -38 L 20 -38 C 34 -38 38 -26 36 0" fill={YESO} opacity="0.14" />
      <path d="M-34 0 C -36 -26 -28 -38 -6 -38 L 20 -38 C 34 -38 38 -26 36 0" />
      <path d="M36 -30 C 48 -32 52 -44 46 -52 C 40 -58 28 -54 26 -44" />
      <path d="M44 -52 L 40 -62 M50 -50 L 52 -60" />
      <path d="M-28 0 L -28 -14 M-6 0 L -6 -14 M18 0 L 18 -14 M32 0 L 32 -14" />
      <path d="M-34 -14 C -46 -10 -48 4 -40 8" />
    </g>
  );
}

/** Escena de pesebre completa. viewBox recomendado: 0 0 760 380 */
export function EscenaPesebre() {
  return (
    <g>
      {/* establo */}
      <g stroke={T} strokeWidth="2" fill="none">
        <path d="M120 300 L120 150 L380 60 L640 150 L640 300" />
        <path d="M120 150 L380 60 L640 150" strokeWidth="2.6" />
        <path d="M150 300 L150 176 M610 300 L610 176" strokeWidth="1.2" opacity="0.6" />
        <path d="M380 60 L380 118" strokeWidth="1.2" opacity="0.6" />
        {/* tablones del techo */}
        <path d="M158 158 L380 82 L602 158" strokeWidth="1" opacity="0.45" />
        <path d="M196 172 L380 104 L564 172" strokeWidth="1" opacity="0.3" />
      </g>

      {/* estrella */}
      <g transform="translate(380 34)">
        <path
          d="M0 -26 L6 -8 L25 -8 L10 3 L16 22 L0 11 L-16 22 L-10 3 L-25 -8 L-6 -8 Z"
          fill={OCRE}
          stroke={OCRE}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M0 26 L0 56" stroke={OCRE} strokeWidth="1.2" opacity="0.6" />
      </g>

      {/* buey y mula */}
      <FiguraAnimal x={196} escala={1.05} />
      <FiguraAnimal x={566} escala={1.05} giro={-1} />

      {/* María y José */}
      <FiguraManto x={302} alto={150} manto={TURQUESA} tunica={YESO} />
      <FiguraManto x={462} alto={168} manto={VINO} tunica={OCRE} inclinada />

      {/* cuna con el Niño */}
      <g transform="translate(382 0)">
        <path d="M-46 300 L-32 254 L32 254 L46 300 Z" fill="none" stroke={T} strokeWidth="1.8" />
        <path d="M-32 254 L32 254" stroke={T} strokeWidth="1.2" opacity="0.6" />
        <path d="M-38 276 L38 276 M-42 288 L42 288" stroke={OCRE} strokeWidth="1.4" opacity="0.85" />
        <path d="M-26 254 C -20 232 20 232 26 254 Z" fill={YESO} stroke={T} strokeWidth="1.4" />
        <circle cx="0" cy="238" r="11" fill={YESO} stroke={T} strokeWidth="1.2" />
        <circle cx="0" cy="238" r="18" fill="none" stroke={OCRE} strokeWidth="1.4" />
      </g>

      {/* suelo */}
      <line x1="80" y1="300" x2="680" y2="300" stroke={T} strokeWidth="2" />
      <g stroke={T} strokeWidth="1" opacity="0.35">
        <path d="M96 308 L112 300 M136 308 L152 300 M176 308 L192 300 M216 308 L232 300 M256 308 L272 300 M296 308 L312 300 M336 308 L352 300 M376 308 L392 300 M416 308 L432 300 M456 308 L472 300 M496 308 L512 300 M536 308 L552 300 M576 308 L592 300 M616 308 L632 300" />
      </g>
    </g>
  );
}

/* ─────────────────────  RESTAURACIÓN  ───────────────────── */

/**
 * Jarrón con mapa de fractura. `estado="rota"` separa los fragmentos y raya la
 * falta; `estado="restaurada"` cierra la pieza y deja la línea de empate visible
 * en ocre — no se oculta el trabajo, se muestra.
 */
export function PiezaFracturada({ estado }: { estado: "rota" | "restaurada" }) {
  const rota = estado === "rota";
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* cuerpo del jarrón */}
      <path
        d="M96 300 C 84 236 104 196 128 172 C 112 150 116 122 140 112 L 140 92 L 200 92 L 200 112 C 224 122 228 150 212 172 C 236 196 256 236 244 300 Z"
        fill={rota ? "none" : VINO}
        stroke={T}
        strokeWidth="2"
        opacity={rota ? 0.55 : 1}
      />

      {rota ? (
        <>
          {/* fragmento desplazado */}
          <g transform="translate(34 -14) rotate(14 200 200)">
            <path d="M212 172 C 236 196 256 236 244 300 L 186 300 C 196 250 198 206 212 172 Z" fill="none" stroke={T} strokeWidth="2" />
          </g>
          {/* falta: se raya lo que no está */}
          <path
            d="M212 172 C 236 196 256 236 244 300 L 186 300 C 196 250 198 206 212 172 Z"
            fill="url(#rayado-45)"
            stroke={T}
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.5"
          />
          {/* mapa de fractura */}
          <path
            d="M212 172 L 196 214 L 206 252 L 190 300"
            fill="none"
            stroke="var(--color-bermellon)"
            strokeWidth="2"
          />
        </>
      ) : (
        <>
          {/* decoración recuperada */}
          <path d="M112 232 q 66 -26 132 0" fill="none" stroke={OCRE} strokeWidth="2" opacity="0.9" />
          <path d="M104 262 q 74 -24 148 0" fill="none" stroke={OCRE} strokeWidth="1.4" opacity="0.6" />
          <path d="M140 112 L 200 112" stroke={T} strokeWidth="1.6" />
          {/* línea de empate: el trabajo se muestra, no se esconde */}
          <path
            d="M212 172 L 196 214 L 206 252 L 190 300"
            fill="none"
            stroke={OCRE}
            strokeWidth="1.6"
            opacity="0.95"
          />
        </>
      )}

      {/* base */}
      <rect x="88" y="300" width="164" height="16" fill={rota ? "none" : VERDE} stroke={T} strokeWidth="2" />
    </g>
  );
}
