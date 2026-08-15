const ENLACES = [
  { texto: "Kits", href: "/kits" },
  { texto: "Pesebres", href: "/pesebres" },
  { texto: "Piezas a pedido", href: "/piezas" },
  { texto: "Restauración", href: "/restauracion" },
  { texto: "El taller", href: "/nosotros" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b borde-linea bg-celadon">
      <nav
        className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-6 py-4 md:px-12"
        aria-label="Principal"
      >
        <a href="/" className="flex items-center gap-3" aria-label="Taller en Casa, inicio">
          {/* Silueta de molde como marca provisional (no hay logo definido) */}
          <svg viewBox="0 0 28 34" className="h-9 w-auto" aria-hidden="true">
            <path
              d="M2 5 L5 2 L23 2 L26 5 L26 29 L23 32 L5 32 L2 29 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <line x1="14" y1="2" x2="14" y2="32" stroke="var(--color-bermellon)" strokeWidth="1.2" />
            <circle cx="14" cy="8" r="2.4" fill="none" stroke="var(--color-bermellon)" strokeWidth="1.2" />
            <circle cx="14" cy="26" r="2.4" fill="none" stroke="var(--color-bermellon)" strokeWidth="1.2" />
          </svg>
          <span className="hidden leading-tight sm:block">
            <span className="rotulo block">Taller en Casa</span>
            <span className="rotulo-sm block tinta-55">Pasto · Nariño</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {ENLACES.map((e) => (
            <li key={e.href}>
              <a
                href={e.href}
                className="rotulo tinta-70 inline-block border-b-2 border-transparent py-1 transition-colors duration-150 hover:border-bermellon hover:tinta-90"
              >
                {e.texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="rotulo hidden border border-current px-4 py-3 transition-colors duration-150 hover:text-bermellon md:inline-block"
          >
            WhatsApp
          </a>
          <a href="/carrito" className="rotulo tinta-70 flex min-h-[44px] items-center gap-2 px-1 hover:tinta-90">
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M3 4h2l2 10h9l2-7H6" />
              <circle cx="8.5" cy="17" r="1.4" />
              <circle cx="15.5" cy="17" r="1.4" />
            </svg>
            <span className="sr-only">Carrito</span>
            <span aria-hidden="true">0</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
