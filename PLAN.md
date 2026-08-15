# Plan maestro — Taller de cerámica de Pasto → e-commerce

Estado: **planificación aprobada para enriquecer, ejecución no iniciada.**
Base de verdad del producto: [PRODUCT.md](PRODUCT.md).
Decisiones confirmadas por el dueño: Next.js + Wompi (código propio) · operación diaria a cargo de la familia (poco manejo técnico) · único activo listo hoy = fotos de producto usables · presupuesto bajo, ventana de 4-8 semanas.

Cifras de dinero marcadas como `[HIPÓTESIS]` son marcadores de posición para estructurar la decisión. **Ninguna debe publicarse hasta reemplazarla con costos reales.** No hay testimonios, seguidores, ni ventas históricas que citar: todo lo que se publique debe ser verificable hoy.

---

# SECCIÓN 1 · Estrategia de negocio y estructuración de ofertas

> **Agentes:** ♟️ Business Strategist · 🧲 Offer & Lead Gen Strategist

## 1.1 Matriz de priorización de producto

> **♟️ Business Strategist**

Cinco criterios, ponderados según lo que realmente mata un e-commerce de cerámica en Colombia. Escala 1-5 (5 = mejor para el negocio).

| Línea | Margen ×30% | Facilidad operativa ×25% | Demanda/volumen ×20% | Resistencia a rotura ×15% | Ticket ×10% | **Total** |
|---|---|---|---|---|---|---|
| **Restauración de piezas** | 5 | 3 | 3 | 5 | 5 | **4.10** |
| **Kit DIY "Taller en Casa"** | 5 | 4 | 4 | 4 | 3 | **4.30** |
| **Pesebres navideños** | 5 | 2 | 5 | 2 | 5 | **3.80** |
| **Talleres presenciales en Pasto** | 5 | 3 | 3 | 5 | 4 | **4.00** |
| **Insumos (pinceles, pinturas, lijas)** | 3 | 5 | 3 | 5 | 1 | **3.60** |
| **Cursos digitales** | 5 | 2 | 2 | 5 | 3 | **3.45** |
| **Figuras en bizcocho sueltas** | 3 | 4 | 4 | 3 | 2 | **3.35** |
| **Figuras grandes pintadas por encargo** | 5 | 1 | 2 | 1 | 5 | **2.90** |

**Lectura de la matriz — qué entra al MVP y por qué:**

- **Kit DIY = producto ancla.** Es el único que sube margen sobre materia prima propia, viaja relativamente bien y se puede fabricar por lotes idénticos. Es lo que carga la pauta.
- **Restauración = la línea más rentable por hora y la mejor constructora de confianza.** Cero inventario, cero flete de salida en Pasto, ticket alto y competencia casi nula: casi nadie sabe hacerlo. Su límite no es la demanda sino las horas del maestro. Estratégicamente vale más que su facturación: **es la prueba pública de que aquí se sabe de cerámica de verdad**, y esa prueba vende kits. Va por cotización, nunca por checkout.
- **Pesebres = el pico de facturación del año.** La demanda existe y el negocio ya la conoce. Su problema no es vender, es producir a tiempo y despachar sin rotura: son varias piezas por conjunto y todas frágiles. Decisión: **preventa con fecha de cierre**, producción por lote y despacho concentrado, no venta continua.
- **Talleres presenciales = validación de Fase 1 con margen casi puro.** Sin flete, sin rotura, cobro por adelantado. La forma más barata de probar si el mercado local paga por la experiencia antes de imprimir cajas.
- **Insumos = motor de recompra, no de adquisición.** Ticket bajo, cero rotura, flete barato. Su función es la segunda, tercera y cuarta compra.
- **Cursos digitales = Fase 3.** Margen espectacular, pero exigen producir contenido antes de tener audiencia.
- **Figuras grandes por encargo = alto valor, alta fricción.** El ticket más grande, la peor operación. **Nunca en el carrito**: cotización, y en Fase 1 solo con entrega propia en Pasto.

**Las cuatro líneas se refuerzan entre sí — este es el argumento del negocio:**

```
RESTAURACIÓN  →  demuestra el oficio     →  da autoridad al KIT y a los CURSOS
KIT           →  crea el hábito           →  crea compradores de INSUMOS
PESEBRE       →  concentra facturación    →  financia el año siguiente
ENCARGO       →  ticket alto              →  llega de clientes que ya confían
```

**Portafolio MVP — techo duro de 8 SKUs.** Con la familia operando sin experiencia técnica, cada SKU adicional es riesgo de error de despacho.

| # | SKU | Rol en el portafolio |
|---|---|---|
| 1 | Kit Taller en Casa · Nº1 Iniciación | Producto de entrada, el que carga toda la pauta |
| 2 | Kit Taller en Casa · Nº2 Temática (navideño / animales / Carnaval) | Rotación estacional y segunda compra |
| 3 | Kit Dúo (para hacer en pareja / dos niños) | Sube ticket sin nuevo desarrollo |
| 4 | Recarga de figuras en bizcocho (pack ×5) | Recompra |
| 5 | Recarga de pinturas (set ×6) | Recompra |
| 6 | Set de pinceles (3 calibres) | Recompra + venta cruzada |
| 7 | Cupo de taller presencial en Pasto | Validación local, margen puro |
| 8 | Pieza grande por encargo *(cotización, no checkout)* | Ticket alto |
| 9 | **Restauración de piezas** *(cotización, no checkout)* | Autoridad + margen por hora |
| 10 | **Pesebre navideño** *(preventa estacional, sep–dic)* | Pico de facturación anual |

Los dos últimos no rompen el techo operativo: no son inventario permanente. La restauración es agenda del maestro y el pesebre es una campaña con fecha de apertura y de cierre.

### Pesebres: cómo se vende sin ahogar el taller

Estructura de **preventa por lotes**, no de tienda abierta:

| | |
|---|---|
| **Apertura** | Primera semana de septiembre |
| **Cierre de pedidos** | Fecha fija y publicada (p. ej. 15 de noviembre), o antes si se agota el cupo |
| **Cupo** | Número máximo de conjuntos que el horno alcanza a producir. Se publica y se descuenta en vivo |
| **Formato** | Conjuntos escalonados: **Básico** (Sagrada Familia, 3 piezas) · **Completo** (+ buey, mula, pastor, estrella) · **Grande** (+ Reyes Magos) |
| **Recurrencia** | Cada conjunto está diseñado para **ampliarse el año siguiente**: quien compra el Básico este año compra las piezas que le faltan el próximo. Es una suscripción anual disfrazada de tradición |
| **Pago** | Opción de separar con abono y pagar el saldo antes del despacho |
| **Despacho** | Concentrado en una ventana, con fecha de entrega garantizada antes del 8 de diciembre |

La escasez aquí es **real y verificable** (el horno tiene una capacidad), así que se puede comunicar sin mentir. Esa es la diferencia entre urgencia legítima y contador falso.

### Restauración: cómo se vende sin volverse un taller de reparaciones

La restauración se cotiza siempre, nunca se tarifa. Flujo: fotos del daño por el formulario o WhatsApp → diagnóstico y rango de precio en 48 h → aprobación → entrega o recogida en Pasto. Fase 1 solo local: **no se reciben piezas rotas por transportadora**, porque el riesgo de agravar el daño es del taller.

