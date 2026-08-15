import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Caja } from "@/components/secciones-tienda";
import { EnvioProtegido } from "@/components/secciones-taller";
import { FiguraKit } from "@/components/figuras-kit";
import { KITS, NIVELES } from "@/data/kits";

export const metadata: Metadata = {
  title: "Los 5 kits para pintar cerámica — Taller en Casa",
  description:
    "Tres kits de principiante (santos, anime y objetos para la casa), uno intermedio y uno avanzado. Figuras hechas en Pasto, pinturas, pinceles y tutoriales de quien las fabrica.",
};

export default function PaginaKits() {
  return (
    <>
      <Nav />
      <main>
        <section className="banda relative border-b borde-linea px-6 py-16 md:px-12 md:py-24">
          <div className="reticula absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1240px]">
            <p className="rotulo text-bermellon">Kits para pintar</p>
            <h1 className="mt-5 max-w-[16ch] text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.02em]">
              Cinco kits. Tres niveles.
            </h1>
            <p className="mt-7 max-w-[56ch] tinta-90">
              Los tres de principiante piden lo mismo de ti y cambian solo en el tema. El
              intermedio y el avanzado cambian en la técnica: sombra, volumen, craquelado y
              dorado. Todos traen figuras hechas en nuestro horno, no compradas a nadie.
            </p>

            <ul className="mt-10 flex flex-wrap gap-3">
              {NIVELES.map((n) => (
                <li key={n} className="rotulo border borde-linea px-4 py-3 tinta-90">
                  {n} · {KITS.filter((k) => k.nivel === n).length}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {KITS.map((kit, i) => (
          <section
            key={kit.slug}
            id={kit.slug}
            className="border-b borde-linea px-6 py-16 md:px-12 md:py-24"
          >
            <div
              className={`mx-auto grid max-w-[1240px] items-center gap-12 lg:gap-20 ${
                i % 2 === 0 ? "lg:grid-cols-[0.9fr_1.1fr]" : "lg:grid-cols-[1.1fr_0.9fr]"
              }`}
            >
              <div className={`relative border borde-linea ${i % 2 === 0 ? "" : "lg:order-2"}`}>
                <div className="reticula absolute inset-0" aria-hidden="true" />
                <svg viewBox="0 0 200 240" className="relative h-auto w-full" role="img" aria-label={`Dibujo de taller de ${kit.nombre}`}>
                  <FiguraKit clave={kit.figura} />
                </svg>
                <div className="ficha-rotulo relative">
                  <span className="rotulo-sm tinta-55">{kit.piezas}</span>
                  <span className="rotulo-sm tinta-55">Dibujo de taller</span>
                </div>
              </div>

              <div className={i % 2 === 0 ? "" : "lg:order-1"}>
                <p className="rotulo text-bermellon">
                  {kit.nivel} · {kit.tema}
                </p>
                <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.02] tracking-[-0.01em]">
                  {kit.nombre}
                </h2>
                <p className="mt-4 text-[1.25rem] leading-snug tinta-90">{kit.promesa}</p>
                <p className="mt-5 max-w-[56ch] tinta-70">{kit.descripcion}</p>

                <div className="mt-10 grid gap-10 sm:grid-cols-2">
                  <div>
                    <p className="rotulo tinta-55">Qué vas a aprender</p>
                    <ul className="mt-4 space-y-2.5">
                      {kit.tecnicas.map((t, j) => (
                        <li key={t} className="flex items-start gap-3">
                          <span className="llave-num mt-0.5 text-bermellon" aria-hidden="true">
                            {j + 1}
                          </span>
                          <span className="text-[0.9375rem] leading-[1.45] tinta-90">{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="rotulo tinta-55">Qué trae la caja</p>
                    <ul className="mt-4 space-y-2.5">
                      {kit.incluye.map((t) => (
                        <li key={t} className="flex items-start gap-3">
                          <span className="mt-2.5 h-px w-4 shrink-0 bg-bermellon" aria-hidden="true" />
                          <span className="text-[0.9375rem] leading-[1.45] tinta-90">{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-y borde-linea py-5">
                  <div>
                    <dt className="rotulo-sm tinta-55">Piezas</dt>
                    <dd className="mt-1.5 text-[0.9375rem] tinta-90">{kit.piezas}</dd>
                  </div>
                  <div>
                    <dt className="rotulo-sm tinta-55">Tiempo estimado</dt>
                    <dd className="mt-1.5 text-[0.9375rem] tinta-90">{kit.tiempo}</dd>
                  </div>
                  <div>
                    <dt className="rotulo-sm tinta-55">Precio</dt>
                    <dd className="mt-1.5 text-[0.9375rem] tinta-90">
                      {kit.precio === null ? "Pendiente de costeo" : `$ ${kit.precio.toLocaleString("es-CO")}`}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button type="button" className="boton rotulo" disabled>
                    Agregar al carrito
                  </button>
                  <a
                    href="https://wa.me/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="boton-fantasma rotulo"
                  >
                    Pedir por WhatsApp
                  </a>
                </div>
                <p className="rotulo-sm mt-4 tinta-55">
                  Carrito pendiente de precios y pasarela de pago
                </p>
              </div>
            </div>
          </section>
        ))}

        <Caja />
        <EnvioProtegido />
      </main>
      <Footer />
    </>
  );
}
