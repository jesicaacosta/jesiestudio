export const TIPOS = [
  {
    id: "indumentaria",
    t: "Indumentaria",
    d: "Remeras, buzos, tote bags y todo lo que es de tela.",
  },
  { id: "tazas", t: "Tazas", d: "Tazas de cerámica personalizadas." },
  { id: "fav", t: "♥ Favoritos", d: "Lo que marcaste con el corazón." },
];

// 5) SERVICIOS COMO PRODUCTOS.
export const SERV = [
  {
    id: "grafico",
    ic: "✳",
    n: "Diseño gráfico",
    tags: ["marca", "estampar"],
    d: "Diseño y adaptación de piezas visuales para emprendimientos y marcas.",
    inc: [
      "Diseño de estampas",
      "Adaptación de imágenes",
      "Piezas gráficas",
      "Preparación de archivos para impresión",
    ],
    req: "Referencias, medidas, textos, imágenes y formato de entrega.",
    plazo: "A definir según la complejidad.",
    v: [
      { n: "Estampa", d: "Diseño para prendas" },
      { n: "Pieza gráfica", d: "Redes, flyers, etiquetas…" },
      { n: "Adaptación de imagen", d: "Ajuste de tus archivos" },
      { n: "Preparación para imprimir", d: "Archivos listos" },
    ],
    ex: [{ n: "Variantes de color" }, { n: "Archivos fuente editables" }],
    unidad: "piezas",
    ph: "Ej: estampa para remera de mi marca, estética editorial, colores tierra, te paso referencias…",
  },
  {
    id: "dtf",
    ic: "▣",
    n: "Bajada de plancha DTF",
    tags: ["estampar"],
    d: "Servicio de impresión DTF para llevar tus diseños a prendas.",
    inc: [
      "Recepción de archivos",
      "Revisión básica",
      "Bajada de plancha",
    ],
    req: "Archivo, medidas, cantidad y especificaciones de impresión.",
    plazo: "A confirmar según cantidad y producción.",
    pn: "Precios por unidad y por mayor",
    v: [
      { n: "Por unidad", d: "Pedidos chicos" },
      { n: "Por mayor", d: "Pedidos grandes" },
    ],
    ex: [{ n: "Retoque o vectorizado del diseño" }],
    unidad: "unidades",
    ph: "Ej: 12 remeras, estampa en el pecho de 20 cm, te paso el archivo por Drive…",
  },
  {
    id: "pliegos",
    ic: "▧",
    n: "Diseño y armado de pliegos DTF",
    tags: ["estampar"],
    d: "Organizo y preparo tus diseños para aprovechar el espacio de impresión.",
    inc: [
      "Ajuste de medidas",
      "Distribución y composición",
      "Armado de pliego",
    ],
    req: "Diseños originales, medidas y especificaciones.",
    plazo: "Según la cantidad y la complejidad.",
    v: [
      { n: "Armado de pliego", d: "Con tus diseños ya listos" },
      { n: "Diseño + armado", d: "Yo preparo las estampas" },
    ],
    ex: [{ n: "Retoque de diseños" }],
    unidad: "pliegos",
    ph: "Ej: 8 estampas distintas, pliego de 58 cm de ancho, te paso los archivos en PNG…",
  },
  {
    id: "web",
    ic: "⌘",
    n: "Diseño de páginas web",
    tags: ["marca", "web"],
    d: "Diseño y desarrollo de sitios web para emprendimientos y marcas. ¿Te gusta esta web? Puedo hacer la tuya.",
    inc: [
      "Diseño visual",
      "Estructura y secciones",
      "Adaptación responsive (celu, tablet y compu)",
    ],
    req: "Textos, imágenes, identidad, dominio y funcionalidades que necesitás.",
    plazo: "A definir por proyecto.",
    nota: "En el presupuesto te detallo con qué tecnologías se hace tu web y qué alcance tiene.",
    portfolio: "https://jesiedicion.netlify.app/",
    v: [
      { n: "Landing page", d: "Una página enfocada" },
      { n: "Sitio web", d: "Varias secciones" },
      { n: "Tienda online", d: "Para vender tus productos" },
    ],
    ex: [
      { n: "Asesoría de dominio y hosting" },
      { n: "Redacción de textos" },
    ],
    unidad: "proyectos",
    ph: "Ej: tienda de velas con 15 productos, quiero algo parecido a esta web…",
  },
];
// Filtros rápidos "¿Qué necesitás?"
export const NEED = [
  { k: "estampar", t: "Estampar ropa" },
  { k: "marca", t: "Armar mi marca" },
  { k: "web", t: "Tener una web" },
];