Tres reglas que la mantienen rentable:
1. **Mínimo de cotización**: por debajo de cierto valor no se acepta el trabajo; la hora del maestro es el recurso escaso del negocio.
2. **Se dice que no.** Piezas irrecuperables o de valor patrimonial que exijan criterio de conservación profesional se rechazan por escrito. Decir que no protege la reputación.
3. **Cada restauración es contenido.** Fotos de antes, durante y después, con permiso del dueño. Es el material que más comparte la gente y el que prueba el oficio.

## 1.2 Diseño de oferta irresistible — Starter Kit

> **🧲 Offer & Lead Gen Strategist**

La oferta se construye sobre las cuatro palancas de la ecuación de valor: **subir** el resultado soñado y la probabilidad percibida de lograrlo, **bajar** el tiempo hasta el resultado y el esfuerzo/sacrificio.

**Nombre de producto:** *Taller en Casa — Kit Nº1*
**Promesa de una línea:** *Tu primera pieza de cerámica pintada, terminada esta tarde.*

**Contenido de la caja (físico + digital):**

| Elemento | Función en la oferta |
|---|---|
| 2 figuras en bizcocho — una fácil, una "reto" | Garantiza una victoria rápida y deja motivo para volver |
| 6 pinturas en frascos, colores base + 1 metálico | El metálico es lo que hace que la foto del resultado se vea bien |
| 2 pinceles: uno de fondo, uno de detalle | Elimina la excusa "no tengo con qué" |
| Lija fina + paño | Preparación de la pieza; detalle de oficio que nadie más incluye |
| Base o plato de exhibición | Convierte el resultado en objeto de casa, no en manualidad de nevera |
| Guía impresa a 6 pasos, con fotos | Baja el esfuerzo percibido antes de abrir la pintura |
| QR a 3 videotutoriales (5-8 min c/u) | Sube la probabilidad percibida de lograrlo; es el componente digital |
| Etiqueta escrita a mano con el número de horneada | Prueba de fabricación propia, imposible de imitar por un revendedor |
| Tarjeta de recarga con descuento a 30 días | Semilla del upsell (1.3) |

**El gancho de venta (orden exacto en que debe leerse):**

1. *"Hacemos las figuras nosotros, en Pasto, desde hace 40 años."* — separa de la reventa importada.
2. *"Todo lo necesario en una caja: nada más que comprar."* — elimina el esfuerzo.
3. *"Terminas tu primera pieza en una tarde, guiado en video por quien la fabricó."* — tiempo + probabilidad.
4. *"Empacamos pieza por pieza, te mostramos la foto antes de cerrar la caja y va asegurado."* — Envío Protegido (Sección 4.3), el desactivador del miedo #1.

**Empaque con presupuesto bajo** (la caja es el 60% de la percepción de valor):

- Caja de cartón corrugado + **nido troquelado con celda individual por figura** (no relleno suelto).
- Envoltura de papel kraft por pieza + burbuja solo en la celda.
- Banda de papel impresa a un color con el nombre y el sello "Hecho en Pasto" — evita el costo de caja impresa a full color.
- Sticker circular firmado a mano cerrando la banda: el gesto artesanal más barato que existe.

**Pricing percibido — modelo de anclaje** `[HIPÓTESIS: reemplazar con costos reales antes de publicar]`

La PDP debe mostrar el desglose de lo que costaría comprar cada componente por separado, y el precio del kit debajo. Estructura:

```
Si lo compras por partes:
  2 figuras en bizcocho .......... $ [__]
  6 pinturas ..................... $ [__]
  2 pinceles ..................... $ [__]
  Guía + 3 tutoriales ............ $ [__]
  --------------------------------------
  Total por partes ............... $ [__]

  Kit completo ................... $ [__]   ← precio de venta
```

**Regla de precio, no número:** el precio de venta debe dejar un margen de contribución (precio − costo de materiales − empaque − flete subsidiado − comisión de pasarela) de **al menos 45%**, y el kit ancla debe ubicarse en la banda de "regalo aceptable sin pensarlo" del mercado local. El número sale de un ejercicio de costeo real, no de esta tabla.

## 1.3 Mecanismo de upsell

> **🧲 Offer & Lead Gen Strategist**

Escalera de valor con cinco peldaños. Cada uno tiene un disparador concreto, no una intención genérica.

| Peldaño | Producto | Disparador | Canal |
|---|---|---|---|
| 0 | Imán de leads: guía PDF "5 errores al pintar cerámica" | Visitante que no compra | Web → WhatsApp |
| 1 | Kit Nº1 | Pauta / recomendación | Checkout web |
| 2 | Recarga de figuras + pinturas | Tarjeta en caja, 30 días, descuento | Web, código propio |
| 3 | Kit Nº2 de técnica (craquelado, pátina, dorado) | Cliente que ya terminó su pieza | WhatsApp día 10 |
| 4 | Taller presencial / curso online | Cliente con 2+ compras | WhatsApp + web |
| 5 | **Pesebre navideño** | Septiembre, a toda la base | Preventa con cupo |
| 6 | Encargo de pieza grande | Cliente que ya confía en la mano | Flujo de cotización |
| 7 | **Restauración** | Entra por su propia puerta, sale a todo lo demás | Cotización |

**La restauración entra al revés que el resto.** No es el último peldaño: es una **puerta de entrada independiente** con altísima intención. Quien llega con una pieza rota de la abuela no está comparando precios — y una vez que ve el trabajo terminado, ya confía lo suficiente para comprar un kit, encargar una pieza o apuntarse al pesebre. Por eso la restauración se trata en la web como una línea de primer nivel, no como un servicio escondido en "Nosotros".

**El pesebre es el motor de recurrencia anual.** Cada conjunto se diseña para ampliarse: quien compró la Sagrada Familia este año recibe en septiembre próximo el mensaje de las piezas que le faltan. Es la única línea del negocio con recompra garantizada por calendario.

**Los tres mecanismos que hacen que la escalera funcione:**

1. **La tarjeta dentro de la caja.** Código de recarga con vencimiento a 30 días y un QR. Es el único canal de retención que no cuesta pauta.
2. **El seguimiento del día 3 por WhatsApp.** Un mensaje: *"¿Cómo te fue con tu pieza? Mándanos la foto."* Hace tres cosas a la vez: soporte, prueba de que hay un humano detrás, y **generación de contenido de usuario** — que es exactamente el activo que hoy no existe (cero reseñas, cero testimonios). Cada foto recibida, con permiso, es prueba social real publicable.
3. **La numeración de horneada.** Cada kit lleva un número. Convierte la compra en colección y da excusa natural para "¿ya tienes la pieza Nº12?".

## 1.4 Revisión honesta: ¿es buena idea? ¿qué la haría fracasar?

> **♟️ Business Strategist**

**Lo que juega a favor — y es real, no optimismo:**

