/**
 * Business Context AI · services content.
 * Single source for the home page (/) and the /servicios/pdf one-pager, so the two never drift apart.
 */

export const BRAND = {
  name: 'Business Context AI',
  email: 'mark@businesscontext.ai',
  site: 'businesscontext.ai',
  pageUrl: 'https://businesscontext.ai',
  pdfPath: '/business-context-ai-servicios.pdf',
  /** Booking page for every "Agendar una llamada" button. */
  callUrl: 'https://cal.com/team/lexnovo/adopcion-de-ia',
}

/** Headline numbers of the offer, in USD. Single source for every page that quotes a price. */
export const OFFER = {
  semanasPorProceso: 2,
  esfuerzoEquipo: '1 a 4 horas por proceso',
  diasSalida: 90,
  desde: '$2,750',
}

export const PLANS = {
  automatizacion: {
    tag: 'Servicio 1 · Plan mensual',
    name: 'Automatización de procesos',
    price: '$2,750',
    priceNote: 'al mes, 1 proceso nuevo al mes',
    items: [
      { title: '1 proceso nuevo cada mes', text: 'Lo mapeamos, lo construimos y lo ponemos en producción en 2 semanas.' },
      { title: 'Soporte de todo lo construido', text: 'Monitoreo y ajustes cuando cambian sus sistemas o los modelos de IA.' },
      { title: 'Capacitación y adopción', text: 'Acompañamos a su equipo de 4 a 6 semanas, hasta que el proceso se convierte en rutina.' },
    ],
    notes: [
      'Año 1: $110,880 ahorrados por $36,750 invertidos (3.0×).',
      'Soporte incluido hasta 6 procesos activos; cada uno adicional, $250/mes.',
      '¿Más volumen? 2 procesos al mes por $4,500.',
    ],
  },
  dashboards: {
    tag: 'Servicio 2 · Plan mensual',
    name: 'Dashboards siempre al día',
    price: '$5,500',
    priceNote: 'al mes, todo incluido',
    items: [
      { title: 'Datos e infraestructura', text: 'ETL, data warehouse y visualización: construimos y operamos todo el flujo de datos.' },
      { title: 'Mantenimiento', text: 'Monitoreo diario de las cargas, actualizaciones y corrección de errores.' },
      { title: 'Bolsa de 4 reportes al mes', text: 'Reportes nuevos o cambios, hechos por nuestro equipo sin costo extra.' },
    ],
    notes: [
      'Año 1: $135,300 ahorrados por $66,000 invertidos (2.0×).',
      'Contrato de 12 meses, con salida sin penalidad en el día 90.',
    ],
  },
  ambos: {
    name: 'Ambos planes',
    price: '$7,200',
    priceNote: 'al mes, automatización y dashboards',
  },
}

/** Fully loaded hourly cost per role (USD), as used in the pitch deck. */
export const HOURLY_RATES = [
  { key: 'operativo', label: 'Personal operativo', rate: 6 },
  { key: 'analista', label: 'Analistas y contadores', rate: 10 },
  { key: 'ejecutivo', label: 'Ejecutivos', rate: 60 },
] as const

export type RoleKey = typeof HOURLY_RATES[number]['key']

/** First-year return table, verbatim from the pitch deck. */
export const ROI_TABLE = {
  rows: [
    { plan: 'Automatización', source: '1 proceso nuevo al mes. Cada uno elimina 280 h/mes de trabajo operativo.', ahorro: '$110,880', inversion: '$36,750', retorno: '3.0×' },
    { plan: 'Dashboards', source: '600 h/mes menos armando reportes y 100 h/mes de ejecutivos buscando cifras.', ahorro: '$135,300', inversion: '$66,000', retorno: '2.0×' },
    { plan: 'Ambos planes', source: 'Al mes 12 ahorran $30,800 cada mes, por $7,200.', ahorro: '$246,150', inversion: '$90,150', retorno: '2.7×' },
  ],
  footnote: 'Primer año. Empresa de 1,000 a 3,000 empleados. Costo por hora con prestaciones: personal operativo $6, analistas y contadores $10, ejecutivos $60.',
}

export const CERTEZA = [
  { label: 'Resultado', text: 'Horas y dinero recuperados cada mes.' },
  { label: 'Rapidez', text: 'Cada proceso en producción en 2 semanas.' },
  { label: 'Esfuerzo', text: '1 a 4 h de su equipo por proceso. Nosotros construimos, operamos y mantenemos.' },
  { label: 'Certeza', text: 'Si a los 90 días no ve las horas acordadas, cancela sin penalidad.' },
]

