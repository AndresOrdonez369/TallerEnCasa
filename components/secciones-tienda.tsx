import { KITS } from "@/data/kits";
import { PIEZAS } from "@/data/piezas";
import { EscenaPesebre } from "./figuras";
import { FiguraKit, SiluetaPieza } from "./figuras-kit";

/* ─────────────────────────────  KITS  ───────────────────────────── */

export function FichaKit({ slug }: { slug: string }) {
  const kit = KITS.find((k) => k.slug === slug);
  if (!kit) return null;

  return (
    <article className="ficha" id={kit.slug}>
      <div className="relative border-b borde-linea">
        <div className="reticula absolute inset-0" aria-hidden="true" />
        <svg viewBox="0 0 200 240" className="relative h-auto w-full" role="img" aria-label={`Dibujo de taller de ${kit.nombre}`}>
          <FiguraKit clave={kit.figura} />
        </svg>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="rotulo text-bermellon">
          {kit.nivel} · {kit.tema}
        </p>
        <h3 className="mt-3 text-[1.25rem] font-bold leading-tight tracking-[-0.01em]">{kit.nombre}</h3>
        <p className="mt-2 text-[1.0625rem] leading-snug tinta-90">{kit.promesa}</p>
        <p className="mt-4 text-[0.9375rem] leading-[1.45] tinta-70">{kit.descripcion}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {kit.tecnicas.map((t) => (
            <li key={t} className="rotulo-sm border borde-linea px-2.5 py-1.5 tinta-70">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
          <a href={`/kits#${kit.slug}`} className="boton rotulo">
            Ver este kit
          </a>
          {kit.precio === null && (
            <span className="rotulo-sm rayado border borde-linea px-3 py-2 tinta-70" title="Marcador: falta el costeo real">
              Precio pendiente
            </span>
          )}
        </div>
      </div>

      <div className="ficha-rotulo">
        <span className="rotulo-sm tinta-55">{kit.piezas}</span>
        <span className="rotulo-sm tinta-55">{kit.tiempo}</span>
      </div>
    </article>
  );
}

export function Kits() {
  return (
    <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="kits">
      <div className="mx-auto max-w-[1240px]">
        <div className="max-w-[54ch]">
          <p className="rotulo text-bermellon">Cinco kits · tres niveles</p>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
            Escoges el tema.
            <br />
            Nosotros ponemos el oficio.
          </h2>
          <p className="mt-6 tinta-90">
            El tema es lo que hace que quieras empezar; la técnica es lo que te hace subir
            de nivel. Los tres kits de principiante cuestan el mismo esfuerzo y cambian
            solo en lo que vas a pintar. El intermedio y el avanzado cambian en cómo lo
            vas a pintar.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {KITS.map((k) => (
            <FichaKit key={k.slug} slug={k.slug} />
          ))}

          {/* Ayuda para elegir, en la misma retícula */}
          <div className="flex flex-col justify-between border borde-linea p-6">
            <div>
              <p className="rotulo tinta-55">¿No sabes cuál?</p>
              <p className="mt-4 text-[1.25rem] font-semibold leading-snug">
                Cuéntanos para quién es y te decimos cuál cae mejor.
              </p>
              <ul className="mt-5 space-y-3 text-[0.9375rem] leading-[1.45] tinta-70">
                <li>Niños de 6 a 12 años → Anime o Para la Casa.</li>
                <li>Regalo para adulto → Santos.</li>
                <li>Ya pintaste una pieza → Intermedio.</li>
                <li>Quieres aprender acabados de taller → Avanzado.</li>
              </ul>
            </div>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="boton-fantasma rotulo mt-8"
            >
              Preguntar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────  QUÉ TRAE LA CAJA  ──────────────────── */

const CONTENIDO_CAJA = [
  { n: 1, titulo: "Las figuras en bizcocho", nota: "Hechas en nuestro horno, no compradas a nadie" },
  { n: 2, titulo: "Las pinturas", nota: "Seis colores en el kit básico, hasta diez en el avanzado" },
  { n: 3, titulo: "Los pinceles", nota: "Uno de fondo y uno de detalle como mínimo" },
  { n: 4, titulo: "Lija fina y paño", nota: "Para preparar la pieza antes de pintar" },
  { n: 5, titulo: "Base de exhibición", nota: "Para que la pieza quede puesta, no guardada" },
  { n: 6, titulo: "Guía impresa y tutoriales", nota: "En video, con quien fabrica las figuras" },
];

function PlanoCaja() {
  const celdas = [
    { n: 1, x: 40, y: 40, w: 250, h: 170 },
    { n: 2, x: 310, y: 40, w: 250, h: 170 },
    { n: 3, x: 40, y: 230, w: 300, h: 70 },
    { n: 4, x: 360, y: 230, w: 200, h: 70 },
    { n: 5, x: 40, y: 320, w: 210, h: 70 },
    { n: 6, x: 270, y: 320, w: 290, h: 70 },
  ];

  return (
    <svg viewBox="0 0 600 420" className="h-auto w-full" role="img" aria-label="Vista de planta de la caja del kit: seis celdas, una por elemento">
      <rect x="20" y="20" width="560" height="390" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="30" y="30" width="540" height="370" fill="none" stroke="var(--linea)" strokeWidth="1" strokeDasharray="4 4" />

      {celdas.map((c) => (
        <g key={c.n}>
          <rect x={c.x} y={c.y} width={c.w} height={c.h} fill="var(--color-celadon-hondo)" stroke="var(--linea)" strokeWidth="1" />
          <circle cx={c.x + 20} cy={c.y + 20} r="13" fill="var(--fondo)" stroke="currentColor" strokeWidth="1.4" />
          <text x={c.x + 20} y={c.y + 24} textAnchor="middle" fill="currentColor" fontFamily="var(--font-rotulo)" fontSize="11">
            {c.n}
          </text>
        </g>
      ))}

      <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.8">
        <path d="M120 190 C 112 140 126 112 155 112 C 184 112 198 140 190 190 Z" />
        <path d="M215 190 C 209 152 220 130 242 130 C 264 130 275 152 269 190 Z" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={350 + (i % 3) * 62} y={i < 3 ? 80 : 138} width="40" height="52" />
        ))}
        <path d="M90 258 L250 258 L268 265 L250 272 L90 272 Z" />
        <path d="M110 282 L250 282" strokeWidth="3" />
        <rect x="390" y="248" width="60" height="38" />
        <rect x="470" y="248" width="60" height="38" strokeDasharray="3 3" />
        <rect x="90" y="340" width="120" height="26" />
        <rect x="300" y="332" width="90" height="46" />
        <path d="M470 336 h30 v30 h-30 Z M478 344 h14 v14 h-14 Z" />
      </g>
    </svg>
  );
}

export function Caja() {
  return (
    <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="que-trae">
      <div className="mx-auto grid max-w-[1240px] items-start gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p className="rotulo text-bermellon">Despiece de la caja</p>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
            Todo lo que necesitas,
            <br />
            cada cosa en su celda.
          </h2>
          <p className="mt-6 max-w-[52ch] tinta-90">
            Ninguna pieza toca a otra dentro de la caja. El mismo nido de cartón que
            protege las figuras en el envío es el que te muestra qué recibiste. Sirve
            igual para los cinco kits: cambia el contenido, no el orden.
          </p>

          <ul className="mt-10 divide-y divide-linea border-y borde-linea">
            {CONTENIDO_CAJA.map((item) => (
              <li key={item.n} className="flex items-start gap-4 py-5">
                <span className="llave-num mt-0.5" aria-hidden="true">
                  {item.n}
                </span>
                <div>
                  <p className="text-[1.0625rem] font-semibold leading-snug">{item.titulo}</p>
                  <p className="mt-1 text-[0.9375rem] leading-[1.45] tinta-70">{item.nota}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:sticky lg:top-28">
          <PlanoCaja />
          <div className="mt-4 flex items-center justify-between border-t borde-linea pt-3">
            <span className="rotulo-sm tinta-55">Vista de planta · nido de cartón</span>
            <span className="rotulo-sm tinta-55">6 celdas</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────  PESEBRES  ─────────────────────────── */

const TAMANOS_PESEBRE = [
  {
    n: 1,
    nombre: "Pequeño",
    medida: "figura mayor 15 cm",
    para: "Para una repisa, un escritorio o un apartamento.",
    trae: "Sagrada Familia, buey y mula.",
  },
  {
    n: 2,
    nombre: "Mediano",
    medida: "figura mayor 25 cm",
    para: "El tamaño de sala, el que más se pide.",
    trae: "Sagrada Familia, buey, mula, pastor y estrella.",
  },
  {
    n: 3,
    nombre: "Grande",
    medida: "figura mayor 40 cm",
    para: "Para entrada de casa, parroquia o salón grande.",
    trae: "Todo lo del mediano más los tres Reyes Magos.",
  },
];

export function Pesebres() {
  return (
    <section className="banda border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="pesebres">
      <div className="mx-auto max-w-[1240px]">
        <div className="max-w-[54ch]">
          <p className="rotulo text-bermellon">Navidad</p>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
            Pesebres pintados a mano,
            <br />
            en tres tamaños, con envío.
          </h2>
          <p className="mt-6 tinta-90">
            Llegan listos: cada figura hecha en nuestros moldes y pintada una por una en el
            taller. Escoges el tamaño según el espacio de tu casa y lo despachamos a
            cualquier ciudad del país. El que empiezas este año lo amplías el siguiente.
          </p>
        </div>

        <figure className="mt-14">
          <svg viewBox="228 8 314 312" className="h-auto w-full md:hidden" role="img" aria-label="Pesebre: María, José y el Niño en su cuna bajo la estrella">
            <EscenaPesebre />
          </svg>
          <svg viewBox="0 0 760 340" className="hidden h-auto w-full md:block" role="img" aria-label="Pesebre completo: establo con María, José, el Niño, el buey, la mula y la estrella">
            <EscenaPesebre />
          </svg>
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t borde-linea pt-4">
            <span className="rotulo-sm tinta-55">Dibujo de taller · pendiente fotografía del pesebre</span>
            <span className="rotulo-sm tinta-55">Pintado a mano · pieza por pieza</span>
          </figcaption>
        </figure>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {TAMANOS_PESEBRE.map((t) => (
            <article key={t.n} className="ficha p-6">
              <div className="flex items-baseline gap-3">
                <span className="llave-num" aria-hidden="true">
                  {t.n}
                </span>
                <h3 className="text-[1.25rem] font-bold leading-tight">{t.nombre}</h3>
              </div>
              <p className="rotulo mt-3 text-bermellon">{t.medida}</p>
              <p className="mt-4 text-[1.0625rem] leading-snug tinta-90">{t.para}</p>
              <p className="mt-3 text-[0.9375rem] leading-[1.45] tinta-70">{t.trae}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-6 border-t borde-linea pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] text-[0.9375rem] leading-[1.45] tinta-70">
            La producción de diciembre se planea con meses de anticipación: el horno tiene
            una capacidad y no da para más. Por eso conviene pedirlo temprano.
          </p>
          <a href="/pesebres" className="boton rotulo shrink-0">
            Ver los pesebres
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────  PIEZAS A PEDIDO  ─────────────────────── */

export function FichaPieza({ pieza }: { pieza: (typeof PIEZAS)[number] }) {
  return (
    <article className="ficha">
      <div className="relative border-b borde-linea">
        <div className="reticula absolute inset-0" aria-hidden="true" />
        {pieza.foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={pieza.foto} alt={pieza.nombre} className="relative block h-auto w-full" loading="lazy" />
        ) : (
          <svg viewBox="0 0 200 240" className="relative h-auto w-full" role="img" aria-label={`Silueta de ${pieza.nombre}, pendiente de fotografía`}>
            <SiluetaPieza categoria={pieza.categoria} />
          </svg>
        )}
      </div>
      <div className="p-5">
        <p className="rotulo tinta-55">{pieza.categoria}</p>
        <h3 className="mt-2 text-[1.0625rem] font-semibold leading-tight">{pieza.nombre}</h3>
        {pieza.nota && <p className="mt-2 text-[0.9375rem] leading-[1.45] tinta-70">{pieza.nota}</p>}
      </div>
      <div className="ficha-rotulo">
        <span className="rotulo-sm tinta-55">{pieza.alturaCm} cm</span>
        <span className="rotulo-sm tinta-55">{pieza.acabado}</span>
      </div>
    </article>
  );
}

export function Piezas() {
  const muestra = PIEZAS.slice(0, 8);
  return (
    <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="piezas">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[54ch]">
            <p className="rotulo text-bermellon">Piezas a pedido</p>
            <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
              El catálogo del taller,
              <br />
              a la medida de tu espacio.
            </h2>
            <p className="mt-6 tinta-90">
              Cualquiera de estas piezas se hace en el tamaño que necesites, en bizcocho
              para que la pintes tú o pintada por nosotros. Si no está en la lista, nos
              mandas una foto de referencia y la cotizamos.
            </p>
          </div>
          <a href="/piezas" className="boton rotulo shrink-0">
            Ver el catálogo completo
          </a>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {muestra.map((p) => (
            <FichaPieza key={p.slug} pieza={p} />
          ))}
        </div>

        <p className="rotulo-sm mt-8 tinta-55">
          Catálogo en crecimiento · las siluetas se reemplazan por fotografía a medida que
          se suben las piezas
        </p>
      </div>
    </section>
  );
}