- **Fabricación propia = margen defendible.** El 90% de quien vende manualidades en Colombia revende producto importado y compite por precio. Aquí el costo de la pieza es materia prima + horno propio. Esa diferencia de margen es la que paga la pauta.
- **El producto es antifrágil frente a la competencia digital.** Nadie puede copiar 40 años de moldes, ni al maestro que enseña la técnica en video.
- **Kit DIY + antiestrés es una categoría con demanda comprobada** y ticket medio, no un nicho inventado.
- **Fase 1 local reduce casi todo el riesgo.** En Pasto no hay flete, no hay rotura, y el cliente puede tocar el producto.

**Los cinco riesgos que realmente pueden matarlo, en orden:**

1. **La rotura en flete nacional.** Un 10% de rotura convierte un margen de 45% en pérdida, y el negocio **no puede absorber reposiciones gratuitas**. *Mitigación:* protocolo de embalaje (4.3), prueba de caída antes de lanzar, seguro con valor declarado incluido en el flete, y una política que promete gestión y transparencia en vez de regalar producto. Los pesebres concentran este riesgo: varias piezas frágiles por conjunto, despachadas todas en la misma semana de diciembre.
2. **CAC mayor que el margen.** Con presupuesto bajo y cero audiencia previa, la pauta fría a producto físico de ticket medio puede costar más que lo que deja el kit. *Mitigación:* **regla de corte — no escalar a nacional hasta que el margen de contribución por kit sea ≥ 2.5× el costo de adquisición.** Empezar por Pasto, donde el CAC es una fracción.
3. **Capacidad de producción.** El horno es el cuello de botella, no la web. Una campaña que funcione puede generar pedidos que la familia no alcanza a producir, y eso destruye la reputación antes de construirla. *Mitigación:* inventario tope por lote, y stock real conectado a la web (no "disponible siempre").
4. **Carga operativa sobre gente no técnica.** Si publicar un producto o marcar un pedido como enviado requiere ayuda, el sistema se abandona en tres semanas. *Mitigación:* el panel es la restricción de diseño #1 de la Sección 4, no un detalle posterior.
5. **Cero marca digital hoy.** Sin nombre, sin logo, sin seguidores, sin reseñas. Se arranca de cero en confianza, que es justo lo que más pesa en una compra anticipada en Colombia. *Mitigación:* toda la Sección 2 existe para esto — la confianza se compra mostrando el proceso, no afirmando calidad.

**Puertas de decisión (go / no-go) antes de gastar el siguiente peso:**

| Puerta | Se cumple si… | Si no se cumple |
|---|---|---|
| **G1 — Semana 4** | 15-20 kits vendidos en Pasto (mano a mano, WhatsApp, retiro en taller) | El problema es la oferta, no la web. Rediseñar el kit antes de programar. |
| **G2 — Semana 6** | ≥ 5 envíos nacionales entregados con **0 roturas** | Rehacer el empaque. No se abre pauta nacional. |
| **G3 — Semana 8** | Margen de contribución ≥ 2.5× CAC en la primera prueba de pauta | Bajar costo de kit, subir ticket con bundles, o quedarse en local. |
| **G4 — Mes 3** | ≥ 20% de compradores hacen segunda compra | El problema es retención: revisar tarjeta en caja y seguimiento día 3. |

---

# SECCIÓN 2 · Narrativa, branding y gatillos de confianza

> **Agentes:** 🎭 Brand Guardian · 📖 Visual Storyteller

## 2.1 Propuesta de valor y storytelling

> **🎭 Brand Guardian**

**Pendiente bloqueante:** no hay nombre comercial ni logo definidos. Todo lo de abajo funciona con cualquier nombre, pero el nombre debe decidirse antes de imprimir empaque. Direcciones de nombre a evaluar: (a) apellido de la familia + oficio, (b) referencia al horno o al molde, (c) referencia a Pasto/Nariño. Evitar nombres genéricos tipo "Arte y Cerámica" — no se pueden registrar ni recordar.

**Afirmación principal (la única frase que debe quedar en la cabeza):**

> **Cuarenta años haciendo las figuras que otros solo revenden.**

**Tres pilares de soporte** — cada uno con la prueba física que lo respalda:

| Pilar | Mensaje | Prueba visual obligatoria |
|---|---|---|
| **Fabricación propia** | "Del molde al horno, aquí mismo en Pasto." | La pared de moldes. El horno abierto. |
| **La mano que enseña** | "Te enseña quien la fabrica, no un tutorial cualquiera." | La mano del maestro pintando, en primer plano. |
| **Herencia con oficio** | "Cuarenta años, tres generaciones, los mismos moldes." | Molde viejo y desgastado junto a la pieza nueva. |
| **Oficio que repara** | "Si sabemos hacerla, sabemos arreglarla." | Antes/después de una restauración real. |

**La frase de la restauración** —y es la más fuerte que tiene el negocio—:

> **Cualquiera vende una figura. Muy pocos saben devolverle la forma a una rota.**

Es una afirmación verificable, imposible de copiar por un revendedor, y convierte una capacidad técnica en el argumento de autoridad de toda la marca. Debe aparecer en la página de restauración y en la de Nosotros, no escondida en un servicio secundario.

**Cómo convertir los 40 años en diferencial (y no en nostalgia):**

La trampa de todo negocio tradicional es contar la historia hacia atrás — "fundado en 1985, con amor y dedicación" — que no le sirve de nada al comprador. Los 40 años se traducen a beneficio presente con tres movimientos:

1. **De antigüedad a evidencia física.** No "40 años de tradición", sino *"el molde con el que se hizo tu figura lleva 40 años en esta casa"*. Un dato que se puede fotografiar.
2. **De historia a competencia.** No "somos artesanos", sino *"sabemos exactamente a qué temperatura se raja una pieza — por eso la tuya no se raja"*. La antigüedad se cobra como conocimiento técnico.
3. **De familia a responsable con nombre.** No "nuestra familia", sino una persona con nombre y cara que responde el WhatsApp y firma la etiqueta. La confianza es hacia una persona, no hacia un "nosotros".

**Voz de marca:** cercana y de taller, nunca corporativa ni "artesanal-poético". Habla como quien tiene las manos sucias de barro y sabe de qué habla. Usa el español de Nariño sin caricaturizarlo. Tutea.

**Prohibiciones (Brand Guardian — no negociable):**
- No inventar testimonios, número de clientes, estudiantes, premios ni cifras de ventas. Hoy no existen.
- No usar fotos de banco de imágenes de cerámica ajena. Rompe la única afirmación real que se tiene.
- No decir "artesanal" sin mostrar la mano haciéndolo en la misma pantalla.
- No prometer tiempos de entrega que la transportadora no garantiza por escrito.

## 2.2 Gatillos de conversión visual

> **📖 Visual Storyteller**

Cada activo existe para matar una objeción específica. Si un activo no mata una objeción, no se produce. Producción posible con celular: luz de ventana + cartón blanco como rebote + fondo neutro.

**Prioridad 1 — sin esto no se lanza:**

