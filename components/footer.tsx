const COLUMNAS = [
  {
    titulo: "Tienda",
    enlaces: [
      { texto: "Los 5 kits", href: "/kits" },
      { texto: "Pesebres pintados", href: "/pesebres" },
      { texto: "Piezas a pedido", href: "/piezas" },
      { texto: "Figuras en bizcocho", href: "/insumos" },
      { texto: "Pinturas y pinceles", href: "/insumos" },
    ],
  },
  {
    titulo: "Servicios",
    enlaces: [
      { texto: "Restauración de piezas", href: "/restauracion" },
      { texto: "Mandar fotos del daño", href: "/restauracion/diagnostico" },
      { texto: "Talleres en Pasto", href: "/taller" },
      { texto: "Aula y técnicas", href: "/aula" },
    ],
  },
  {
    titulo: "Ayuda",
    enlaces: [
      { texto: "Envíos y cobertura", href: "/envios" },
      { texto: "Envío Protegido", href: "/envios#envio" },
      { texto: "Retiro en el taller", href: "/envios#retiro" },
      { texto: "Preguntas frecuentes", href: "/faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="banda-honda border-t borde-linea px-6 py-16 md:px-12">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 md:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <p className="text-[clamp(1.5rem,3vw,2rem)] font-bold leading-[1.05] tracking-[-0.01em]">
              El taller de cerámica
              <br />
              más grande de Pasto.
            </p>
            <p className="mt-5 max-w-[34ch] text-[0.9375rem] leading-[1.45] tinta-70">
              Cuarenta años fabricando, pintando, enseñando y restaurando cerámica. Aquí
              mismo, en Nariño.
            </p>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="boton-fantasma rotulo mt-8"
            >
              Escribir por WhatsApp
            </a>
          </div>

          {COLUMNAS.map((col) => (
            <div key={col.titulo}>
              <p className="rotulo tinta-55">{col.titulo}</p>
              <ul className="mt-3">
                {col.enlaces.map((e) => (
                  <li key={e.texto}>
                    <a
                      href={e.href}
                      className="tinta-90 inline-block py-3 text-[0.9375rem] underline-offset-4 transition-colors duration-150 hover:text-bermellon hover:underline"
                    >
                      {e.texto}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Rótulo de plano */}
        <div className="mt-16 grid gap-4 border-t borde-linea pt-5 sm:grid-cols-3">
          <span className="rotulo-sm tinta-55">Taller en Casa</span>
          <span className="rotulo-sm tinta-55 sm:text-center">Pasto · Nariño · Colombia</span>
          <span className="rotulo-sm tinta-55 sm:text-right">40 años de fabricación propia</span>
        </div>
      </div>
    </footer>
  );
}
