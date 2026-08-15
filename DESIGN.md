---
name: Taller en Casa
description: El plano de taller de una pieza de cerámica hecha en Pasto.
colors:
  celadon: "#E3E9DD"
  celadon-hondo: "#D2DBC9"
  prusia: "#0A3140"
  prusia-honda: "#06222E"
  yeso: "#F4F0E6"
  yeso-sombra: "#D9D2C0"
  bermellon: "#D93B1E"
  grafito: "#1A201C"
  trazo: "#8B9A87"
  trazo-inv: "#5E8DA8"
  esmalte-verde: "#1B7A5C"
  esmalte-ocre: "#D69A24"
  esmalte-vino: "#8E2F4C"
  esmalte-turquesa: "#2590A6"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 9vw, 6.5rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Archivo, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Archivo, Arial Narrow, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "normal"
  body:
    fontFamily: "Archivo, Arial Narrow, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  body-nota:
    fontFamily: "Archivo, Arial Narrow, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "normal"
  label:
    fontFamily: "Azeret Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.14em"
  label-cota:
    fontFamily: "Azeret Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.16em"
rounded:
  none: "0px"
  llave: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.bermellon}"
    textColor: "{colors.yeso}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "18px 32px"
  button-primary-hover:
    backgroundColor: "{colors.yeso}"
    textColor: "{colors.bermellon}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.yeso}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "18px 32px"
  chip-selector:
    backgroundColor: "transparent"
    textColor: "{colors.yeso}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "48px"
  chip-selector-active:
    backgroundColor: "{colors.yeso}"
    textColor: "{colors.prusia}"
  card-lamina:
    backgroundColor: "{colors.yeso}"
    textColor: "{colors.grafito}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.yeso}"
    rounded: "{rounded.none}"
    padding: "14px 0px"
    height: "52px"
---

# Design System: Taller en Casa

## Overview

**Creative North Star: "El plano del taller"**

El sistema toma su mundo del **molde de vaciado y su dibujo técnico**: un molde de yeso de dos partes con su línea de junta, sus llaves de registro circulares, su corte de sección rayado a 45° y su rótulo numerado en la esquina. No es una referencia decorativa: es la gramática completa de la interfaz. El molde es el objeto que prueba la única afirmación que este negocio puede hacer y nadie más puede copiar —*aquí se fabrica, no se revende*— y su dibujo técnico es, casualmente, la mejor forma que existe de explicar qué trae una caja: un despiece con números y líneas de referencia.

El campo por defecto es **celadón**: el verde pálido del esmalte cerámico más antiguo que existe, usado aquí como papel de taller. Es un color amable de mirar durante mucho rato —que es exactamente lo que un catálogo largo exige— y no es ni el crema artesanal ni el blanco de galería. Sobre ese papel se dibuja en **grafito** y se anota en **trazo**, un verde grisáceo de lápiz.

El **azul de Prusia** deja de ser el fondo del sitio y pasa a ser un **recurso de puntuación**: bandas completas, saturadas y oscuras que aparecen tres o cuatro veces en una página larga —la apertura, el pesebre, el taller— y le dan al recorrido respiración y jerarquía. Una banda azul significa *aquí párate a mirar*. El **bermellón** aparece poco y siempre significa lo mismo: aquí algo se separa, se acciona o está activo.

Se rechazan explícitamente dos lugares comunes: la página artesanal de fondo crema con serif elegante y acento terracota, y la galería blanca minimalista. Ninguna de las dos distingue a un fabricante de un revendedor. El sistema es plano, dibujado y anotado, no fotográfico-atmosférico: la foto entra recortada dentro de una silueta o dentro de una lámina, nunca como fondo difuminado bajo texto.

**Key Characteristics:**
- Campo azul de Prusia saturado que ocupa la pantalla completa, no un acento
- Láminas de yeso planas como único portador de texto denso
- Bermellón exclusivo para junta, acción y estado activo
- Cero radio, cero sombra, cero degradado
- Anotación numerada con línea de referencia como recurso explicativo principal
- Rótulo de plano en la esquina de toda pieza catalogada
- Rayado a 45° para significar corte, interior o no disponible

## Colors

Paleta de tres cuerpos —tinta, yeso y marca de junta— más una línea de plano para la retícula.

### Primary
- **Celadón** (`#E3E9DD`): el papel. Fondo por defecto de toda la aplicación y de la mayoría de secciones. Verde pálido de esmalte: cómodo de leer durante mucho rato, y ni crema ni blanco.
- **Celadón hondo** (`#D2DBC9`): superficies secundarias sobre el papel —tarjetas, celdas de tabla, campos deshabilitados— y relleno del rayado de sección sobre fondo claro.
- **Azul de Prusia** (`#0A3140`): las bandas. Secciones completas de exhibición que puntúan el recorrido: apertura, pesebre, el taller. Nunca un bloque pequeño ni una tarjeta suelta.
- **Prusia honda** (`#06222E`): footer y barras de asentamiento dentro de una banda.