| # | Activo | Objeción que mata |
|---|---|---|
| 1 | **Pared de moldes** (plano abierto, decenas de moldes usados) | "¿Esto no será importado revendido?" |
| 2 | **Manos pintando en macro**, pincel cargado tocando el bizcocho | "¿De verdad lo hacen a mano?" |
| 3 | **Unboxing en una sola toma continua**, sin cortes, hasta ver todo el contenido | "¿Qué llega realmente en la caja?" |
| 4 | **Empaque protector abierto**: celda por figura, pieza envuelta | "¿No llegará roto?" ← la objeción más cara |
| 5 | **Antes / después**: la misma figura en bizcocho y terminada | "¿Yo podré hacerlo?" |
| 6 | **Escala con la mano**: figura sostenida por una mano adulta | "¿De qué tamaño es?" |
| 7 | **El pesebre vendido, fotografiado completo y bien** — el activo que ya existe | "¿Ustedes hacen algo grande de verdad?" ← es la mejor prueba de capacidad que tiene el negocio |
| 8 | **Antes / después de una restauración real**, mismo encuadre, misma luz | "¿Estos sí saben de cerámica?" |

> El pesebre existente merece tratamiento de pieza principal: fondo neutro, luz lateral suave, una toma del conjunto completo y tres de detalle (rostro, pliegue de manto, base). Es la única fotografía del negocio que puede sostener una campaña entera por sí sola.

**Prioridad 2 — suben conversión, se producen en semana 3-4:**

| # | Activo | Objeción que mata |
|---|---|---|
| 7 | Horno abierto con piezas dentro, aún calientes | "¿Fabrican o ensamblan?" |
| 8 | Timelapse 30 s de una pieza completa de blanco a terminada | "¿Cuánto me va a tomar?" |
| 9 | Niño o adulto no experto pintando y quedando satisfecho | "No tengo talento" |
| 10 | Macro de textura del bizcocho sin pintar | "¿Qué calidad tiene el material?" |
| 11 | Retrato del maestro/familia en el taller, mirando a cámara | "¿Quién me responde si algo sale mal?" |
| 12 | Entrega local / caja saliendo del taller | "¿Existen de verdad?" |

**Reglas de dirección visual:**
- Formato vertical 9:16 nativo para todo lo que sea video. Es donde vive el comprador.
- Sonido real del taller (lija, pincel, cerámica contra mesa) — nunca música de stock encima. El sonido es el 50% del gatillo ASMR de la Sección 5.
- Primer segundo siempre con las manos ya en movimiento. Nada de planos de marca al inicio.
- Foto de producto sobre fondo neutro para la ficha, foto en contexto de casa real para la pauta. Nunca al revés.

---

# SECCIÓN 3 · Arquitectura de información y experiencia de usuario

> **Agentes:** 🏛️ UX Architect · 🎯 UI Designer · 🎭 Persona Walkthrough Specialist
> **Método:** Impeccable — modo *Persuade*. Semilla de dirección `50f0493a`.

## 3.0 Dirección visual seleccionada

> **🎯 UI Designer**

Se descartaron de entrada los dos lugares comunes de la categoría: la página artesanal de fondo crema con serif elegante y acento terracota, y su opuesto previsible, la galería blanca minimalista. Ninguna de las dos dice nada que un revendedor no pueda decir igual.

**Dirección elegida — "El plano del taller":** el mundo visual del **molde de vaciado y su dibujo técnico**. Un molde de yeso de dos partes, con su línea de junta, sus llaves de registro, su corte de sección y su numeración. Es el objeto que prueba la afirmación central del negocio —*fabricamos, no revendemos*— y además explica de forma nativa lo que hay dentro de una caja: un despiece anotado.

**Contrato de dirección (a validar antes de programar):**

```
THESIS      La página es el plano de taller de una pieza: sección, despiece y
            numeración. Rechaza el hero artesanal de foto grande sobre crema.
OWN-WORLD   Campo azul de Prusia a plena saturación, blanco yeso, línea de
            junta en bermellón como único color de acción. Tipografía de
            rotulación técnica en versalitas para etiquetas; anotaciones
            numeradas con líneas de referencia. Sin sombras, sin degradados.
STORY       El visitante ve que esto se fabrica aquí, entiende exactamente qué
            trae la caja y qué va a lograr con ella, y pide el kit.
FIRST VIEW  Silueta de molde fija al centro exacto de la pantalla, a gran
            escala. Dentro cambia la escena: bizcocho, pintada, variante
            temática. Debajo, título de dos palabras — "Taller ___" — donde la
            segunda palabra nombra la variante activa. Acción primaria fija
            bajo el título.
FORM        Mundo: plano de molde de vaciado (nº6 de la lista ordenada por
            resonancia). Puesta en escena: silueta constante — la silueta ES
            la cavidad del molde. Semilla 50f0493a.
```

**Alternativas evaluadas y descartadas** (fusionadas con el producto antes de juzgarlas): el *taller de fundamentos Bauhaus* — fuerte en claridad pedagógica, pero racionar el color a rojo/amarillo/azul miente sobre el producto, cuyo argumento es justamente el color del esmalte; y la *carátula de sesión de jazz* (foto duotono recortada + banda de color plano) — hermosa en portada, débil en catálogo y ficha densa, y ajena al mundo del comprador de Pasto.

## 3.1 Sitemap y jerarquía

> **🏛️ UX Architect**

```
/                        Home — Persuade. Silueta de molde + kit ancla + prueba de fabricación
├── /kits                Tienda de kits (3-4 SKUs, filtro por nivel y temática)
│   └── /kits/[slug]     PDP del kit  ← página que carga toda la conversión
├── /insumos             Recargas: figuras en blanco, pinturas, pinceles
│   └── /insumos/[slug]
├── /pesebres            Pesebres navideños — preventa estacional con cupo y fecha de cierre
├── /restauracion        Restauración — antes/después, qué se acepta, cómo se cotiza
│   └── /restauracion/diagnostico   Envío de fotos del daño → cotización por WhatsApp
├── /piezas              Galería de piezas a pedido — catálogo de posibilidades, sin precio
│   └── /piezas/cotizar  Flujo de cotización (3.3)
├── /aula                Aula / Técnicas — tutoriales gratuitos = SEO + prueba de autoridad
│   └── /aula/[tecnica]
├── /taller              Talleres presenciales en Pasto (agenda + cupos)
├── /nosotros            40 años, el horno, los moldes, la familia con nombre y cara
├── /envios              Envíos, tiempos, cobertura y Garantía Cero Riesgo
├── /faq                 Preguntas frecuentes
├── /carrito  /checkout  /pedido/[ref]
└── /admin               Panel de la familia (Sección 4)
```

**Jerarquía de navegación (barra superior, máximo 5 elementos):**
`Kits · Pesebres · Restauración · Piezas a pedido · Nosotros` + carrito + WhatsApp siempre visible.
`Insumos` y `Aula` bajan a la navegación del pie y a enlaces contextuales dentro de las fichas: son destinos de recompra y de SEO, no de descubrimiento. **Fuera de temporada, `Pesebres` se reemplaza por `Insumos` en la barra** y la página queda viva con la lista de espera del año siguiente.

**Decisiones de arquitectura y su razón:**

- **`/piezas` no tiene precios ni botón de compra.** Es una galería de referencia que alimenta la cotización. Poner precio a una pieza por encargo obliga a cotizar el peor caso y espanta.
- **`/aula` es gratuito y público.** Es el motor de SEO ("cómo pintar cerámica en bizcocho", "qué pintura usar sobre bizcocho") y la prueba de autoridad que sustituye a los testimonios que no existen. También es el semillero del curso pago de Fase 3.
- **`/envios` es una página de venta, no legal.** La Garantía Cero Riesgo vive ahí y se enlaza desde toda PDP.
- **`/taller` puede lanzarse antes que el checkout** — es la validación de la puerta G1.

