/**
 * Catálogo de kits.
 *
 * PARA EL TALLER: para cambiar un kit, editar solo este archivo. Nada de la
 * interfaz necesita tocarse.
 *
 * `precio: null` hace que la ficha muestre un marcador "PRECIO PENDIENTE".
 * Poner el número en pesos (sin puntos) cuando esté el costeo real.
 */

export type Nivel = "Principiante" | "Intermedio" | "Avanzado";
export type ClaveFigura = "santo" | "anime" | "casa" | "jarron" | "mascara";

export type Kit = {
  slug: string;
  nombre: string;
  nivel: Nivel;
  tema: string;
  promesa: string;
  descripcion: string;
  piezas: string;
  tiempo: string;
  tecnicas: string[];
  incluye: string[];
  figura: ClaveFigura;
  precio: number | null;
};

export const KITS: Kit[] = [
  {
    slug: "santos",
    nombre: "Kit Santos",
    nivel: "Principiante",
    tema: "Santos e imágenes",
    promesa: "Tu primera imagen pintada, con acabado dorado.",
    descripcion:
      "Las imágenes de siempre, hechas con nuestros moldes: una figura pequeña para empezar y una segunda para practicar el manto y el dorado. Es el kit que más se regala en la región.",
    piezas: "2 figuras · 12 y 16 cm",
    tiempo: "2 a 3 horas",
    tecnicas: ["Base plana", "Manto en dos tonos", "Filo dorado"],
    incluye: ["6 pinturas + 1 dorado", "2 pinceles", "Lija y paño", "Base de exhibición", "Guía impresa y 3 tutoriales"],
    figura: "santo",
    precio: null,
  },
  {
    slug: "anime",
    nombre: "Kit Anime",
    nivel: "Principiante",
    tema: "Anime y personajes",
    promesa: "Tu personaje favorito, pintado por ti.",
    descripcion:
      "Figuras de estilo chibi en cerámica: cabeza grande, superficies amplias y pocos detalles finos. Perfectas para aprender color plano y línea limpia sin frustrarse en el primer intento.",
    piezas: "2 figuras · 12 y 14 cm",
    tiempo: "2 a 3 horas",
    tecnicas: ["Color plano", "Línea de contorno", "Ojos y brillos"],
    incluye: ["6 pinturas vivas", "2 pinceles + 1 punta fina", "Lija y paño", "Base de exhibición", "Guía impresa y 3 tutoriales"],
    figura: "anime",
    precio: null,
  },
  {
    slug: "casa",
    nombre: "Kit Para la Casa",
    nivel: "Principiante",
    tema: "Objetos de uso diario",
    promesa: "Piezas que se usan, no que se guardan.",
    descripcion:
      "Maceta, portalápices y jabonera en bizcocho. Se pintan igual de fácil que una figura, pero terminan en la mesa del comedor o en el escritorio, no en una vitrina.",
    piezas: "3 objetos · maceta, portalápices y jabonera",
    tiempo: "3 horas",
    tecnicas: ["Color plano", "Franjas y puntos", "Sellado para uso"],
    incluye: ["6 pinturas", "2 pinceles", "Lija y paño", "Sellador de acabado", "Guía impresa y 3 tutoriales"],
    figura: "casa",
    precio: null,
  },
  {
    slug: "intermedio",
    nombre: "Kit Intermedio",
    nivel: "Intermedio",
    tema: "Volumen y sombra",
    promesa: "Que la pieza deje de verse plana.",
    descripcion:
      "Para quien ya terminó un kit de principiante. Se trabaja degradado, sombra en los pliegues y luz en los bordes: las tres cosas que separan una pieza pintada de una pieza que parece viva.",
    piezas: "2 figuras · 18 y 22 cm",
    tiempo: "4 a 5 horas",
    tecnicas: ["Degradado", "Sombra en pliegue", "Luz de borde", "Pátina suave"],
    incluye: ["8 pinturas", "4 pinceles", "Esponja de difuminado", "Lija fina y paño", "Guía impresa y 5 tutoriales"],
    figura: "jarron",
    precio: null,
  },
  {
    slug: "avanzado",
    nombre: "Kit Avanzado",
    nivel: "Avanzado",
    tema: "Acabados de taller",
    promesa: "Las técnicas que usamos nosotros.",
    descripcion:
      "Craquelado, pátina envejecida y pan de oro sobre una pieza grande. Es el kit que enseña lo que normalmente solo se aprende en el taller, y el paso previo a encargar o restaurar.",
    piezas: "1 pieza grande · 30 cm",
    tiempo: "6 a 8 horas, en dos sesiones",
    tecnicas: ["Craquelado", "Pátina envejecida", "Pan de oro", "Sellado final"],
    incluye: ["10 pinturas", "5 pinceles", "Medio de craquelado", "Pan de oro y adhesivo", "Guía impresa y 7 tutoriales"],
    figura: "mascara",
    precio: null,
  },
];

export const NIVELES: Nivel[] = ["Principiante", "Intermedio", "Avanzado"];
