import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { CatalogoPiezas } from "@/components/catalogo-piezas";
import { EnvioProtegido } from "@/components/secciones-taller";

export const metadata: Metadata = {
  title: "Piezas a pedido — catálogo del taller | Taller en Casa",
  description:
    "Figuras religiosas, animales, decoración y objetos de hogar en cerámica, hechos en Pasto. En bizcocho o pintados a mano, en el tamaño que necesites.",
};

const COMO_FUNCIONA = [
  { n: 1, t: "Escoges una pieza del catálogo o mandas tu foto de referencia." },
  { n: 2, t: "Nos dices el tamaño y si la quieres en bizcocho o pintada." },
  { n: 3, t: "Te damos precio y fecha antes de empezar." },
];

export default function PaginaPiezas() {
  return (
    <>
      <Nav />
      <main>
        <section className="banda relative border-b borde-linea px-6 py-16 md:px-12 md:py-24">
          <div className="reticula absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <p className="rotulo text-bermellon">Piezas a pedido</p>
              <h1 className="mt-5 max-w-[18ch] text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.02em]">
                El catálogo del taller.
              </h1>
              <p className="mt-7 max-w-[54ch] tinta-90">
                Todo lo que ves aquí sale de un molde nuestro. Se hace en el tamaño que
                necesites, en bizcocho para que lo pintes tú o pintado a mano por nosotros.
                Lo que no está en la lista también se puede: mándanos la foto.
              </p>
            </div>

            <ul className="space-y-5 self-end">
              {COMO_FUNCIONA.map((c) => (
                <li key={c.n} className="flex items-start gap-4">
                  <span className="llave-num mt-0.5" aria-hidden="true">
                    {c.n}
                  </span>
                  <p className="max-w-[40ch] tinta-90">{c.t}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b borde-linea px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1240px]">
            <CatalogoPiezas />

            <div className="mt-16 flex flex-col items-start gap-6 border-t borde-linea pt-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[54ch] tinta-70">
                El catálogo crece cada semana. Las piezas que todavía se ven como silueta
                están hechas y disponibles: lo que falta es la fotografía.
              </p>
              <a href="/piezas/cotizar" className="boton rotulo shrink-0">
                Pedir cotización
              </a>
            </div>
          </div>
        </section>

        <EnvioProtegido />
      </main>
      <Footer />
    </>
  );
}