**Corte de alcance para 4-8 semanas:** se lanza con `/`, `/kits`, `/kits/[slug]`, `/envios`, `/faq`, `/nosotros`, `/carrito`, `/checkout` y `/piezas/cotizar`. `/aula`, `/insumos` y `/taller` entran en la segunda ola.

## 3.2 Wireframe de la PDP del Kit DIY

> **🎯 UI Designer**

Orden vertical en móvil (el 85% del tráfico). Cada bloque está en ese lugar por la objeción que resuelve, no por convención.

```
┌────────────────────────────────────────────┐
│ [1] SILUETA DEL MOLDE, centrada            │  Dentro rota la escena:
│     Escena activa: pieza pintada           │  bizcocho / pintada / temática
│     ○ ● ○   miniaturas de escena           │  Swipe en móvil
├────────────────────────────────────────────┤
│ [2] Taller en Casa · Nº1 Iniciación        │  Título de 2 palabras + variante
│     Tu primera pieza pintada, esta tarde   │
│     $ [__]     ·  Marca de junta bermellón │  Precio sin ruido
├────────────────────────────────────────────┤
│ [3] SELECTORES                             │
│     Nivel:    [Principiante] [Intermedio]  │  Píldoras, no dropdown
│     Temática: [Animales][Navidad][Carnaval]│  Cambia la escena en [1]
├────────────────────────────────────────────┤
│ [4] ▸ AGREGAR AL CARRITO                   │  Acción primaria, ancho completo
│     ▸ Pedir por WhatsApp                   │  Acción secundaria, igual de visible
├────────────────────────────────────────────┤
│ [5] SELLO ENVÍO PROTEGIDO                  │  Sello técnico, no insignia genérica
│     "Empacado pieza por pieza · foto de    │
│      tu empaque · envío asegurado"         │
│                                [ver cómo]  │
├────────────────────────────────────────────┤
│ [6] DESPIECE DE LA CAJA                    │  ← el bloque que más convierte
│     Vista anotada tipo plano:              │
│      ①2 figuras  ②6 pinturas  ③2 pinceles │  Números con línea de referencia
│      ④lija+paño ⑤base       ⑥guía+QR      │  al elemento en la foto
├────────────────────────────────────────────┤
│ [7] "SI LO COMPRARAS POR PARTES"           │  Anclaje de valor (1.2)
│     desglose ....... $[__]                 │
│     kit completo ... $[__]                 │
├────────────────────────────────────────────┤
│ [8] LO QUE VAS A LOGRAR                    │
│     Timelapse 30 s: blanco → terminada     │  Mata "¿yo podré?"
│     Tiempo estimado: 2-3 horas             │
├────────────────────────────────────────────┤
│ [9] QUIÉN LO HACE                          │
│     Foto de los moldes + la mano           │  Mata "¿es importado?"
│     "40 años · Pasto, Nariño"              │
├────────────────────────────────────────────┤
│ [10] ENVÍO Y ENTREGA                       │
│      Pasto: hoy mismo / retiro en taller   │  Detecta por ciudad
│      Nacional: 2-5 días · $[__]            │
├────────────────────────────────────────────┤
│ [11] PREGUNTAS FRECUENTES (acordeón)       │  6 preguntas máximo
├────────────────────────────────────────────┤
│ [12] Barra fija inferior: precio + AGREGAR │  Aparece al pasar el bloque [4]
└────────────────────────────────────────────┘
```

**Reglas de UI que no se negocian:**
- Precio siempre visible: en el bloque 2 y en la barra fija 12.
- WhatsApp como acción secundaria en la PDP, con el nombre del producto precargado en el mensaje. Nunca esconderlo: en Colombia, ofrecerlo sube conversión aunque no lo usen.
- Selectores como píldoras táctiles de ≥44 px, nunca `<select>`.
- Sin stock ficticio ni contadores de urgencia falsos. Si quedan 4 unidades, se dice 4.
- Imagen principal con `priority`, resto con carga diferida: la audiencia está en 4G irregular.

## 3.3 Flujo de cotización para piezas a pedido

> **🏛️ UX Architect**

Objetivo: capturar la intención en menos de 40 segundos y entregarla a WhatsApp con todo el contexto ya resuelto, para que el cierre sea humano pero sin interrogatorio.

**Principio:** el formulario no cotiza. El formulario **prepara la conversación**. Nunca se muestra un precio automático a una pieza por encargo.

```
Galería /piezas  →  [Quiero algo así]  →  MODAL, 3 pasos, sin registro

PASO 1 · ¿Qué tamaño?                      barra de progreso ①—②—③
  [Pequeña 15cm] [Mediana 30cm] [Grande 50cm+] [No sé, ayúdenme]
  Cada opción con una silueta a escala junto a una mano. Sin precio.

PASO 2 · ¿Cómo la quieres?
  [En bizcocho, la pinto yo]  [Pintada por ustedes]  [Pintada + acabado especial]
  ↳ Foto de referencia (opcional)  [Subir imagen]  ← acepta cámara del móvil
  ↳ ¿Para cuándo la necesitas?     [Sin apuro] [Este mes] [Fecha exacta ▸]

PASO 3 · ¿A dónde va y cómo te contactamos?
  Ciudad [____]   WhatsApp [____]   Nombre [____]
  ▸ ENVIAR Y ABRIR WHATSAPP

  → Se guarda la solicitud en la base de datos (con la foto)
  → Se abre wa.me con el mensaje ya redactado:
    "Hola, soy Ana desde Bogotá. Quiero una pieza mediana (30cm),
     pintada por ustedes, para este mes. Referencia: [enlace a la foto].
     Solicitud #A-104."
  → La familia ve la solicitud #A-104 en el panel, con la foto ya cargada.
```

**Detalles que eliminan fricción:**
- Sin cuenta, sin correo obligatorio, sin captcha. Solo WhatsApp y ciudad.
- La opción *"No sé, ayúdenme"* existe en cada paso: nunca se bloquea a quien no sabe qué pedir.
- Cierre y salida del modal conservan el avance por 24 h (almacenamiento local).
- Si es fuera del horario de atención: pantalla de confirmación con el tiempo real de respuesta, no un "te contactaremos pronto".
- La solicitud queda guardada **aunque** el usuario no llegue a abrir WhatsApp — así no se pierde la intención.

## 3.4 Recorridos de persona

> **🎭 Persona Walkthrough Specialist**

**Marcela, 38 años, Pasto — sábado 9 a.m., busca plan para sus hijos.**
Ve un reel de pauta local → toca el perfil → entra a `/kits` → filtra "Animales" → PDP → lo que la decide es el bloque [6] despiece + "retiro hoy en el taller" → paga con Nequi → retira a las 4 p.m.
*Punto de fricción a vigilar:* si "retiro en Pasto" no aparece antes del bloque de envíos, se va a WhatsApp a preguntar y se pierde el checkout. → **La entrega local debe detectarse y mostrarse en el bloque [2], no en el [10].**

