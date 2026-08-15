import { PatronesFigura, PiezaFracturada } from "./figuras";

/* ─────────────────────────  RESTAURACIÓN  ───────────────────────── */

export function Restauracion() {
  return (
    <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="restauracion">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
          <div>
            <p className="rotulo text-bermellon">Restauración</p>
            <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
              Cualquiera vende una figura.
              <br />
              Muy pocos saben arreglar una rota.
            </h2>
            <p className="mt-6 max-w-[50ch] tinta-90">
              Reconstruimos las partes que faltan, empatamos la superficie y reintegramos
              el color. Piezas heredadas, imágenes religiosas, pesebres viejos de la
              familia: lo que se rompió no siempre se perdió.
            </p>

            <ul className="mt-10 space-y-4">
              {[
                "Nos mandas fotos del daño por WhatsApp.",
                "Te damos el diagnóstico y el rango de precio antes de tocar la pieza.",
                "Recibimos y entregamos en el taller, en Pasto.",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="llave-num mt-0.5" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p className="max-w-[46ch] tinta-90">{t}</p>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-[46ch] text-[0.9375rem] leading-[1.45] tinta-70">
              Por ahora no recibimos piezas rotas por transportadora: el riesgo de agravar
              el daño es demasiado alto. Si estás fuera de Pasto, escríbenos igual y
              miramos qué se puede hacer.
            </p>

            <div className="mt-10">
              <a href="/restauracion/diagnostico" className="boton rotulo">
                Mandar fotos de mi pieza
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {(["rota", "restaurada"] as const).map((estado) => (
              <figure key={estado}>
                <svg
                  viewBox="60 70 240 260"
                  className="h-auto w-full"
                  role="img"
                  aria-label={estado === "rota" ? "Jarrón fracturado con la parte faltante rayada y el mapa de fractura marcado" : "El mismo jarrón restaurado, con la línea de empate visible"}
                >
                  <PatronesFigura />
                  <PiezaFracturada estado={estado} />
                </svg>
                <figcaption className="mt-3 border-t borde-linea pt-3">
                  <span className="rotulo-sm tinta-55">
                    {estado === "rota" ? "Antes · mapa de fractura" : "Después · línea de empate"}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────  EL TALLER  ─────────────────────────── */

function ParedDeMoldes() {
  const moldes = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 sm:gap-3 lg:grid-cols-12" aria-hidden="true">
      {moldes.map((i) => {
        const alto = 90 + ((i * 37) % 46);
        const rayado = i % 5 === 2;
        return (
          <svg key={i} viewBox={`0 0 60 ${alto}`} className="h-auto w-full">
            <defs>
              <pattern id={`hm-${i}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.4" />
              </pattern>
            </defs>
            <path
              d={`M4 10 L10 4 L50 4 L56 10 L56 ${alto - 10} L50 ${alto - 4} L10 ${alto - 4} L4 ${alto - 10} Z`}
              fill={rayado ? `url(#hm-${i})` : "var(--color-prusia-honda)"}
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.92"
            />
            <line x1="30" y1="4" x2="30" y2={alto - 4} stroke="var(--color-bermellon)" strokeWidth="1" opacity="0.8" />
            <circle cx="30" cy="16" r="3.2" fill="none" stroke="var(--color-bermellon)" strokeWidth="1" />
            <circle cx="30" cy={alto - 16} r="3.2" fill="none" stroke="var(--color-bermellon)" strokeWidth="1" />
          </svg>
        );
      })}
    </div>
  );
}

const DATOS_TALLER = [
  {
    n: 1,
    titulo: "Fabricamos, no revendemos",
    texto: "Molde propio, vaciado propio, horno propio. La pieza que te llega nació aquí.",
  },
  {
    n: 2,
    titulo: "Cuarenta años de moldes",
    texto: "Cada molde de esta pared es catálogo: todo lo que se ve se puede volver a hacer.",
  },
  {
    n: 3,
    titulo: "Capacidad para lo grande",
    texto: "Pesebres completos, piezas de 50 cm y pedidos por lote. El tamaño del taller es lo que lo permite.",
  },
  {
    n: 4,
    titulo: "Sabemos repararla",
    texto: "Restauramos cerámica propia y ajena. Es la prueba de que el oficio está completo.",
  },
];

export function Taller() {
  return (
    <section className="banda border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="taller">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <p className="rotulo text-bermellon">El taller</p>
            <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
              El taller de cerámica
              <br />
              más grande de Pasto.
            </h2>
            <p className="mt-6 max-w-[50ch] tinta-90">
              Cuarenta años, tres generaciones y los mismos moldes. No importamos figuras
              ni revendemos lo de otro: aquí se hace el molde, se vacía la pieza, se quema,
              se pinta y se empaca. Y cuando algo se rompe, aquí se repara.
            </p>
            <div className="mt-10">
              <a href="/nosotros" className="boton-fantasma rotulo">
                Conocer el taller
              </a>
            </div>
          </div>

          <ul className="divide-y divide-linea border-y borde-linea">
            {DATOS_TALLER.map((d) => (
              <li key={d.n} className="flex items-start gap-4 py-5">
                <span className="llave-num mt-0.5" aria-hidden="true">
                  {d.n}
                </span>
                <div>
                  <p className="text-[1.0625rem] font-semibold leading-snug">{d.titulo}</p>
                  <p className="mt-1 text-[0.9375rem] leading-[1.45] tinta-70">{d.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16">
          <ParedDeMoldes />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t borde-linea pt-4">
          <span className="rotulo-sm tinta-55">Pared de moldes · taller de Pasto</span>
          <span className="rotulo-sm tinta-55">Fabricación propia · Nariño, Colombia</span>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────  PROCESO  ──────────────────────────── */

const PASOS = [
  { n: 1, titulo: "El molde", texto: "De yeso, de dos partes, con sus llaves de registro. Algunos llevan 40 años." },
  { n: 2, titulo: "El vaciado", texto: "La pasta entra líquida, toma la pared y se saca la sobrante." },
  { n: 3, titulo: "El secado", texto: "La pieza pierde agua lentamente. Si se apura, se raja." },
  { n: 4, titulo: "La quema", texto: "Al horno, hasta bizcocho. Aquí es donde 40 años de oficio se notan." },
  { n: 5, titulo: "La pintura", texto: "A mano, pieza por pieza. O sin pintar, si el kit es para que la pintes tú." },
  { n: 6, titulo: "El empaque", texto: "Cada figura en su celda, y la foto del empaque antes de cerrar la caja." },
];

export function Proceso() {
  return (
    <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="proceso">
      <div className="mx-auto max-w-[1240px]">
        <div className="max-w-[50ch]">
          <p className="rotulo text-bermellon">Del molde a tu casa</p>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
            Seis pasos, todos aquí.
          </h2>
          <p className="mt-6 tinta-90">
            Ninguno se terceriza. Es la razón por la que podemos enseñarte a pintar la
            pieza: la hicimos nosotros y sabemos exactamente cómo se comporta.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {PASOS.map((p) => (
            <li key={p.n} className="border-t-2 borde-linea pt-5">
              <div className="flex items-center gap-3">
                <span className="llave-num" aria-hidden="true">
                  {p.n}
                </span>
                <h3 className="text-[1.25rem] font-bold leading-tight">{p.titulo}</h3>
              </div>
              <p className="mt-3 text-[0.9375rem] leading-[1.45] tinta-70">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ──────────────────────  ENVÍO PROTEGIDO  ────────────────────── */

const SIEMPRE = [
  { n: 1, texto: "Cada figura va envuelta y en su propia celda de cartón. Ninguna toca a otra." },
  { n: 2, texto: "Antes de sellar la caja te mandamos por WhatsApp la foto del empaque de tu pedido." },
  { n: 3, texto: "Todo envío nacional sale asegurado con valor declarado." },
];

const SI_LLEGA_DANADA = [
  "Mándanos fotos de la pieza y de la caja dentro de las 48 horas, sin desarmar el empaque.",
  "Nosotros radicamos la reclamación ante la transportadora. Tú no haces ningún trámite.",
  "Te ofrecemos la pieza de reposición a precio de fabricación, sin ganancia para nosotros.",
];

export function EnvioProtegido() {
  return (
    <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="envio">
      <div className="mx-auto max-w-[1240px]">
        <div className="lamina p-8 md:p-14">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <p className="rotulo text-bermellon">Envío protegido</p>
              <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
                Empacamos tu pedido
                <br />
                delante de ti.
              </h2>
              <p className="mt-6 max-w-[48ch] tinta-90">
                Pieza por pieza, en su celda, y te mostramos cómo quedó antes de cerrar la
                caja. En Pasto puedes recogerlo en el taller y el riesgo es cero.
              </p>

              <ol className="mt-10 space-y-6">
                {SIEMPRE.map((p) => (
                  <li key={p.n} className="flex items-start gap-4">
                    <span className="llave-num mt-0.5 text-bermellon" aria-hidden="true">
                      {p.n}
                    </span>
                    <p className="max-w-[46ch]">{p.texto}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-10 border-t borde-linea pt-8">
                <p className="rotulo tinta-70">Si algo llega dañado</p>
                <ul className="mt-5 space-y-3">
                  {SI_LLEGA_DANADA.map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-bermellon" aria-hidden="true" />
                      <p className="max-w-[46ch] text-[0.9375rem] leading-[1.45] tinta-90">{t}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 max-w-[44ch]">
                  No te podemos prometer que la transportadora nunca falle. Te prometemos
                  que no vas a quedarte solo con el problema.
                </p>
              </div>
            </div>

            <div>
              <svg viewBox="0 0 520 400" className="h-auto w-full" role="img" aria-label="Corte de sección del empaque: figura envuelta dentro de una celda de cartón con amortiguación en todos los lados">
                <defs>
                  <pattern id="carton" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="7" stroke="var(--color-yeso-sombra)" strokeWidth="1.2" />
                  </pattern>
                </defs>

                <rect x="20" y="20" width="480" height="330" fill="none" stroke="currentColor" strokeWidth="2" />
                <rect x="20" y="20" width="480" height="330" fill="url(#carton)" opacity="0.55" />
                <rect x="120" y="90" width="280" height="200" fill="var(--color-yeso)" stroke="currentColor" strokeWidth="1.6" />
                <path d="M200 265 C 192 200 208 150 260 150 C 312 150 328 200 320 265 Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M212 180 L308 180 M206 210 L314 210 M202 240 L318 240" stroke="currentColor" strokeWidth="1" opacity="0.5" />

                <g stroke="var(--color-bermellon)" strokeWidth="1.2">
                  <line x1="20" y1="60" x2="120" y2="60" />
                  <path d="M26 56 L18 60 L26 64" fill="none" />
                  <path d="M114 56 L122 60 L114 64" fill="none" />
                </g>
                <text x="70" y="50" textAnchor="middle" fill="var(--color-bermellon)" fontFamily="var(--font-rotulo)" fontSize="12" letterSpacing="1.4">
                  5 cm mín.
                </text>

                <line x1="20" y1="365" x2="500" y2="365" stroke="currentColor" strokeWidth="1" />
                <text x="20" y="387" fill="currentColor" fontFamily="var(--font-rotulo)" fontSize="11" letterSpacing="1.6" opacity="0.75">
                  CORTE A-A · EMPAQUE DE ENVÍO
                </text>
                <text x="500" y="387" textAnchor="end" fill="currentColor" fontFamily="var(--font-rotulo)" fontSize="11" letterSpacing="1.6" opacity="0.75">
                  1 PIEZA · 1 CELDA
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────  AULA  ────────────────────────────── */

const TECNICAS = [
  { titulo: "Preparar el bizcocho", texto: "Lijar, desempolvar y sellar antes del primer color. El paso que casi todos se saltan." },
  { titulo: "Base y segunda capa", texto: "Por qué la primera capa siempre se ve mal, y por qué no hay que arreglarla todavía." },
  { titulo: "Sombra en el pliegue", texto: "Dónde va la sombra para que una figura deje de verse plana." },
  { titulo: "Filo dorado", texto: "Cómo cargar el pincel para que el dorado quede en el borde y no en toda la pieza." },
];

export function Aula() {
  return (
    <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="aula">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[52ch]">
            <p className="rotulo text-bermellon">Aula</p>
            <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
              Las técnicas, explicadas gratis.
            </h2>
            <p className="mt-6 tinta-90">
              No guardamos el secreto: enseñar es parte del oficio. Los tutoriales están
              abiertos para todos, hayas comprado o no.
            </p>
          </div>
          <a href="/aula" className="boton-fantasma rotulo shrink-0">
            Entrar al aula
          </a>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECNICAS.map((t, i) => (
            <li key={t.titulo} className="ficha p-6">
              <span className="rotulo-sm tinta-55">Técnica {String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[1.0625rem] font-semibold leading-tight">{t.titulo}</h3>
              <p className="mt-3 text-[0.9375rem] leading-[1.45] tinta-70">{t.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────────────  FAQ  ─────────────────────────────── */

const PREGUNTAS = [
  {
    q: "¿A qué ciudades envían?",
    a: "A todo Colombia. En Pasto y la región entregamos nosotros mismos o puedes recoger en el taller sin costo; al resto del país despachamos por transportadora, con el envío asegurado.",
  },
  {
    q: "¿Cuánto se demora en llegar?",
    a: "Depende de la ciudad y de si la pieza está lista o hay que fabricarla. Los kits salen rápido; una pieza grande por encargo o un pesebre necesitan tiempo de horno. Te damos la fecha antes de que pagues, no después.",
  },
  {
    q: "¿Y si llega rota?",
    a: "Nos mandas fotos dentro de las 48 horas, sin desarmar el empaque. Nosotros radicamos la reclamación ante la transportadora y te ofrecemos la reposición a precio de fabricación. No te dejamos solo con el trámite.",
  },
  {
    q: "¿Necesito saber pintar para un kit?",
    a: "No. Los tres kits de principiante están hechos para una primera vez: superficies amplias, pocos detalles finos y tutoriales en video paso a paso. Si nunca has pintado, empieza por Anime o Para la Casa.",
  },
  {
    q: "¿Las figuras son de ustedes o compradas?",
    a: "Son nuestras. Hacemos el molde, vaciamos la pieza y la quemamos en nuestro horno, aquí en Pasto. Es la diferencia con quien revende figuras importadas.",
  },
  {
    q: "¿Pueden hacer una figura a partir de una foto?",
    a: "Sí, eso es una pieza por encargo. Nos mandas la foto de referencia, te decimos si es viable, en qué tamaño y a qué precio antes de empezar.",
  },
  {
    q: "¿Restauran cualquier pieza?",
    a: "No. Vemos las fotos primero y decimos con franqueza si vale la pena. Hay piezas irrecuperables y piezas que necesitan un conservador profesional; en esos casos lo decimos en vez de aceptar el trabajo.",
  },
  {
    q: "¿Cómo puedo pagar?",
    a: "PSE, Nequi, Daviplata, tarjeta débito o crédito, y transferencia. En Pasto también se puede pagar contra entrega.",
  },
];

export function Faq() {
  return (
    <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28" id="faq">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="rotulo text-bermellon">Preguntas frecuentes</p>
          <h2 className="mt-5 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.01em]">
            Lo que más nos preguntan.
          </h2>
          <p className="mt-6 max-w-[38ch] tinta-70">
            Si falta la tuya, escríbenos por WhatsApp: contesta una persona del taller.
          </p>
        </div>

        <div className="divide-y divide-linea border-y borde-linea">
          {PREGUNTAS.map((p) => (
            <details key={p.q} className="group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-4">
                <span className="text-[1.0625rem] font-semibold leading-snug">{p.q}</span>
                <span className="rotulo shrink-0 text-bermellon transition-transform duration-150 group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-5 text-[0.9375rem] leading-[1.55] tinta-70">{p.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────  CIERRE  ────────────────────────────── */

export function Cierre() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-8 md:grid-cols-2">
        <div className="flex flex-col justify-between border borde-linea p-8 md:p-10">
          <div>
            <p className="rotulo text-bermellon">Ya sé qué quiero</p>
            <h3 className="mt-4 text-[clamp(1.5rem,2.5vw,2rem)] font-bold leading-[1.05]">
              Escoge tu kit y te lo mandamos.
            </h3>
            <p className="mt-4 max-w-[40ch] tinta-70">
              Cinco kits, tres niveles, envío a todo el país.
            </p>
          </div>
          <a href="/kits" className="boton rotulo mt-8 self-start">
            Ver los kits
          </a>
        </div>

        <div className="flex flex-col justify-between border borde-linea p-8 md:p-10">
          <div>
            <p className="rotulo text-bermellon">Tengo una idea o una pieza rota</p>
            <h3 className="mt-4 text-[clamp(1.5rem,2.5vw,2rem)] font-bold leading-[1.05]">
              Cuéntanos y lo miramos juntos.
            </h3>
            <p className="mt-4 max-w-[40ch] tinta-70">
              Encargos, pesebres y restauración se cotizan con fotos. Contesta alguien del
              taller, no un robot.
            </p>
          </div>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="boton-fantasma rotulo mt-8 self-start"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