// 7) GALERÍA: agrupado por tipo de prenda, sin precios ni variantes.
export const P = [
  {
    n: "Remeras (Corte clásico y mujer)",
    tipo: "indumentaria",
    d: "Remeras confeccionadas en algodón peinado. Ideales para estampar tu logo, diseños literarios, bandas de rock o lo que se te ocurra. Deslizá para ver algunas estampas.",
    im: [
      "img/ESTAMPAS/LITERARIAS/orgullo-n.jpg",
      "img/ESTAMPAS/ROCK/indio-b.jpg",
      "img/ESTAMPAS/ROCK/stones.png",
      "img/ESTAMPAS/LITERARIAS/ORGULLO3.png",
      "img/ESTAMPAS/LITERARIAS/lit.png",
    ],
  },
  {
    n: "Buzos Canguro",
    tipo: "indumentaria",
    d: "Buzos canguro de friza clásica con diseño personalizado. Súper abrigados y cómodos. Contame tu idea y la armamos.",
    im: ["img/canguro.jpg", "img/stock/malvinas.jpg"],
  },
  {
    n: "Musculosas y Baby Tees",
    tipo: "indumentaria",
    d: "Prendas de corte al cuerpo en algodón 100% peinado. Con mayor gramaje y excelente caída.",
    im: ["img/ESTAMPAS/LITERARIAS/romantasy-crop.jpg"],
  },
  {
    n: "Tote Bags",
    tipo: "indumentaria",
    d: "Bolsas de lienzo crudo personalizadas. Elegí la estampa que más te guste para llevar a todos lados.",
    im: ["img/tote/TOTE-MESSI.jpg", "img/tote/TOTE-PASTOR.jpg"],
  },
  {
    n: "Tazas de cerámica",
    tipo: "tazas",
    d: "Tazas de cerámica personalizadas. Pueden ir con fotos, ilustraciones, textos o el logo de tu emprendimiento.",
    im: ["img/tazas/2.jpg", "img/tazas/1.jpg", "img/tazas/3.jpg"],
  },
  {
    n: 'Buzo "Malvinas"',
    tipo: "indumentaria",
    d: "Buzo canguro con estampa de Malvinas. Friza rustica y diseño exclusivo. Ideal para los que quieren llevar la historia en el pecho.",
    im: ["img/stock/malvinas.jpg"],
    stock: true,
  },
];

export const FLOW = [
  {
    t: "Consulta",
    d: "Me contás qué necesitás: desde el carrito de esta web, por Instagram o por WhatsApp.",
  },
  {
    t: "Esperando archivos",
    d: "Me pasás lo que haga falta: archivos, medidas, textos, imágenes y referencias.",
  },
  {
    t: "Diseño / preparación",
    d: "Reviso lo que me enviaste y diseño, preparo o armo lo que corresponda.",
  },
  {
    t: "Aprobado",
    d: "Te muestro cómo quedó (y el presupuesto si era a cotizar). Ajustamos hasta que esté aprobado.",
  },
  {
    t: "En producción",
    d: "Con todo aprobado, paso a producir: bajo la plancha, imprimo o desarrollo tu web.",
  },
  {
    t: "Listo para retirar",
    d: "Tu pedido está terminado. Te aviso para coordinar el retiro o el envío.",
  },
  {
    t: "Entregado",
    d: "Pedido entregado. Si necesitás algo más, ya sabés dónde encontrarme.",
  },
];