**Juan Pablo, 31 años, Bogotá — miércoles 11 p.m., necesita un regalo de cumpleaños.**
Pauta nacional → PDP → su única pregunta real es *"¿llega antes del sábado y llega entero?"* → busca el badge → lee la Garantía Cero Riesgo → paga con tarjeta.
*Punto de fricción a vigilar:* si el tiempo de entrega no es explícito por ciudad, abandona. → **Fecha estimada de entrega calculada, no "2 a 5 días hábiles".**

**Doña Fanny, 57 años, Ipiales — quiere una figura grande para el pesebre familiar.**
Llega por Facebook → `/piezas` → no entiende "cotizar" → toca *"Quiero algo así"* → paso 1 elige "No sé, ayúdenme" → sube foto del pesebre viejo → WhatsApp abre solo.
*Punto de fricción a vigilar:* texto pequeño y botones chicos la sacan del flujo. → **Cuerpo de texto ≥17 px y objetivos táctiles ≥48 px en todo el flujo de cotización.**

---

# SECCIÓN 4 · Implementación técnica, pagos y logística

> **Agentes:** 🏛️ UX Architect (panel) · ⚙️ Implementación Impeccable

## 4.1 Arquitectura técnica

```
Next.js (App Router) + TypeScript + Tailwind
Base de datos: Postgres gestionado (Supabase o Neon — plan gratuito en Fase 1)
Imágenes: next/image + almacenamiento del proveedor de BD
Despliegue: Vercel (plan gratuito alcanza para Fase 1)
Pagos: Wompi (Bancolombia) — Widget/Checkout Web + webhook de eventos
Transaccional: WhatsApp (enlaces wa.me en Fase 1) + correo de confirmación
```

Modelo de datos mínimo: `producto`, `variante` (nivel × temática, con stock real), `pedido`, `item_pedido`, `pago`, `solicitud_cotizacion`, `evento_webhook`.

**Restricción de diseño número uno — el panel `/admin`.** La familia opera sin manejo técnico. El panel no es un CRUD de e-commerce: son tres pantallas.

1. **Pedidos** — lista con tres estados y un botón grande cada uno: `Por preparar` → `Empacado` → `Enviado` (pide guía y transportadora). Nada más.
2. **Productos** — un formulario por producto: fotos, precio, cuántos hay. El stock se descuenta solo.
3. **Cotizaciones** — la solicitud con su foto y un botón `Responder por WhatsApp`.

Sin vocabulario de e-commerce (nada de "SKU", "variante", "fulfillment"). Todo en español de taller. Guía impresa de una página pegada junto al computador.

## 4.2 Pasarelas de pago en Colombia

**Elección: Wompi** (Bancolombia). Motivos: sin costo fijo mensual, cubre PSE + Nequi + Bancolombia + tarjetas + Daviplata + efectivo, y su integración por Widget evita manejar datos de tarjeta en servidor propio — lo que saca del alcance casi toda la carga de cumplimiento PCI. PayU queda como alternativa si se requiere contraentrega con recaudo por transportadora.

**Métodos a habilitar en Fase 1:** PSE · Nequi · Tarjeta crédito/débito · Bancolombia · Daviplata *(confirmar habilitación para el comercio)* · Efectivo/corresponsal *(opcional)*.
**Fase 1 local, adicional:** contraentrega manual en Pasto y transferencia directa — se registran como pedido en estado `Pago por confirmar`.

**Flujo de integración:**

```
1. Cliente confirma carrito
2. Servidor crea el pedido, genera una referencia única y calcula la
   firma de integridad SHA-256 sobre:
       <referencia><monto_en_centavos><moneda><secreto_de_integridad>
   El monto SIEMPRE en centavos y en COP. El secreto nunca sale del servidor.
3. Se abre el Widget/Checkout de Wompi con la llave pública, el monto,
   la referencia, la firma y la URL de redirección
4. El cliente paga con el método que elija
5. Wompi redirige al cliente a /pedido/[ref]
6. Wompi envía el evento `transaction.updated` al webhook del servidor
   → el webhook VERIFICA el checksum del evento antes de confiar en él
   → si el estado es APPROVED: se confirma el pedido, se descuenta stock,
     se notifica a la familia y se envía la confirmación al cliente
7. La página /pedido/[ref] consulta el estado real en el servidor;
   nunca da por aprobado un pago por el hecho de haber redirigido
```

**Reglas de seguridad — no negociables:**
- **La confirmación del pedido ocurre únicamente en el webhook verificado**, jamás en la redirección del navegador. La redirección se puede falsificar.
- La llave privada y el secreto de integridad viven solo en variables de entorno del servidor. Nunca en el cliente ni en el repositorio.
- Todo evento entrante se registra en `evento_webhook` con su identificador, y se procesa de forma idempotente: Wompi puede reenviar el mismo evento.
- Se valida en el servidor que el monto del evento coincide con el monto del pedido antes de aprobar.
- PSE y Nequi tienen estados `PENDING` que pueden durar minutos: el pedido debe soportar el estado intermedio sin bloquear al cliente ni descontar stock dos veces.
- Integrar primero en **sandbox** con llaves `pub_test_` / `prv_test_` y pasar a producción solo tras probar los cuatro finales: aprobado, rechazado, pendiente y expirado.

> Las firmas, nombres de eventos y métodos disponibles deben verificarse contra la documentación vigente de Wompi al momento de integrar: la API cambia y los métodos habilitados dependen del comercio.

## 4.3 Estrategia logística y política anti-roturas

**Protocolo de embalaje (5 capas — escribirlo y pegarlo en la pared del taller):**

1. **Envoltura individual:** cada figura en papel kraft, y las partes salientes (orejas, alas, manos) con protección adicional.
2. **Celda:** nido de cartón corrugado troquelado, una celda por pieza. **Ninguna pieza toca a otra.** Esta es la capa que decide si llega entera.
3. **Amortiguación:** mínimo 5 cm de material entre cualquier pieza y cualquier pared de la caja. Los frascos de pintura van sellados con cinta y en bolsa, en su propia celda.
4. **Prueba de sacudida:** la caja cerrada se sacude. Si algo suena, se vuelve a empacar. Sin excepciones.
5. **Sellado y marcado:** cinta en H en ambas tapas, sello "FRÁGIL — CERÁMICA" en cuatro caras y flechas de orientación.

**Validación previa al lanzamiento:** prueba de caída desde 1 metro sobre las 6 caras con una caja real completa, antes de vender el primer envío nacional. Si falla, se rediseña el nido. Esta prueba es parte de la puerta G2.

**Cobertura:** Fase 1 → Pasto y Nariño con mensajería propia/local y retiro en taller. Fase 2 → nacional con transportadora (comparar Servientrega, Coordinadora e Interrapidísimo por tarifa, cobertura en Nariño y **facilidad real de radicar una reclamación**, que es lo que importa aquí).

**Política de envío — "Envío Protegido"** *(reemplaza la propuesta anterior de reemplazo gratuito, que el negocio no puede sostener)*

El error de la versión anterior era pagar la confianza con margen. Esta versión la paga con **transparencia y trámite**, que es lo que el taller sí puede dar: el comprador no teme la rotura en abstracto, teme **quedarse solo con el problema**. Eliminar la soledad cuesta cero y vende casi igual que regalar la pieza.

