# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Comprador principal (Fase 1 — Pasto y región de Nariño):** familias y madres/padres con hijos entre 5 y 14 años que buscan un plan de fin de semana que no sea una pantalla. Compran por WhatsApp o Instagram, esperan entrega el mismo día o retiro en el taller, y deciden rápido cuando ven el producto físico. Contexto de compra: teléfono móvil, saldo limitado, desconfianza hacia pagar por adelantado a un desconocido.

**Comprador secundario (Fase 2 — nacional):** adultos de 25 a 45 años en Bogotá, Medellín, Cali y Cali/Eje Cafetero que buscan una actividad manual antiestrés o un regalo con historia. Llegan por pauta en Instagram/Facebook, nunca han estado en Pasto, y su miedo principal es que la pieza llegue rota.

**Compradores de encargo:** personas que quieren una figura grande pintada a mano para decoración, regalo corporativo o fecha especial. Llegan con una foto o una idea, no con un SKU.

**Compradores de pesebre (estacional, septiembre–diciembre):** familias que arman pesebre cada Navidad y quieren figuras de cerámica reales, no plástico importado. **Compran el pesebre ya pintado**, eligiendo tamaño según el espacio de la casa, y se despacha a todo el país. Repiten año tras año ampliando el suyo. Es la línea con mayor demanda observada por el negocio.

**Clientes de restauración:** personas con una pieza rota o deteriorada que tiene valor sentimental o patrimonial —una figura heredada, una imagen religiosa, un pesebre de la familia. No están comparando precios: están buscando a alguien que sepa. Llegan con fotos del daño y una historia.

**Operadores del negocio (usuarios internos):** la familia propietaria, con poco manejo técnico. Cualquier panel administrativo debe funcionar sin capacitación formal y sin vocabulario de e-commerce.

## Product Purpose

Llevar a la web un taller de cerámica con 40 años de operación en Pasto para: (1) vender más allá del alcance físico del local, (2) convertir producto suelto (figura en bizcocho, pincel, pintura) en una experiencia empaquetada con margen mayor —el kit de taller en casa—, y (3) crear ingresos que no dependan de que el cliente entre al local.

Éxito de la Fase 1: primeras ventas online reales en Pasto/Nariño en 4-8 semanas, con al menos un pedido nacional entregado sin rotura. Éxito de la Fase 2: repetición de compra de insumos y figuras en blanco por parte de compradores de kits.

## Positioning

El producto no es "cerámica"; es **el taller completo de cerámica, disponible en cuatro formas**: dentro de una caja (kit), por encargo (pieza grande), por temporada (pesebre) y hacia atrás en el tiempo (restauración). Un competidor puede importar figuras genéricas o vender pintura suelta, pero no puede copiar: 40 años de fabricación propia en Pasto (moldes, hornos, bizcocho propio — no reventa), la mano que pinta cada pieza, la capacidad de enseñar la técnica, y **la de reparar una pieza que otro fabricó**. La cadena completa —molde, horno, pincel, pintura, enseñanza y restauración— vive en una sola familia.

La restauración es la prueba más fuerte del oficio y la más difícil de imitar: quien puede devolverle la forma y el color a una pieza rota sabe de cerámica más que quien solo la vende. Comercialmente es también el mejor generador de confianza: un cliente que entrega una pieza heredada ya confió con algo irreemplazable.

## Operating Context

- Fabricación propia: vaciado en molde, quema a bizcocho, pintura a mano. Los tiempos de producción están atados al horno, no a un almacén.
- Venta actual: presencial en el local de Pasto, con relación directa y de confianza con el cliente.
- Canal de cierre esperado por el comprador colombiano: WhatsApp. La web debe alimentar WhatsApp, no competir con él.
- Medios de pago que el comprador espera: PSE, Nequi, Daviplata, tarjetas, y contraentrega en la región.
- Logística: transportadoras nacionales (Servientrega, Coordinadora, Interrapidísimo) con riesgo alto de rotura para cerámica; mensajería local o retiro en el taller para Pasto.
- Talleres prácticos presenciales ya existen como actividad del negocio.

## Capabilities and Constraints

**Capacidades confirmadas:** fabricación de figuras en bizcocho y pintadas, venta de pinceles e insumos, dictado de talleres prácticos presenciales, **fabricación de pesebres navideños completos, pintados y en varios tamaños, con envío a todo el país**, y **restauración experta de piezas de cerámica** dañadas o deterioradas.

**Escala:** es **el taller de cerámica más grande de Pasto**. Esto no es un adjetivo de marketing sino un hecho de capacidad instalada: sostiene el catálogo amplio, la producción por lotes, los pesebres completos y las piezas grandes por encargo. Es el argumento que ningún competidor local puede igualar y debe estar presente en la página de Nosotros y en el argumento de venta de encargos y pesebres.