export const INFO = {
  srv: {
    cards: [
{
  t: "Pagos",
  d: "Pagás por transferencia. En los servicios con precio fijo ves el total en el carrito; los “a cotizar” te los presupuesto por mensaje y recién ahí pagás. Según el trabajo se acuerda seña o pago total. En esta web no se cobra nada.",
},
{
  t: "Plazos",
  d: "Dependen de la cantidad y de la complejidad de cada trabajo, por eso no hay un tiempo fijo: te lo confirmo en el presupuesto. En DTF, según cantidad y producción.",
},
{
  t: "Entrega",
  d: "Los trabajos digitales (diseño, pliegos, webs) se entregan online. Lo que se produce, como las planchas DTF, te aviso cuando está listo para retirar; el envío lo coordinamos.",
},
    ],
    faq: [
{
  q: "¿Cómo pido un servicio?",
  a: "Elegí el servicio, configurá paquete y extras, escribí tu brief y agregalo al carrito. Después mandame el pedido por WhatsApp o Instagram (o copialo y pegalo) y te respondo con los próximos pasos.",
},
{
  q: "¿Qué significa “a cotizar”?",
  a: "Que el precio depende de tu proyecto (cantidad, complejidad, tiempos). Lo agregás igual al carrito con tu brief y yo te paso el presupuesto por mensaje antes de que pagues nada.",
},
{
  q: "¿Qué necesito para empezar?",
  a: "<ul><li><b>Diseño gráfico:</b> referencias, medidas, textos, imágenes y formato de entrega.</li><li><b>Bajada de plancha DTF:</b> archivo, medidas, cantidad y especificaciones de impresión.</li><li><b>Pliegos DTF:</b> tus diseños originales, medidas y especificaciones.</li><li><b>Web:</b> textos, imágenes, identidad, dominio y funcionalidades que necesitás.</li></ul>",
},
{
  q: "¿Qué diferencia hay entre bajada de plancha y armado de pliegos?",
  a: "La bajada de plancha es la impresión DTF para llevar tu diseño a prendas. El armado de pliegos es organizar varios diseños en un mismo pliego, ajustando medidas y distribución, para aprovechar el espacio de impresión.",
},
{
  q: "¿Hay precio por mayor?",
  a: "Sí: en la bajada de plancha DTF hay precio por unidad y precio por mayor. Elegí la modalidad en el configurador y te confirmo el valor según tu cantidad.",
},
{
  q: "¿Cómo sé en qué etapa está mi pedido?",
  a: "Te voy avisando por mensaje en cada etapa: consulta, archivos, diseño o preparación, aprobación, producción y entrega. Podés verlas en la sección “Cómo trabajamos”.",
},
{
  q: "¿Con qué se hace mi web?",
  a: "En el presupuesto te detallo con qué tecnologías se hace y qué alcance tiene cada proyecto, para que sepas exactamente qué recibís.",
},
    ],
  },
  pro: {
    cards: [
{
  t: "Pedidos y Pagos",
  d: "Todo lo que es indumentaria y tazas se hace a pedido y se encarga contactándome directamente por mensaje privado. Los precios te los paso actualizados al momento de la consulta.",
},
{
  t: "Envíos",
  d: "Hago envíos. El costo depende del destino y lo coordinamos por mensaje. (¡No está incluido en el presupuesto de los productos!)",
},
{
  t: "Retiro",
  d: "Podés retirar por mi taller. Coordinamos día y lugar por mensaje cuando tu pedido esté listo.",
},
    ],
    faq: [
{
  q: "¿Cómo hago un pedido?",
  a: "Escribime a Instagram contándome qué prenda querés y con qué diseño. Yo te confirmo viabilidad, precio y coordinamos todo por ahí.",
},
{
  q: "¿Cuánto tarda un pedido personalizado?",
  a: "De 10 a 15 días hábiles es el tiempo que recomendamos. Dependiendo del producto y la cantidad puede ser antes, pero siempre consultá. Apenas me escribís te confirmo el tiempo estimado.",
},
{
  q: "¿Puedo pedir un diseño propio?",
  a: "Sí. Contame tu idea (una referencia, una frase, un nombre, un chiste que solo entienden ustedes) o mandame tu diseño, y lo llevo a la prenda que mejor funcione. Si querés que lo diseñe desde cero, también te lo presupuesto.",
},
{
  q: "¿Cómo elijo mi talle?",
  a: "Cuando me escribas, te paso la tabla de talles de la prenda que hayas elegido para que puedas comparar con una tuya.",
},
    ],
  },
};