export const SUPPORT = {
  rows: [
    { when: 'Lunes a viernes, 7:00 a 22:00', channels: 'WhatsApp, correo, Teams o Slack y videollamada', response: 'Menos de 2 horas' },
    { when: 'Sábado, 9:00 a 13:00', channels: 'WhatsApp y correo', response: 'Menos de 4 horas' },
    { when: 'Fuera de horario, domingos y feriados', channels: 'WhatsApp, solo incidentes críticos', response: 'Menos de 4 horas' },
  ],
  footnote: 'Horario de Guatemala (GMT-6). Incidente crítico: un proceso o un dashboard detenido. Además, una reunión mensual de seguimiento.',
}

export const SECURITY = [
  { title: 'Sus datos, aislados', text: 'El data warehouse vive en su nube o en un entorno dedicado solo a su empresa.' },
  { title: 'Acceso mínimo', text: 'Solo lectura a sus sistemas, usuarios con nombre y registro de cada acceso.' },
  { title: 'Confidencialidad', text: 'Firmamos un acuerdo de confidencialidad antes de ver un solo dato.' },
  { title: 'Sin dependencia', text: 'Si cancela, le entregamos el código, los datos y los dashboards, documentados.' },
]

/** Presets for the /calculadora savings calculator. Illustrative defaults; the visitor adjusts them. */
export type RoiProcess = {
  id: string
  title: string
  description: string
  unidad: string
  volumenMes: number
  minutosPorUnidad: number
  rol: RoleKey
  pctAutomatizable: number
}

export const ROI_PROCESSES: RoiProcess[] = [
  { id: 'ordenes', title: 'Ingreso de órdenes de compra', description: 'Pedidos que llegan por correo, PDF o WhatsApp y alguien digita uno por uno en el sistema.', unidad: 'pedidos', volumenMes: 1500, minutosPorUnidad: 12, rol: 'operativo', pctAutomatizable: 85 },
  { id: 'facturas-oc', title: 'Cruce de facturas con orden y recepción', description: 'Comparar cada factura de proveedor contra la orden de compra y la recepción antes de pagar.', unidad: 'facturas', volumenMes: 1200, minutosPorUnidad: 15, rol: 'analista', pctAutomatizable: 80 },
  { id: 'conciliacion', title: 'Conciliación bancaria', description: 'Cuadrar los movimientos del banco contra la contabilidad, línea por línea.', unidad: 'movimientos', volumenMes: 3000, minutosPorUnidad: 3, rol: 'analista', pctAutomatizable: 75 },
  { id: 'cobros', title: 'Seguimiento de cobros', description: 'Revisar facturas vencidas, enviar recordatorios y registrar las promesas de pago.', unidad: 'facturas', volumenMes: 800, minutosPorUnidad: 10, rol: 'operativo', pctAutomatizable: 70 },
  { id: 'exportacion', title: 'Documentos de exportación', description: 'Facturas comerciales, listas de empaque y certificados armados y revisados para cada embarque.', unidad: 'embarques', volumenMes: 120, minutosPorUnidad: 180, rol: 'analista', pctAutomatizable: 70 },
  { id: 'servicio', title: 'Preguntas repetitivas de clientes', description: 'Estado del pedido, precios y horarios: las mismas consultas por chat, correo o teléfono todo el día.', unidad: 'consultas', volumenMes: 4000, minutosPorUnidad: 6, rol: 'operativo', pctAutomatizable: 60 },
  { id: 'gastos', title: 'Registro de gastos y viáticos', description: 'Fotos de facturas y recibos que alguien revisa, clasifica y registra en contabilidad.', unidad: 'comprobantes', volumenMes: 1000, minutosPorUnidad: 8, rol: 'operativo', pctAutomatizable: 80 },
  { id: 'maestros', title: 'Alta de clientes y proveedores', description: 'Pedir documentos, validar datos fiscales y crear el registro en el sistema.', unidad: 'altas', volumenMes: 300, minutosPorUnidad: 30, rol: 'analista', pctAutomatizable: 70 },
  { id: 'reportes', title: 'Reportes semanales en Excel', description: 'Exportar datos de varios sistemas, pegarlos en Excel y cuadrarlos a mano cada semana.', unidad: 'reportes', volumenMes: 40, minutosPorUnidad: 240, rol: 'analista', pctAutomatizable: 80 },
]

export const HERO = {
  eyebrow: 'Automatización de procesos con IA',
  title: 'De días a minutos: automatización con IA.',
  lead: 'Procesos automáticos y dashboards siempre al día, operados por nosotros. Con una cuota fija al mes, ponemos un proceso nuevo en producción cada mes. La IA hace lo repetitivo y su equipo solo revisa y aprueba.',
  cta: 'Agendar una llamada',
  freeCta: 'Empiece gratis: próxima capacitación',
}

/**
 * Social proof. Everything here is optional: the proof strip only shows what is filled in.
 * Only put real numbers and quotes (with permission) here.
 */
