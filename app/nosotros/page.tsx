import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Proceso } from "@/components/secciones-taller";

export const metadata: Metadata = {
  title: "El taller — 40 años haciendo cerámica en Pasto | Taller en Casa",
  description:
    "El taller de cerámica más grande de Pasto. Cuarenta años fabricando, pintando, enseñando y restaurando: molde propio, horno propio y piezas hechas una por una en Nariño.",
};

const CAPACIDAD = [
  {
    n: 1,
    titulo: "Moldes propios",
    texto:
      "Cada molde de la pared es catálogo vivo: mientras exista, la pieza se puede volver a hacer. Cuarenta años de moldes son cuarenta años de catálogo.",
  },
  {
    n: 2,
    titulo: "Horno propio",
    texto:
      "La quema es donde se pierde una pieza mal hecha. Tener horno propio no es solo capacidad: es control sobre la única parte del proceso que no perdona.",
  },
  {
    n: 3,
    titulo: "Producción por lote",
    texto:
      "Podemos sacar decenas de piezas iguales para un kit, un pesebre completo o un pedido institucional sin bajar el acabado.",
  },
  {
    n: 4,
    titulo: "Piezas grandes",
    texto:
      "El tamaño del taller es lo que permite piezas de 50 cm y conjuntos completos. Es lo que un taller pequeño no puede aceptar.",
  },
  {
    n: 5,
    titulo: "Restauración",
    texto:
      "Reparamos cerámica propia y ajena. Es lo más difícil del oficio y la prueba de que el conocimiento está completo.",
  },
  {
    n: 6,
    titulo: "Enseñanza",
    texto:
      "Talleres presenciales en Pasto y tutoriales abiertos. Enseñar lo que sabemos hacer es parte del trabajo, no un extra.",
  },
];

const NO_HACEMOS = [
  "No importamos figuras para revenderlas como propias.",
  "No prometemos fechas que dependan de algo que no controlamos.",
  "No aceptamos una restauración que sabemos que no va a quedar bien.",
  "No decimos «artesanal» sin mostrarte la mano haciéndolo.",
];

export default function PaginaNosotros() {
  return (
    <>
      <Nav />
      <main>
        <section className="banda relative border-b borde-linea px-6 py-16 md:px-12 md:py-28">
          <div className="reticula absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1240px]">
            <p className="rotulo text-bermellon">El taller</p>
            <h1 className="mt-5 max-w-[18ch] text-[clamp(2.5rem,7vw,5.25rem)] font-bold leading-[0.95] tracking-[-0.02em]">
              El taller de cerámica más grande de Pasto.
            </h1>
            <p className="mt-8 max-w-[60ch] text-[1.25rem] leading-snug tinta-90">
              Cuarenta años, tres generaciones y los mismos moldes. Aquí se hace el molde,
              se vacía la pieza, se quema, se pinta, se empaca y se enseña. Y cuando algo
              se rompe, aquí se repara.
            </p>

            <dl className="mt-14 grid gap-8 border-t borde-linea pt-8 sm:grid-cols-3">
              <div>
                <dt className="rotulo-sm tinta-55">Años de oficio</dt>
                <dd className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-none">40</dd>
              </div>
              <div>
                <dt className="rotulo-sm tinta-55">Dónde</dt>
                <dd className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-none">Pasto</dd>
              </div>
              <div>
                <dt className="rotulo-sm tinta-55">Qué hacemos</dt>
                <dd className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-none">Todo</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="rotulo text-bermellon">Qué significa «el más grande»</p>
              <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.02] tracking-[-0.01em]">
                No es una frase. Es capacidad instalada.
              </h2>
              <p className="mt-6 max-w-[46ch] tinta-70">
                En cerámica, el tamaño del taller decide qué puedes aceptar y qué tienes
                que rechazar. Esto es lo que el nuestro permite.
              </p>
            </div>

            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {CAPACIDAD.map((c) => (
                <li key={c.n} className="border-t-2 borde-linea pt-5">
                  <div className="flex items-center gap-3">
                    <span className="llave-num" aria-hidden="true">
                      {c.n}
                    </span>
                    <h3 className="text-[1.0625rem] font-bold leading-tight">{c.titulo}</h3>
                  </div>
                  <p className="mt-3 text-[0.9375rem] leading-[1.45] tinta-70">{c.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Proceso />

        <section className="border-b borde-linea px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div className="lamina p-8 md:p-14">
              <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
                <div>
                  <p className="rotulo text-bermellon">Lo que no hacemos</p>
                  <h2 className="mt-5 text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.02] tracking-[-0.01em]">
                    Decir que no también es oficio.
                  </h2>
                  <p className="mt-6 max-w-[46ch] tinta-90">
                    Un taller con cuarenta años se sostiene porque no promete lo que no
                    puede cumplir. Estas son nuestras cuatro reglas.
                  </p>
                </div>
                <ul className="space-y-5">
                  {NO_HACEMOS.map((t, i) => (
                    <li key={t} className="flex items-start gap-4 border-b borde-linea pb-5">
                      <span className="llave-num mt-0.5 text-bermellon" aria-hidden="true">
                        {i + 1}
                      </span>
                      <p className="max-w-[44ch]">{t}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1240px] border borde-linea p-8 md:p-14">
            <p className="rotulo text-bermellon">Visítanos</p>
            <h2 className="mt-5 max-w-[22ch] text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.05]">
              Estamos en Pasto y se puede venir a ver.
            </h2>
            <p className="mt-6 max-w-[54ch] tinta-70">
              Puedes recoger tu pedido en el taller, traer una pieza para restaurar o
              apuntarte a un taller presencial de fin de semana. Escríbenos y coordinamos.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="boton rotulo"
              >
                Escribir por WhatsApp
              </a>
              <a href="/taller" className="boton-fantasma rotulo">
                Ver talleres presenciales
              </a>
            </div>
            <p className="rotulo-sm mt-8 tinta-55">
              Dirección, horario y teléfono pendientes de confirmar
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
