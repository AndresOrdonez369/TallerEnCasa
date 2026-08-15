"use client";

import { useMemo, useState } from "react";
import { CATEGORIAS, PIEZAS, type CategoriaPieza } from "@/data/piezas";
import { FichaPieza } from "./secciones-tienda";

type Tamano = "Todos" | "Hasta 30 cm" | "30 a 45 cm" | "Más de 45 cm";
const TAMANOS: Tamano[] = ["Todos", "Hasta 30 cm", "30 a 45 cm", "Más de 45 cm"];

export function CatalogoPiezas() {
  const [categoria, setCategoria] = useState<CategoriaPieza | "Todas">("Todas");
  const [tamano, setTamano] = useState<Tamano>("Todos");

  const visibles = useMemo(
    () =>
      PIEZAS.filter((p) => {
        const okCat = categoria === "Todas" || p.categoria === categoria;
        const okTam =
          tamano === "Todos" ||
          (tamano === "Hasta 30 cm" && p.alturaCm <= 30) ||
          (tamano === "30 a 45 cm" && p.alturaCm > 30 && p.alturaCm <= 45) ||
          (tamano === "Más de 45 cm" && p.alturaCm > 45);
        return okCat && okTam;
      }),
    [categoria, tamano],
  );

  return (
    <div>
      <div className="flex flex-col gap-6 border-y borde-linea py-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rotulo-sm w-24 shrink-0 tinta-55">Categoría</span>
          {(["Todas", ...CATEGORIAS] as const).map((c) => (
            <button
              key={c}
              type="button"
              className="llave-chip rotulo"
              aria-pressed={categoria === c}
              onClick={() => setCategoria(c)}
            >
              <span className="llave" aria-hidden="true" />
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rotulo-sm w-24 shrink-0 tinta-55">Tamaño</span>
          {TAMANOS.map((t) => (
            <button
              key={t}
              type="button"
              className="llave-chip rotulo"
              aria-pressed={tamano === t}
              onClick={() => setTamano(t)}
            >
              <span className="llave" aria-hidden="true" />
              {t}
            </button>
          ))}
        </div>
      </div>

      <p className="rotulo-sm mt-6 tinta-55" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? "pieza" : "piezas"}
      </p>

      {visibles.length === 0 ? (
        <div className="mt-8 border borde-linea p-10 text-center">
          <p className="text-[1.0625rem] font-semibold">Todavía no hay piezas con ese filtro.</p>
          <p className="mx-auto mt-3 max-w-[46ch] text-[0.9375rem] leading-[1.45] tinta-70">
            El catálogo está creciendo. Si tienes algo en mente, mándanos una foto de
            referencia y lo cotizamos igual.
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
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibles.map((p) => (
            <FichaPieza key={p.slug} pieza={p} />
          ))}
        </div>
      )}
    </div>
  );
}