> **Envío Protegido**
> Empacamos tu pedido pieza por pieza, te mostramos cómo quedó antes de cerrarlo, y lo despachamos asegurado.
>
> **Qué hacemos siempre:**
> 1. Cada figura va envuelta y en su propia celda de cartón. Ninguna toca a otra.
> 2. Antes de sellar la caja te enviamos por WhatsApp **la foto del empaque de tu pedido**.
> 3. Todo envío nacional sale **asegurado con valor declarado**.
>
> **Si algo llega dañado:**
> 1. Mándanos por WhatsApp fotos de la pieza y de la caja **dentro de las 48 horas** siguientes a recibirla, sin desarmar el empaque.
> 2. **Nosotros radicamos la reclamación ante la transportadora.** Tú no haces ningún trámite.
> 3. Te ofrecemos la pieza de reposición **a precio de fabricación, sin ganancia para nosotros**, y despachada en el siguiente envío.
>
> *No te podemos prometer que la transportadora nunca falle. Te prometemos que no vas a quedarte solo con el problema.*

**Por qué esta versión convierte:** la foto del empaque es prueba concreta y personal, no una insignia genérica; el seguro es un hecho verificable; y "nosotros hacemos el trámite" elimina el trabajo que el comprador realmente teme. Además, la última línea —admitir el límite— genera más confianza que una promesa que suena demasiado buena.

**Costos y control:**
- El seguro de valor declarado va **incluido en el precio del flete mostrado**, nunca como sorpresa en el checkout.
- Se lleva registro de la tasa real de rotura por transportadora. **Si supera el 5%, se cambia de transportadora o de empaque** — no se sube el precio ni se restringe la política.
- **Decisión pendiente, a tomar con datos reales:** una vez conocida la tasa de rotura, evaluar si las figuras pequeñas de kit (costo de materiales bajo) pueden reponerse sin costo. Es un gesto barato si la rotura es baja, y ruinoso si es alta. **No se publica hasta tener el dato.**
- **Pasto y región:** retiro en el taller y entrega propia. Aquí el riesgo es cero y así debe comunicarse — es una ventaja competitiva local, no un detalle logístico.

---

# SECCIÓN 5 · Plan de tráfico pago y adquisición *(diferido — arranca con producto y web listos)*

> **Agentes:** 📱 Paid Social Strategist · ✍️ Ad Creative Strategist · 🚀 Growth Hacker

Precondición de arranque: puerta G2 superada (5 envíos, 0 roturas) y píxel instalado con eventos verificados. Antes de eso, la pauta quema presupuesto.

## 5.1 Embudo en Meta Ads

**Base técnica primero:** Pixel + API de Conversiones (el navegador solo ya no alcanza), eventos `ViewContent`, `AddToCart`, `InitiateCheckout`, `Purchase` con valor y moneda COP, catálogo cargado, dominio verificado.

**Campaña LOCAL — Pasto y Nariño**

| | |
|---|---|
| Objetivo | Ventas (o Mensajes en la primera semana, para llenar el WhatsApp) |
| Segmentación | Radio de 25 km alrededor de Pasto + Ipiales y Túquerres. Edad 28-50. Padres con hijos de 3-12 y "manualidades" |
| Presupuesto | Bajo, sostenido y diario — la consistencia importa más que el monto `[definir con caja real]` |
| Ángulo | Plan de fin de semana en familia + entrega hoy mismo / retiro en el taller |
| Creativo dominante | Nº2 unboxing y Nº1 ASMR |
| Ventaja estructural | Audiencia pequeña = frecuencia alta y CPM bajo. Aquí el CAC es una fracción del nacional. **Se aprende barato aquí lo que se aplica caro allá.** |

**Campaña NACIONAL — Colombia**

| | |
|---|---|
| Objetivo | Ventas, optimizado a `Purchase` |
| Segmentación | Bogotá, Medellín, Cali, Barranquilla, Eje Cafetero. 25-45. Intereses: manualidades, cerámica, decoración, bienestar/antiestrés, regalos artesanales. **Más una audiencia amplia sin intereses** — hoy suele ganarle a la segmentación fina |
| Estructura | 1 campaña · 2-3 conjuntos · 3-5 creativos. No fragmentar el presupuesto |
| Ángulo | El kit como experiencia antiestrés y como regalo con historia |
| Creativo dominante | Nº1 ASMR para tope de embudo, Nº3 tradición para conversión |

**Campaña PESEBRES — estacional, septiembre a noviembre**

| | |
|---|---|
| Objetivo | Ventas, con preventa y cupo real |
| Calendario | Apertura la primera semana de septiembre · recordatorio de cierre a 15 y a 3 días · cierre publicado |
| Segmentación | Primero **la base propia** (compradores de kit, lista de WhatsApp, seguidores): el pesebre se vende a quien ya confía. Después audiencias frías por interés en decoración navideña y tradición religiosa |
| Ángulo | "El pesebre que se arma cada año y crece con la familia" — tradición y permanencia, no descuento |
| Creativo dominante | La fotografía del pesebre ya vendido, en plano completo y en detalle |
| Regla | **La escasez es real**: se comunica el cupo del horno, nunca un contador falso |

Es previsiblemente el pico de facturación del año. Merece su propio presupuesto y su propia página, no un banner en la Home.

**Retargeting (arranca cuando haya público suficiente):** visitantes de PDP 7 días → creativo de Envío Protegido. Carrito abandonado 3 días → despiece de la caja + envío. Compradores 30 días → recarga de insumos. Visitantes de `/restauracion` → antes/después + invitación a mandar fotos por WhatsApp. **Toda la base, cada septiembre** → apertura del pesebre.

> **🚀 Growth Hacker — las tres palancas que rinden más que subir el presupuesto:**
> 1. **UGC de los propios compradores.** Cada foto que llega por el seguimiento del día 3 es un creativo gratuito y más creíble que cualquier producción. Es el sistema que resuelve el problema de no tener testimonios.
> 2. **`/aula` como tráfico orgánico compuesto.** Los tutoriales posicionan búsquedas de intención real y bajan el CAC mes a mes mientras la pauta lo sube.
> 3. **Los talleres presenciales como fábrica de contenido.** Un taller de sábado produce material para dos semanas de publicaciones y valida producto en vivo.

## 5.2 Guiones de los tres creativos

> **✍️ Ad Creative Strategist** — Vertical 9:16. Sonido real del taller, sin música de stock encima. Sin logo en el primer segundo.

**CREATIVO 1 · ASMR / proceso manual** *(20-30 s · tope de embudo, frío)*

| Tiempo | Imagen | Sonido | Texto en pantalla |
|---|---|---|---|
| 0-2 s | Macro: pincel cargado toca el bizcocho seco. Primer plano extremo | Cerda contra cerámica porosa | — |
| 2-8 s | Un solo trazo de color cubriendo el blanco, en tiempo real | Solo el pincel | *"Cerámica cruda, hecha en Pasto"* |
| 8-15 s | Lija suavizando un borde. Agua. Cambio de pincel | Lija, agua | *"Sin talento. Sin experiencia."* |
| 15-22 s | Corte de velocidad: la pieza terminada girando | Silencio, luego un golpe seco | *"Solo una tarde."* |
| 22-28 s | La caja del kit entrando a cuadro junto a la pieza | — | *"Taller en Casa · Envíos a todo el país"* |
| Cierre | | | **Botón: Quiero mi kit** |