### Secondary
- **Bermellón de junta** (`#E0361B`): la línea de junta del molde. Botón primario, subrayado de estado activo, marca de "aquí se abre", numeración del paso activo, y el sello de la Garantía Cero Riesgo. Nunca como fondo de una región grande, nunca decorativo.

### Tertiary — los esmaltes
Cuatro colores de esmalte cerámico: **verde de cobre** (`#1B7A5C`), **ocre de horno** (`#D69A24`), **vino** (`#8E2F4C`) y **turquesa** (`#2590A6`). No son colores de interfaz: son el color del producto. Viven exclusivamente dentro de una pieza —dibujada o fotografiada— y son lo que convierte una lámina técnica austera en una obra: el plano es sobrio para que la pieza sea lo único que canta.

### Neutral
- **Yeso** (`#F4F0E6`): color de la lámina destacada y de todo texto sobre banda azul. Es el color del molde real: hueso mate, ligeramente cálido, nunca blanco puro.
- **Sombra de yeso** (`#D9D2C0`): divisores dentro de la lámina y bordes de campo de formulario sobre lámina.
- **Grafito** (`#1A201C`): texto sobre papel celadón y sobre lámina de yeso. Nunca negro puro; lleva una gota de verde para pertenecer al papel.
- **Trazo** (`#8B9A87`): retícula, líneas de referencia y cotas **sobre celadón**. Verde grisáceo de lápiz.
- **Trazo invertido** (`#5E8DA8`): los mismos usos **dentro de una banda azul**. Elegir uno u otro según el fondo es obligatorio; una línea de trazo sobre azul es invisible y al revés también.

### Named Rules

**La Regla de la Junta.** El bermellón marca únicamente donde algo **se separa, se acciona o está activo**. Nunca rellena una región grande, nunca es fondo de sección, nunca decora. Si ocupa más del 5% de una pantalla, se está usando mal.

**La Regla de la Banda.** El azul de Prusia solo existe como **sección completa de borde a borde**, nunca como tarjeta, botón, recuadro ni bloque pequeño. Una página larga admite tres o cuatro bandas y ni una más: si el azul deja de ser excepcional, deja de significar *párate a mirar*. Entre dos bandas debe haber siempre al menos dos secciones de papel.

**La Regla del Contraste Invertido.** Dentro de una banda azul, todo se invierte de golpe: texto en yeso, líneas en trazo invertido, botón fantasma con borde yeso. Ningún elemento puede quedar con los colores del papel dentro de una banda ni al revés.

**La Regla del Esmalte.** Los cuatro colores de esmalte **solo existen dentro de una pieza**: figura dibujada, fotografía de producto, muestra de color. Nunca en un botón, un fondo de sección, un borde, un icono ni un texto de interfaz. El día que un esmalte pinte un control, el sistema pierde su tensión: la interfaz es el plano, la pieza es la obra.

**La Regla de la Pieza que Canta.** Cada pantalla tiene **una sola** pieza a plena escala y a pleno color; todo lo demás es plano, cota y anotación. Si dos piezas compiten por la atención en el mismo viewport, se reduce una a contorno.

**La Regla del Blanco Prohibido.** No existe `#FFFFFF` ni `#000000` en este sistema. El blanco es yeso; el negro es grafito.

## Typography

**Display Font:** Archivo (con Arial Narrow, system-ui de reserva)
**Body Font:** Archivo
**Label/Mono Font:** Azeret Mono (con ui-monospace de reserva)

**Character:** Archivo es una grotesca industrial de rasgos rectos y aperturas cerradas, la letra de la rotulación técnica y la señalética de taller; aguanta tamaños enormes sin volverse elegante ni "de marca de lujo". Azeret Mono aporta la voz del anotador: cifras, códigos, cotas y etiquetas en versalitas espaciadas. Juntas suenan a plano firmado, no a folleto.