export const PROOF = {
  /** Total people who attended the free courses, e.g. 85 */
  personasCapacitadas: null as number | null,
  /** Companies represented, e.g. 30 */
  empresas: null as number | null,
  /** Industries of attendees and clients, e.g. ['Agroexportación', 'Legal', 'Distribución'] */
  industrias: [] as string[],
  testimonios: [] as { quote: string, name: string, role: string }[],
}

export const BEFORE_AFTER = {
  before: [
    'Alguien copia datos de correos y PDFs al sistema, a mano.',
    'Los errores se descubren cuando el cliente o el proveedor reclama.',
    'Los reportes se arman cada semana en Excel y ya llegan viejos.',
    'Si la persona clave sale de vacaciones, el proceso se detiene.',
  ],
  after: [
    'La IA lee, valida y registra. Su equipo solo revisa y aprueba.',
    'Las diferencias se marcan antes de que salgan de la empresa.',
    'Los dashboards se actualizan solos, todos los días.',
    'El proceso corre igual, con o sin la persona clave.',
  ],
}

export const STEPS = [
  {
    title: 'Elija su plan',
    text: 'Automatización, dashboards o ambos, con una cuota fija al mes.',
  },
  {
    title: 'Construimos en semanas',
    text: 'Cada proceso en producción en 2 semanas. Los dashboards, el primer mes. Su equipo invierte de 1 a 4 horas por proceso.',
  },
  {
    title: 'Su equipo lo adopta',
    text: 'Capacitación incluida y soporte continuo de todo lo construido.',
  },
]

export type ProcessExample = {
  title: string
  subtitle: string
  before: string
  after: string
  flow: string[]
}

export const EXAMPLES: ProcessExample[] = [
  {
    title: 'Procure to Pay',
    subtitle: 'De la requisición al pago',
    before: 'Requisiciones por correo, cotizaciones en hojas sueltas y facturas que alguien compara a mano contra la orden de compra.',
    after: 'Cada factura se cruza sola con la orden y la recepción. Solo llegan a revisión las que no cuadran.',
    flow: ['Requisición', 'Orden de compra', 'Recepción', 'Factura', 'Pago'],
  },
  {
    title: 'Ingreso de órdenes de compra',
    subtitle: 'De correo, PDF o WhatsApp al sistema',
    before: 'Los pedidos llegan en todos los formatos y alguien los digita uno por uno en el sistema.',
    after: 'La IA lee el pedido, valida cliente, producto y precio, y lo deja listo en su sistema para aprobar.',
    flow: ['Correo / PDF / WhatsApp', 'Lectura con IA', 'Validación', 'Pedido en su sistema'],
  },
  {
    title: 'Logística de exportación e importación',
    subtitle: 'Documentos, aduana y seguimiento',
    before: 'Facturas comerciales, listas de empaque y certificados que se arman y revisan a mano para cada embarque.',
    after: 'Los documentos se generan desde la orden, se revisan contra los requisitos y el equipo recibe alertas del estado de cada embarque.',
    flow: ['Orden', 'Documentos de embarque', 'Revisión', 'Seguimiento y alertas'],
  },
  {
    title: 'Servicio al cliente',
    subtitle: 'Chat, correo y voz',
    before: 'Las mismas preguntas todo el día: estado del pedido, precios, horarios. Los clientes esperan y el equipo se satura.',
    after: 'Un agente responde al instante con la información de su empresa, por chat, correo o voz, y pasa a una persona lo que lo requiere.',
    flow: ['Pregunta del cliente', 'Agente con sus datos', 'Respuesta', 'Escala a una persona'],
  },
]

export const TOOLS = [
  { name: 'Claude', note: 'Agentes', src: '/logos/claude.svg' },
  { name: 'Grok Bot', note: 'Agentes', src: '/logos/grok.svg' },
  { name: 'n8n', note: 'Flujos', src: '' },
  { name: 'ElevenLabs', note: 'Voz', src: '' },
  { name: 'Código a la medida', note: 'Integraciones', src: '' },
]

