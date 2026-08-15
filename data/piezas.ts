/**
 * Catálogo de piezas a pedido.
 *
 * ── CÓMO AGREGAR UNA PIEZA (sin tocar nada más) ──────────────────────────
 * 1. Poner la foto en  public/piezas/  con un nombre sin espacios ni tildes,
 *    por ejemplo  virgen-manto-azul.jpg
 * 2. Copiar un bloque de abajo, pegarlo al final de la lista y cambiar los
 *    datos. `foto` es la ruta desde public, así:  "/piezas/virgen-manto-azul.jpg"
 * 3. Guardar. La pieza aparece sola en la galería y en el buscador por
 *    categoría y tamaño.
 *
 * Mientras `foto` sea null, la ficha muestra la silueta dibujada del taller y
 * queda marcada como pendiente de fotografía. No pasa nada si se sube a medias.
 *
 * Categorías válidas: "Religiosa" | "Animales" | "Decoración" | "Hogar" |
 *                     "Personajes" | "Pesebre"
 */

export type CategoriaPieza =
  | "Religiosa"
  | "Animales"
  | "Decoración"
  | "Hogar"
  | "Personajes"
  | "Pesebre";

export type Acabado = "Bizcocho" | "Pintada" | "Pintada con dorado";

export type Pieza = {
  slug: string;
  nombre: string;
  categoria: CategoriaPieza;
  alturaCm: number;
  acabado: Acabado;
  nota?: string;
  foto: string | null;
};

export const PIEZAS: Pieza[] = [
  {
    slug: "virgen-manto",
    nombre: "Virgen con manto",
    categoria: "Religiosa",
    alturaCm: 40,
    acabado: "Pintada con dorado",
    nota: "Se hace también en 25 y 60 cm.",
    foto: null,
  },
  {
    slug: "sagrado-corazon",
    nombre: "Sagrado Corazón",
    categoria: "Religiosa",
    alturaCm: 35,
    acabado: "Pintada",
    foto: null,
  },
  {
    slug: "buho-grande",
    nombre: "Búho grande",
    categoria: "Animales",
    alturaCm: 30,
    acabado: "Pintada",
    foto: null,
  },
  {
    slug: "gato-sentado",
    nombre: "Gato sentado",
    categoria: "Animales",
    alturaCm: 50,
    acabado: "Pintada",
    nota: "La pieza de mayor rotación en decoración.",
    foto: null,
  },
  {
    slug: "matera-alta",
    nombre: "Matera alta",
    categoria: "Hogar",
    alturaCm: 45,
    acabado: "Pintada",
    foto: null,
  },
  {
    slug: "jarron-decorado",
    nombre: "Jarrón decorado",
    categoria: "Decoración",
    alturaCm: 38,
    acabado: "Pintada con dorado",
    foto: null,
  },
  {
    slug: "pesebre-completo",
    nombre: "Pesebre completo",
    categoria: "Pesebre",
    alturaCm: 25,
    acabado: "Pintada",
    nota: "Altura de la figura mayor. Disponible en tres tamaños.",
    foto: null,
  },
  {
    slug: "figura-personalizada",
    nombre: "Figura por encargo",
    categoria: "Personajes",
    alturaCm: 30,
    acabado: "Pintada",
    nota: "A partir de una foto de referencia tuya.",
    foto: null,
  },
];

export const CATEGORIAS: CategoriaPieza[] = [
  "Religiosa",
  "Animales",
  "Decoración",
  "Hogar",
  "Personajes",
  "Pesebre",
];