### Hierarchy
- **Display** (700, `clamp(2.75rem, 9vw, 6.5rem)`, 0.92): título de dos palabras del primer viewport y aperturas de sección. Siempre en dos líneas como máximo.
- **Headline** (700, `clamp(1.75rem, 4vw, 3rem)`, 1.02): títulos de sección y de ficha de producto.
- **Title** (600, `1.25rem`, 1.25): títulos de bloque, nombres de producto en tarjeta.
- **Body** (400, `1.0625rem`, 1.6): texto corrido. Máximo 68 caracteres por línea. **Nunca por debajo de 17 px** — el público incluye compradores de más de 50 años en móvil.
- **Body nota** (400, `0.9375rem`, 1.45): segunda línea de un ítem anotado, enlaces de pie y aclaraciones subordinadas a un texto de cuerpo. Nunca para el texto principal de una sección.
- **Label** (Azeret Mono 500, `0.75rem`, `0.14em`, MAYÚSCULAS): etiquetas de anotación, campos del rótulo, cotas, números de paso, texto de botón.
- **Label cota** (Azeret Mono 500, `0.6875rem`, `0.16em`, MAYÚSCULAS): el escalón menor del rótulo — franjas de pie de lámina, cotas dentro de un dibujo y créditos de plano. Es el único tamaño del sistema por debajo de 0.75rem, y solo lo puede usar la voz del plano; el texto que el visitante debe leer nunca baja de 17 px.

### Named Rules

**La Regla del Rótulo.** Las mayúsculas espaciadas de Azeret Mono son la voz del plano: etiquetas, cifras, códigos y botones. Nunca se usan para una frase que el visitante deba leer como oración; si tiene verbo y más de cinco palabras, va en Archivo.

**La Regla de las Dos Palabras.** El título principal de una página se compone de una palabra fija y una variable ("Taller **en casa**", "Taller **por encargo**"). La primera nunca cambia; la segunda nombra lo que el visitante está mirando.

## Layout

El sitio se compone como una **lámina de dibujo**: un marco de 1 px en trazo de plano, separado 16 px del borde en móvil y 24 px en escritorio, contiene todo el contenido. Dentro del campo azul corre una retícula visible de líneas verticales cada 96 px (escritorio) y 64 px (móvil), al 12% de opacidad — se percibe como papel milimetrado, no como decoración.

Ancho de contenedor: 1240 px máximo, con canal de 24 px en móvil y 48 px en escritorio. Retícula de 12 columnas en escritorio, 4 en móvil.

Ritmo de espacio: escala de 4/8/16/24/40/64/96 px. **Siempre más aire encima de un título que debajo** (típicamente 64 px arriba, 24 px abajo). Una sección densa se paga con una sección de respiro: nunca tres bloques densos seguidos.

Comportamiento responsivo: las composiciones se **reequilibran antes de encogerse**. La silueta central conserva su posición y su papel dominante en todos los anchos; lo que cambia es cuánto entorno la rodea. Las láminas de yeso pasan de dos columnas a una a los 768 px. La retícula del campo nunca desaparece.

Objetivos táctiles mínimos de 48 px de alto en todo el sitio, y de 48 px también en el flujo de cotización, donde el público es de mayor edad.

## Elevation & Depth

**Este sistema no usa sombras.** Ni una. La profundidad se construye con tres recursos del dibujo técnico:

1. **Superposición de láminas**: una lámina de yeso sobre el campo azul ya es una capa; el borde definido hace todo el trabajo que haría una sombra.
2. **Rayado de sección a 45°**: significa material cortado, interior expuesto, o no disponible. Es la única "textura" del sistema.
3. **Jerarquía de trazo**: línea de 2 px para contorno de pieza, 1 px para cota y referencia, 0.5 px para retícula. El peso de la línea comunica cercanía, no el desenfoque.

### Named Rules

**La Regla del Plano.** Cero `box-shadow`, cero `filter: blur`, cero degradado en superficies de interfaz. Si un elemento necesita destacarse, se le da borde, cambio de campo o marca de junta — no elevación falsa.

## Shapes

**Radio cero en todo.** Botones, láminas, campos, tarjetas e imágenes son rectangulares y de esquina viva. Un molde de yeso no tiene esquinas redondeadas.

La única forma redonda del sistema es la **llave de registro**: el círculo perfecto que en un molde real hace coincidir las dos mitades. Se usa para viñetas numeradas de anotación, marcas de paso en un flujo, indicadores de selección y puntos de referencia sobre una imagen. Diámetro 24 px (anotación) o 32 px (paso de flujo), borde de 1.5 px, sin relleno hasta que está activo.

Silueta recurrente: el **contorno de molde**, una forma cerrada con una línea de junta vertical que la parte por la mitad. Es el marco del primer viewport, el recorte de las imágenes destacadas y el logotipo de reserva mientras no exista logo definitivo.

## Components

### Buttons
- **Shape:** rectángulo de esquina viva (radio 0), sin borde en el primario.
- **Primary:** fondo bermellón, texto yeso en Azeret Mono mayúsculas espaciadas, relleno `18px 32px`. Lleva una marca de junta: una línea vertical de 1 px en yeso a 12 px del borde izquierdo.
- **Hover / Focus:** el primario **invierte** (fondo yeso, texto bermellón) en 150 ms lineales. El foco visible es un contorno de 2 px en yeso separado 3 px, nunca un halo difuso.
- **Ghost:** transparente con borde de 1 px en yeso, texto yeso. Al pasar el cursor, el borde se vuelve bermellón. Es el nivel de "Pedir por WhatsApp": secundario en peso, nunca escondido.