**Catálogo de kits (5 referencias, tres niveles):** tres kits de principiante diferenciados por temática —**santos e imágenes religiosas**, **anime**, y **objetos de uso en la casa**—, más un **kit intermedio** y un **kit avanzado** diferenciados por técnica y complejidad de pieza. La temática es lo que hace elegir al principiante; la técnica es lo que hace subir de nivel.

**Catálogo de piezas a pedido:** es un catálogo **creciente**, alimentado por el dueño de forma incremental. La web debe permitir agregar piezas sin tocar código de interfaz: una lista de datos con foto, nombre, tamaño y técnica.

**Restricciones confirmadas:**
- **No se puede prometer reemplazo gratuito por rotura en flete.** El negocio no puede sostener ese costo. La política de envío debe construirse sobre embalaje verificable, seguro de transportadora con valor declarado y gestión de la reclamación por parte del taller — no sobre una promesa de reposición sin costo.
- La línea de pesebres es estacional: la demanda se concentra entre septiembre y diciembre y la producción debe planearse con meses de anticipación por el tiempo de horno.
- La restauración no es escalable ni estandarizable: cada pieza es un caso, se cotiza tras ver fotos y no admite precio de lista ni checkout.
- Stack: Next.js con código propio; pasarela Wompi (PSE, Nequi, Daviplata, tarjeta). Sin plataforma SaaS de por medio.
- Operación diaria a cargo de la familia, con poco manejo técnico: el panel administrativo debe ser un formulario, no un ERP.
- Presupuesto bajo (orden de magnitud: menos de 2M COP totales) y ventana de 4-8 semanas hasta la primera venta online.
- Fase 1 geográfica: Pasto y región. Fase 2: envíos nacionales en Colombia.

**Decisiones explícitamente abiertas (no inventar):**
- Nombre comercial, logo e identidad de marca: NO definidos.
- Catálogo real: SKUs, inventario, costos y precios NO están ordenados todavía.
- Transportadora y tarifas de envío: sin definir.
- Contenido de cursos/tutoriales: sin producir.
- Datos fiscales, régimen y facturación: sin confirmar.

## Brand Commitments

Único activo de marca confirmado: **40 años de tradición familiar en Pasto (Nariño)** y la fabricación propia. Nombre, logo, paleta y tipografía están sin definir y se establecerán en el trabajo de identidad; ninguna restricción visual ha sido fijada por el usuario.

## Evidence on Hand

- **Existe:** fotografía de producto usable (calidad y cantidad por auditar).
- **Existe (pendiente de entrega):** fotografía de un pesebre completo ya vendido. Es el activo visual más valioso del negocio hoy: prueba de capacidad, de escala y de acabado en una sola imagen. Debe ocupar un lugar de honor en la web, no una galería secundaria.
- **Falta y es crítico:** fotografías de antes/después de restauraciones reales. Sin ellas, la línea de restauración es una afirmación sin prueba.
- **No existe — no fabricar:** testimonios de clientes, número de estudiantes o ventas, seguidores en redes sociales, reseñas, premios, alianzas, cifras de facturación, y cualquier dato de tráfico o conversión. La antigüedad (40 años) y la fabricación propia son las únicas afirmaciones verificables hoy.
- Cuentas de Instagram/Facebook con audiencia: NO confirmadas.

## Product Principles

1. **La confianza se gana mostrando la mano, no afirmándola.** Con cero reseñas online, la prueba disponible es el proceso: el horno, el molde, el pincel, la caja empacada. Todo lo que se muestre debe ser real y fotografiable hoy.
2. **La web abre, WhatsApp cierra.** Ningún flujo puede exigir que el comprador abandone su canal de confianza; la web reduce fricción hasta el punto de cierre y entrega contexto al chat.
3. **El miedo a la rotura es el bloqueador número uno de la venta nacional.** Empaque y garantía no son letra pequeña: son argumento de venta de primer nivel.
4. **La familia debe poder operar el negocio sin ayuda técnica.** Una función que exige a un desarrollador para publicar un producto es una función que no existe.
5. **Un kit vendido es el inicio de una relación, no el fin de una transacción.** Cada pieza física debe abrir la puerta al siguiente consumo: insumos, figuras en blanco, cursos.

## Accessibility & Inclusion

Audiencia mayoritariamente móvil, con conexiones variables y usuarios adultos mayores entre los compradores locales. Requisitos derivados: tamaño de texto legible sin zoom, objetivos táctiles amplios, contraste alto bajo luz de día, y funcionamiento aceptable en 3G/4G con imágenes pesadas de producto.