*Prueba a/b del gancho:* versión alterna arrancando por el sonido de la lija, sin imagen, medio segundo antes de abrir.

**CREATIVO 2 · Unboxing** *(30-40 s · consideración y retargeting)*

| Tiempo | Imagen | Texto en pantalla |
|---|---|---|
| 0-3 s | Manos abriendo la caja, ya en movimiento. Nunca la caja cerrada quieta | *"Qué hay dentro del kit"* |
| 3-8 s | Se levanta el nido: cada figura en su celda | *"Cada pieza en su propio compartimento"* ← mata el miedo a la rotura |
| 8-18 s | Sacando y alineando sobre la mesa: figuras, pinturas, pinceles, lija, base, guía | *"2 figuras · 6 pinturas · 2 pinceles · guía"* |
| 18-25 s | Escaneo del QR con el celular; aparece el video del maestro | *"Y quien las fabrica te enseña a pintarlas"* |
| 25-35 s | Corte a la mesa dos horas después: pieza terminada al lado de la caja | *"Una tarde. Una pieza tuya."* |
| Cierre | La foto del empaque enviada al cliente por WhatsApp | **Te mostramos cómo va empacado antes de cerrarlo** |

**CREATIVO 3 · Autoridad y tradición** *(30-45 s · conversión y públicos cálidos)*

| Tiempo | Imagen | Voz en off (voz real de la familia, sin locutor) |
|---|---|---|
| 0-3 s | Plano abierto de la pared de moldes, decenas, gastados | *"Estos moldes llevan 40 años en esta casa."* |
| 3-10 s | Manos abriendo un molde de yeso; sale la pieza cruda | *"Aquí no revendemos nada. Lo hacemos nosotros."* |
| 10-18 s | Horno abriéndose, piezas dentro | *"Mi papá empezó con un horno. En Pasto, Nariño."* |
| 18-28 s | Manos pintando; corte a manos más jóvenes pintando la misma figura | *"Hoy enseñamos lo mismo que aprendimos."* |
| 28-38 s | La caja del kit cerrándose; sticker firmado a mano | *"Ahora lo mandamos a tu casa, con todo lo que necesitas."* |
| Cierre | Pieza terminada en una mesa de casa | **Taller en Casa · 40 años haciendo lo que otros revenden** |

**CREATIVO 4 · Restauración** *(30-40 s · autoridad, el de mayor alcance orgánico esperado)*

| Tiempo | Imagen | Texto / voz |
|---|---|---|
| 0-3 s | Una pieza rota sobre la mesa, en pedazos, sin música | *"Esta figura llevaba 30 años en una casa."* |
| 3-12 s | Manos limpiando, presentando los fragmentos, buscando el calce | Sonido real: cerámica contra cerámica |
| 12-22 s | Pegado, relleno de la falta, lijado del empate | *"Lo difícil no es pegarla. Es que no se note."* |
| 22-32 s | Reintegración de color, pincel fino sobre la línea de fractura | — |
| 32-38 s | Corte a la pieza terminada, mismo encuadre del segundo 0 | *"Cualquiera vende una figura. Muy pocos saben arreglar una rota."* |
| Cierre | Pieza completa en la mano de su dueño | **Restauramos cerámica · Pasto** |

Este creativo no vende restauraciones: **vende el oficio**. Es el que hace creíble todo lo demás del catálogo, y es formato de altísima retención orgánica. Se produce en cuanto exista la primera restauración documentada con permiso del cliente.

**Qué se mide y cuándo se corta:** CTR de salida, costo por `AddToCart`, ROAS y **margen de contribución después de flete y garantía** — no ROAS bruto. Un creativo con 3 días sin `AddToCart` a costo aceptable se apaga; se rota manteniendo el mismo gancho y cambiando la primera toma.

---

# Ruta de ejecución — 8 semanas

| Semana | Negocio y producto | Marca y contenido | Web |
|---|---|---|---|
| 1 | Costear kit real. Definir SKUs y precios. Contar inventario. Definir conjuntos de pesebre y mínimo de restauración | Decidir nombre. Auditar fotos existentes | Confirmar dirección visual. Sistema de diseño y Home |
| 2 | Armar 10 kits piloto. Diseñar el nido de cartón | **Fotografiar bien el pesebre ya vendido.** Activos de Prioridad 1 (1-6) | `/kits` + PDP + carrito |
| 3 | **Prueba de caída.** Vender kits mano a mano en Pasto | Grabar creativos 1-3 | Wompi en sandbox. Panel de la familia |
| 4 | **Puerta G1** (15-20 kits vendidos localmente) | Editar creativos. Abrir Instagram | Checkout en producción. `/envios`, `/faq`, `/restauracion` |
| 5 | Primeros 5 envíos nacionales controlados. Primera restauración documentada | Antes/después de restauración. Activos de Prioridad 2 | Flujo de cotización (piezas y diagnóstico de restauración) |
| 6 | **Puerta G2** (0 roturas). Cerrar transportadora | Píxel + API de Conversiones. Creativo 4 | Ajustes de conversión. Rendimiento |
| 7 | Primer taller presencial. **Planear producción de pesebres** (el horno manda) | Encender campaña local | `/pesebres` con preventa y cupo. `/aula` con 3 tutoriales |
| 8 | **Puerta G3** (margen ≥ 2.5× CAC) | Encender campaña nacional | Retargeting. Correos post-compra |

> **Nota de calendario:** si el arranque cae después de julio, la Semana 7 deja de ser opcional. La preventa de pesebres debe abrir en septiembre y la producción se planea con meses de anticipación; perder esa ventana significa perder el pico de facturación del año completo.

**Indicadores que importan y los que no.**
Sí: margen de contribución por pedido, tasa de rotura por transportadora, tasa de segunda compra a 60 días, costo por kit vendido.
No: seguidores, impresiones, "alcance", ROAS bruto sin descontar flete y garantía.

---

## Decisiones pendientes que bloquean ejecución

1. **Nombre comercial y logo** — bloquea empaque, dominio y redes.
2. **Costos reales por kit** — bloquea todo precio publicado.
3. **Confirmación de la dirección visual** (Sección 3.0) — bloquea el inicio de la programación.
4. **Cuenta de comercio Wompi y datos fiscales** — bloquea el checkout.
5. **Transportadora y tarifas** — bloquea la promesa de entrega en la PDP y el costo del seguro de valor declarado.
6. **Fotografía del pesebre ya vendido** — bloquea la página de pesebres y toda la campaña estacional.
7. **Composición y precio de los conjuntos de pesebre** (qué piezas trae cada nivel) y **cupo real del horno** — bloquea la preventa.
8. **Mínimo de cotización de restauración y lista de lo que no se acepta** — bloquea publicar la línea sin riesgo operativo.
9. **Primera restauración documentada con permiso del cliente** — bloquea la prueba visual de la línea de mayor autoridad.