### Chips (selectores de nivel y temática)
- **Style:** rectángulo transparente con borde de 1 px en trazo de plano, texto en etiqueta, alto 48 px, con una llave de registro de 12 px a la izquierda.
- **State:** al seleccionarse, el fondo pasa a yeso, el texto a Prusia y la llave se rellena de bermellón. **Nunca se usa `<select>` nativo para nivel o temática.**

### Cards / Containers
- **Corner Style:** radio 0.
- **Background:** lámina de yeso para contenido de lectura; campo Prusia con borde de trazo de 1 px para tarjetas de catálogo sobre el campo.
- **Shadow Strategy:** ninguna (ver Elevation & Depth).
- **Border:** 1 px trazo de plano sobre azul; 1 px sombra de yeso dentro de la lámina.
- **Internal Padding:** 24 px móvil, 40 px escritorio.
- Toda tarjeta de producto o de pieza lleva **rótulo** en su esquina inferior: una franja dividida con `NOMBRE · ESCALA · HORNEADA Nº`, en etiqueta.

### Inputs / Fields
- **Style:** sin caja. Línea inferior de 1 px en sombra de yeso, campo transparente, etiqueta encima en Azeret Mono mayúsculas. Alto 52 px.
- **Focus:** la línea inferior pasa a bermellón y engorda a 2 px. Sin halo.
- **Error:** la línea se vuelve bermellón discontinua y el mensaje aparece bajo el campo en etiqueta bermellón. **Disabled:** el campo se raya a 45° con sombra de yeso.

### Navigation
- Barra superior sobre campo Prusia, con línea inferior de 1 px en trazo. Enlaces en etiqueta (Azeret Mono mayúsculas espaciadas). El activo lleva una junta bermellón de 2 px debajo. En móvil, la barra se reduce a marca + carrito + menú, y el menú abre a pantalla completa sobre el campo con los enlaces en Display.
- El botón de WhatsApp es persistente, en ghost, y nunca es un círculo verde flotante de plantilla: es un rectángulo con etiqueta.

### Anotación numerada (componente firma)
El recurso explicativo central del sistema. Sobre una imagen o una silueta se colocan **llaves de registro numeradas** unidas por una línea de referencia de 1 px en trazo hasta su etiqueta. Se usa en el despiece de la caja, en el flujo de cotización y en la explicación del embalaje. Las líneas se dibujan de entrada (`stroke-dashoffset`) en secuencia, 80 ms entre una y otra. En móvil, las etiquetas bajan a una lista numerada bajo la imagen sin perder la correspondencia de número.

### Motion
Movimiento mecánico, nunca elástico. Curva única `cubic-bezier(0.2, 0, 0, 1)`, duraciones de 150 ms (estado), 300 ms (entrada de trazo), 400 ms (disolvencia de escena dentro de la silueta). Cero rebote, cero escalado con sobre-impulso. Todo respeta `prefers-reduced-motion`, y con él las líneas aparecen ya dibujadas.

## Do's and Don'ts

### Do:
- **Do** usar el azul de Prusia (`#06263F`) como fondo por defecto de pantalla completa, y las láminas de yeso para todo texto largo.
- **Do** acompañar toda pieza de cerámica mostrada sola con una referencia de escala: silueta de mano o línea de cota. Una figura sin escala es una pregunta sin responder.
- **Do** explicar contenido, embalaje y proceso con anotación numerada y línea de referencia, no con listas de viñetas genéricas.
- **Do** poner rótulo de plano (`NOMBRE · ESCALA · HORNEADA Nº`) en toda tarjeta de producto o pieza.
- **Do** mantener el radio en 0 y usar el círculo solo como llave de registro.
- **Do** mantener el cuerpo de texto en 17 px o más y los objetivos táctiles en 48 px o más.
- **Do** usar el rayado a 45° para significar corte, interior o agotado.

### Don't:
- **Don't** usar sombras, degradados, desenfoques ni vidrio esmerilado en ningún elemento de interfaz.
- **Don't** rellenar regiones grandes con bermellón ni usarlo como color decorativo; marca junta, acción o estado activo.
- **Don't** usar `#FFFFFF` ni `#000000`.
- **Don't** poner fotografía como fondo difuminado bajo texto: la foto entra recortada en una silueta o dentro de una lámina, con borde definido.
- **Don't** usar tipografía serif en ningún lugar del sistema.
- **Don't** usar `<select>` nativos, insignias genéricas de confianza, ni el botón circular verde de WhatsApp de plantilla.
- **Don't** introducir componentes de biblioteca con su estilo de fábrica: todo control se redibuja en el vocabulario del plano.