export const DATA_SECTION = {
  bridgeEyebrow: 'Además de automatizar procesos',
  bridgeTitle: 'Cada proceso que automatizamos genera datos. El siguiente paso es usarlos para la toma de decisiones.',
  name: 'Datos unificados y dashboards al día',
  eyebrow: 'Servicio · Datos unificados y dashboards al día',
  title: 'Una sola verdad, siempre actualizada, sin armar reportes a mano.',
  lead: 'Sus datos viven en el sistema contable, en hojas de Excel, en el CRM y en correos. Los unimos en un solo lugar, construimos dashboards que se actualizan solos y le damos a sus agentes de IA acceso seguro a esa información, para que cualquier persona del equipo pueda preguntarle a su empresa y recibir la respuesta con números.',
  steps: [
    { title: 'Todos sus datos en un solo lugar', text: 'Conectamos su sistema contable o ERP, sus hojas de Excel, el CRM y otras fuentes. Los datos se copian solos cada día a un lugar central y seguro. Nadie vuelve a copiar y pegar para cuadrar cifras.' },
    { title: 'Dashboards siempre al día', text: 'Ventas, compras, inventario, cobros y márgenes con datos de hoy, no de la semana pasada. Cada área ve sus números y la gerencia ve el total.' },
    { title: 'Pregúntele a su empresa', text: '«¿Qué clientes compraron menos este mes?» Sus agentes de IA, como Grok Bot o Claude, responden con sus datos reales, no con suposiciones.' },
  ],
  problem: 'Hoy la información vive en sistemas que no se hablan entre sí. Para responder una pregunta simple, alguien exporta datos, los pega en Excel y los cuadra a mano. Cuando el reporte llega, ya está viejo, y cada área tiene su propia versión de los números.',
  outcomes: [
    'Una sola versión de los números para toda la empresa',
    'Reportes que antes tomaban días, listos cada mañana',
    'Alertas cuando algo se sale de lo normal: inventario bajo, cobros atrasados, márgenes que caen',
    'Agentes de IA que responden con sus datos, con acceso controlado por usuario',
    'Nosotros mantenemos las conexiones: si un sistema cambia, lo ajustamos',
  ],
  questions: [
    '¿Cuál es nuestro margen real por cliente este trimestre?',
    '¿Qué facturas de proveedores vencen esta semana?',
    '¿Qué productos están por debajo del inventario mínimo?',
  ],
}

export const TRAINING = {
  eyebrow: 'Capacitaciones',
  title: 'Empiece gratis. Cuando quiera, lo llevamos a su empresa.',
  freeTitle: 'Gratis y en línea, para cualquiera',
  freeLead: 'Una hora, cada pocas semanas, alternando Claude y agentes de IA con Grok Bot. Es la mejor forma de conocernos antes de contratar algo.',
  companyTitle: 'A la medida, para su equipo',
  lead: 'Diseñamos cada capacitación con los procesos, documentos y sistemas de su empresa. Su equipo practica con su propio trabajo, no con ejemplos de otras industrias, y se lleva instrucciones y flujos que puede usar al día siguiente.',
  points: [
    { title: 'Conectada a sus herramientas', text: 'Su sistema contable, Office o Google, WhatsApp, y el asistente de IA que ya usa su empresa.' },
    { title: 'Por área', text: 'Finanzas, compras, logística, ventas y servicio al cliente, cada una con sus casos.' },
    { title: 'Con reglas claras', text: 'Qué datos se pueden usar, qué revisa siempre una persona y qué no se permite.' },
  ],
}

export const FAQ = [
  {
    q: '¿Las capacitaciones gratuitas son realmente gratis?',
    a: 'Sí. Duran una hora, son en línea y no tienen costo ni compromiso. Las damos porque es la mejor forma de que nos conozca. Si después quiere automatizar un proceso, agendamos una llamada.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: `Automatización de procesos: ${PLANS.automatizacion.price} al mes, con un proceso nuevo cada mes. Dashboards siempre al día: ${PLANS.dashboards.price} al mes, todo incluido. Ambos planes: ${PLANS.ambos.price} al mes. Precios en dólares.`,
  },
  {
    q: '¿Y si no veo resultados?',
    a: `Si a los ${OFFER.diasSalida} días no ve las horas acordadas, cancela sin penalidad. Y si cancela en cualquier momento, le entregamos el código, los datos y los dashboards, documentados.`,
  },
  {
    q: '¿Cuánto tiempo toma?',
    a: `Cada proceso queda en producción en ${OFFER.semanasPorProceso} semanas. Los dashboards, en el primer mes.`,
  },
  {
    q: '¿Cuánto tiempo necesita mi equipo?',
    a: 'De 1 a 4 horas por proceso, con las personas que lo hacen todos los días. Nosotros construimos, operamos y mantenemos.',
  },
  {
    q: '¿Qué pasa con la confidencialidad de mis datos?',
    a: 'Firmamos un acuerdo de confidencialidad antes de ver un solo dato. El data warehouse vive en su nube o en un entorno dedicado solo a su empresa, con acceso de solo lectura a sus sistemas y registro de cada acceso.',
  },
  {
    q: '¿Tengo que cambiar mi sistema o comprar software nuevo?',
    a: 'No. Construimos sobre lo que ya usa. Elegimos la herramienta según su proceso y su preferencia, no al revés.',
  },
]

export const CTA = {
  title: '¿Qué proceso le quita más horas a su equipo?',
  text: 'Cuéntenos cuál es. Le respondemos en un día hábil con una propuesta de plan mensual y el primer proceso a automatizar.',
}
