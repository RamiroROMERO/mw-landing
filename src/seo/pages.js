// Contenido SEO del sitio. Cada entrada genera una pagina HTML estatica en el build
// (scripts/prerender.mjs) con su titulo, descripcion, canonical y datos estructurados.
import { moduleDetails } from '../modulesData.js';

export const SITE = 'https://evcode.cloud';

// Medidas reales de las capturas (ancho, alto): el navegador reserva el espacio y la pagina no "salta" al cargar.
const IMAGE_SIZES = {
  '/screens/dashboard-ventas.png': [1440, 1100],
  '/screens/punto-de-venta.png': [1440, 1320],
  '/screens/inventario-panel.png': [1440, 1100],
  '/screens/rrhh-panel.png': [1440, 1480],
  '/screens/clinicas-panel.png': [1440, 900],
};
export const imageSize = (src) => IMAGE_SIZES[src] || [1440, 900];
export const UPDATED = '2026-12-14';
export const UPDATED_LABEL = '14 de diciembre de 2026';

const featuresOf = (id) => ({
  type: 'list',
  title: 'Qué puedes hacer',
  items: moduleDetails.find((m) => m.id === id).features,
});

// ---- inicio y pagina no encontrada -----------------------------------------------------------
const home = {
  key: 'home',
  path: '/',
  title: 'Multiwork | ERP: facturación, inventario y contabilidad',
  description:
    'Sistema ERP para empresas en Honduras: factura con CAI e ISV, controla inventario y contabilidad en línea, concilia bancos y prepara tus reportes para el SAR.',
};

const notFound = {
  key: 'notfound',
  path: '/404.html',
  title: 'Página no encontrada | Multiwork',
  description: 'La página que buscas no existe o cambió de dirección. Vuelve al inicio de Multiwork.',
  noindex: true,
  sitemap: false,
};

// ---- paginas de contenido --------------------------------------------------------------------
const content = [
  {
    key: 'facturacion-electronica',
    path: '/facturacion-electronica-honduras/',
    short: 'Facturación electrónica y SAR',
    title: 'Facturación electrónica en Honduras y SAR | Multiwork',
    description:
      'Qué cambia con el Acuerdo 739-2026 del SAR y cómo factura Multiwork hoy con CAI e ISV, con libros y reportes listos para tu declaración.',
    kicker: 'Facturación electrónica · SAR',
    h1: 'Facturación electrónica en Honduras: qué cambia y cómo prepararte',
    lead:
      'El SAR publicó el marco legal de la factura electrónica, pero todavía no obliga a nadie y se sigue facturando con CAI. Aquí tienes lo que ya se sabe, lo que falta y cómo factura Multiwork hoy, con tus libros y reportes al día.',
    image: '/screens/dashboard-ventas.png',
    imageAlt: 'Panel de ventas de Multiwork con facturación e ISV al día',
    breadcrumb: 'Facturación electrónica',
    sections: [
      {
        type: 'timeline',
        title: 'Dónde está la normativa (a diciembre de 2026)',
        intro:
          'Resumen de lo publicado hasta la fecha. Es información general: confirma siempre fechas y requisitos con el SAR y con tu contador.',
        items: [
          { date: '11 de noviembre de 2026', t: 'Se firma el Acuerdo 739-2026', d: 'Reforma el reglamento de facturación para dar base legal a los documentos fiscales electrónicos.' },
          { date: '7 de diciembre de 2026', t: 'Se publica en La Gaceta', d: 'Aparece en La Gaceta No. 37,314 y entra en vigor dentro de los 30 días calendario siguientes.' },
          { date: 'Por definir', t: 'Acuerdo de obligatoriedad', d: 'Un acuerdo aparte dirá qué documentos pasan a ser electrónicos, para qué contribuyentes y desde qué fecha. Hoy no hay fecha obligatoria para las empresas en general.' },
          { date: 'Por etapas', t: 'Implementación gradual', d: 'Las autoridades hablan de empezar por un grupo reducido (por ejemplo, profesionales con recibos por honorarios desde enero de 2027) y llegar a las empresas en una etapa posterior.' },
        ],
      },
      {
        type: 'cards',
        title: 'Lo que ya se sabe de la factura electrónica',
        items: [
          { t: 'Firma electrónica avanzada', d: 'Cada documento llevará la firma electrónica avanzada de quien lo emite.' },
          { t: 'Código de autorización', d: 'El SAR autoriza cada emisión con un código de autorización de emisión electrónica.' },
          { t: 'Transmisión en 24 horas', d: 'Los documentos se transmiten al SAR dentro del plazo de los protocolos, que no pasará de 24 horas desde su emisión.' },
          { t: 'Anulación también electrónica', d: 'Anular un documento se hace con otro documento electrónico, transmitido igualmente en 24 horas.' },
          { t: 'Datos del RTN al día', d: 'Para emitir se pedirá tener actualizados el domicilio fiscal, el teléfono y el correo en el RTN, y estar al día con el SAR.' },
          { t: 'Protocolos por publicar', d: 'Los formatos y protocolos técnicos todavía no están publicados; de ellos dependerá cómo se conectan los sistemas.' },
        ],
      },
      {
        type: 'compare',
        title: 'Factura con CAI hoy y factura electrónica después',
        columns: ['', 'Factura con CAI (vigente hoy)', 'Factura electrónica (próxima)'],
        rows: [
          ['Autorización', 'CAI, rango y fecha límite de emisión', 'Código de autorización por documento'],
          ['Respaldo', 'Documento impreso o PDF con CAI', 'Documento electrónico con firma avanzada'],
          ['Entrega al SAR', 'Libros y declaración periódica', 'Transmisión en un máximo de 24 horas'],
          ['Anulación', 'Nota de crédito o anulación interna', 'Documento electrónico de anulación'],
          ['Estado', 'Obligatoria y en uso', 'Marco legal publicado; obligatoriedad por definir'],
        ],
      },
      {
        type: 'cards',
        title: 'Lo que Multiwork hace hoy por tu cumplimiento fiscal',
        items: [
          { t: 'Facturas con CAI e ISV', d: 'Emite facturas al contado o a crédito con correlativo, CAI, rango y fecha límite, con el desglose de gravado, exento, exonerado e ISV.' },
          { t: 'Notas de crédito y débito', d: 'Corrige con notas fiscales que ajustan solas el inventario y la contabilidad. Anular una factura revierte lo que generó.' },
          { t: 'Libros para declarar', d: 'Libros de ventas y de compras y reportes de retenciones en PDF y Excel, con formatos para tu declaración.' },
          { t: 'Comprobantes de retención', d: 'Genera el comprobante con su número fiscal y su contabilidad, sin digitarlo otra vez.' },
          { t: 'Cierres que se respetan', d: 'Los períodos cerrados no se pueden alterar, para que lo que declaraste no cambie después.' },
          { t: 'Todo conectado', d: 'La misma factura mueve inventario y contabilidad, así tus libros siempre cuadran con lo que realmente vendiste.' },
        ],
      },
      {
        type: 'text',
        title: 'Cómo nos preparamos para la factura electrónica',
        paragraphs: [
          'Multiwork sigue de cerca el Acuerdo 739-2026 y los acuerdos que lo desarrollen. Cuando el SAR publique los protocolos técnicos, adaptaremos la emisión de documentos para que puedas pasar a la factura electrónica sin cambiar de sistema ni volver a capturar tu información.',
          'Mientras tanto no prometemos lo que todavía no existe: no hay certificaciones ni protocolos oficiales publicados. Lo que sí tienes hoy es un sistema que factura con CAI, lleva tus libros y mantiene unidos ventas, inventario y contabilidad, que es la base sobre la que se construye cualquier factura electrónica.',
        ],
      },
      {
        type: 'list',
        title: 'Qué puedes hacer desde hoy para llegar preparado',
        items: [
          'Actualiza en el SAR tu domicilio fiscal, teléfono y correo registrados en el RTN.',
          'Verifica que tus clientes y proveedores tengan su RTN correcto en el sistema.',
          'Mantén tu CAI vigente y tu numeración fiscal sin saltos ni duplicados.',
          'Ordena tu catálogo de productos y servicios con sus impuestos bien definidos.',
          'Concilia y cierra tus períodos al día para declarar sin correcciones de último momento.',
          'Elige un sistema que ya integre ventas, inventario y contabilidad, para no duplicar captura.',
        ],
      },
    ],
    faq: [
      { q: '¿Es obligatoria la factura electrónica en Honduras?', a: 'Todavía no para las empresas en general. El Acuerdo 739-2026 dio el marco legal, pero la obligatoriedad se definirá en un acuerdo aparte, con fechas y grupos por etapas. Mientras tanto se sigue facturando con CAI.' },
      { q: '¿Qué es el Acuerdo 739-2026 del SAR?', a: 'Es la reforma al reglamento de facturación que da base legal a los documentos fiscales electrónicos. Se publicó en La Gaceta No. 37,314 el 7 de diciembre de 2026.' },
      { q: '¿Multiwork ya emite factura electrónica certificada por el SAR?', a: 'No, porque los protocolos técnicos del SAR todavía no están publicados. Multiwork factura hoy con CAI e ISV, lleva tus libros y reportes, y se adaptará al formato electrónico cuando el SAR lo defina.' },
      { q: '¿Tengo que cambiar de sistema cuando llegue la factura electrónica?', a: 'La idea es que no. Tus datos de clientes, productos, ventas e inventario ya están en el sistema; la adaptación se hará sobre la misma plataforma.' },
      { q: '¿Qué reportes de Multiwork sirven para la declaración al SAR?', a: 'Libros de ventas y de compras, reportes de retenciones y comprobantes de retención, en PDF y Excel, además del control de períodos.' },
    ],
    related: ['facturacion-inventario-contabilidad', 'impuestos', 'facturacion'],
    disclaimer:
      'Información general basada en lo publicado hasta el ' + UPDATED_LABEL + '. No sustituye la asesoría fiscal ni las disposiciones oficiales del SAR.',
  },
  {
    key: 'facturacion-inventario-contabilidad',
    path: '/facturacion-inventario-contabilidad/',
    short: 'Facturación con inventario y contabilidad',
    title: 'Facturación en línea con inventario y contabilidad | Multiwork',
    description:
      'Cada factura descuenta el inventario y genera su asiento contable al instante. Sin doble digitación y con libros que siempre cuadran.',
    kicker: 'Ventas · Inventario · Contabilidad',
    h1: 'Facturación en línea con inventario y contabilidad: factura una vez, todo se actualiza',
    lead:
      'Cuando facturas en Multiwork, el inventario baja, la cuenta por cobrar o la caja se actualiza y la contabilidad se registra en el mismo momento. Sin reprocesos, sin cuadres a fin de mes y sin números distintos en cada área.',
    image: '/screens/punto-de-venta.png',
    imageAlt: 'Punto de venta de Multiwork conectado con inventario y contabilidad',
    breadcrumb: 'Facturación integrada',
    sections: [
      {
        type: 'steps',
        title: 'Qué pasa cuando emites una factura',
        items: [
          { t: 'Facturas', d: 'Eliges cliente y productos; el sistema calcula descuentos e ISV y asigna el correlativo con su CAI.' },
          { t: 'Se descuenta el inventario', d: 'El kardex registra la salida de cada producto en su bodega, incluso si el producto se arma con otros por receta.' },
          { t: 'Se registra la contabilidad', d: 'Se genera la partida con ingreso, ISV, descuento, costo de ventas e inventario, cuadrada al centavo.' },
          { t: 'Se actualiza el cobro', d: 'Al contado entra a la caja o al banco; a crédito queda en cuentas por cobrar con su antigüedad.' },
          { t: 'Quedan listos tus reportes', d: 'Los libros de ventas, el estado de resultados y los saldos ya reflejan la venta.' },
        ],
      },
      {
        type: 'cards',
        title: 'Lo que ganas al tenerlo todo conectado',
        items: [
          { t: 'Cero doble digitación', d: 'Registras la venta una sola vez. Nadie vuelve a capturar la salida de inventario ni el asiento contable.' },
          { t: 'Existencias que dicen la verdad', d: 'El inventario se actualiza con cada venta, compra y traslado, por bodega y con el historial de cada movimiento.' },
          { t: 'Contabilidad que cuadra', d: 'Una factura con partida descuadrada no se guarda: los libros no quedan con diferencias que buscar después.' },
          { t: 'Cierre de mes más rápido', d: 'Como todo se registra al momento, cierras con información completa y no con montones de ajustes.' },
          { t: 'Costos reales', d: 'Cada venta toma el costo del producto, así conoces tu utilidad por producto, cliente y vendedor.' },
          { t: 'Anulaciones sin desorden', d: 'Si anulas una factura, se revierten el inventario, la cuenta por cobrar y la contabilidad que generó.' },
        ],
      },
      {
        type: 'cards',
        title: 'Y lo mismo ocurre con tus compras',
        items: [
          { t: 'Compra que alimenta inventario', d: 'Al aplicar una compra, las existencias y el costo del producto se actualizan.' },
          { t: 'Cuenta por pagar automática', d: 'La compra genera su cuenta por pagar y sus pagos y anticipos se aplican contra ella.' },
          { t: 'Asiento contable propio', d: 'La partida de la compra se arma sola, con el proveedor, el ISV y el flete.' },
        ],
      },
      {
        type: 'list',
        title: 'Más conexiones que ahorran trabajo',
        items: [
          'Notas de crédito y débito que ajustan inventario y contabilidad por sí solas.',
          'Planillas que generan su partida sin que nadie la digite.',
          'Depreciación de activos fijos que se contabiliza cada mes.',
          'Bancos y conciliación enlazados con los pagos y cobros que ya registraste.',
          'Períodos cerrados protegidos: lo que ya cerraste no se altera.',
          'Reportes de impuestos listos para tu declaración al SAR.',
        ],
      },
    ],
    faq: [
      { q: '¿Qué significa facturar "en línea" con inventario y contabilidad?', a: 'Que no hay procesos aparte: al emitir la factura se actualizan en ese momento el inventario, la cuenta por cobrar o la caja y la contabilidad, sin importar archivos ni cargar nada después.' },
      { q: '¿Se pueden vender productos armados con otros?', a: 'Sí. Un producto puede definirse con una receta y al venderlo se descuentan sus componentes del inventario.' },
      { q: '¿Qué pasa si me equivoco en una factura?', a: 'Puedes anularla o corregirla con una nota de crédito o débito. El sistema revierte o ajusta el inventario, la cuenta por cobrar y la contabilidad.' },
      { q: '¿Puedo controlar varias bodegas?', a: 'Sí. Cada movimiento se registra por bodega y puedes trasladar mercadería entre ellas y hacer conteos físicos.' },
      { q: '¿La contabilidad se genera automática?', a: 'Sí. Ventas, compras, pagos, planillas y depreciaciones generan sus partidas. También puedes registrar partidas de diario y programar las que se repiten.' },
    ],
    related: ['facturacion', 'inventario', 'contabilidad', 'facturacion-electronica'],
  },
  {
    key: 'facturacion',
    path: '/sistema-de-facturacion-honduras/',
    short: 'Ventas y facturación',
    title: 'Sistema de facturación con CAI e ISV en Honduras | Multiwork',
    description:
      'Factura al contado o a crédito con CAI e ISV, cobra con varias formas de pago, cierra caja y controla cuentas por cobrar en un solo lugar.',
    kicker: 'Ventas y facturación',
    h1: 'Sistema de facturación para Honduras: más ventas, cero deudas olvidadas',
    lead:
      'Factura en segundos con CAI e ISV ya incluidos, cobra con varias formas de pago, cierra tu caja con cuadre y da seguimiento a quién te debe, cuánto y desde cuándo.',
    image: '/screens/punto-de-venta.png',
    imageAlt: 'Pantalla de punto de venta y facturación de Multiwork',
    breadcrumb: 'Ventas y facturación',
    moduleId: 'facturacion',
    sections: [
      featuresOf('facturacion'),
      {
        type: 'cards',
        title: 'Hecho para cómo se vende en Honduras',
        items: [
          { t: 'CAI y correlativos', d: 'Numeración fiscal con rango autorizado y fecha límite, sin saltos ni duplicados.' },
          { t: 'ISV y exoneraciones', d: 'Gravado, exento y exonerado desglosados en cada documento, listos para tus libros.' },
          { t: 'Punto de venta ágil', d: 'Cobra en caja con efectivo, tarjeta o transferencia, aun combinando varias formas de pago.' },
        ],
      },
    ],
    faq: [
      { q: '¿Multiwork factura con CAI?', a: 'Sí. Cada documento fiscal usa su correlativo, CAI, rango y fecha límite, y el sistema te impide pasarte del rango.' },
      { q: '¿Puedo facturar a crédito y llevar las cuentas por cobrar?', a: 'Sí. Cada factura a crédito queda en cuentas por cobrar con su saldo y antigüedad, y puedes registrar recibos y notas.' },
      { q: '¿Tiene punto de venta con cierre de caja?', a: 'Sí. Puedes abrir y cerrar caja con cuadre y cobrar con varias formas de pago a la vez.' },
    ],
    related: ['facturacion-electronica', 'facturacion-inventario-contabilidad', 'inventario'],
  },
  {
    key: 'inventario',
    path: '/software-de-inventario-honduras/',
    short: 'Inventario',
    title: 'Software de inventario multi-bodega en Honduras | Multiwork',
    description:
      'Controla existencias por bodega, compras, traslados y conteos físicos. Evita agotados y conecta tu inventario con ventas y contabilidad.',
    kicker: 'Inventario',
    h1: 'Software de inventario: compra lo justo, evita agotados y sabe qué tienes',
    lead:
      'Existencias exactas por bodega, compras que generan su cuenta por pagar y su contabilidad, traslados, conteos físicos y avisos antes de quedarte sin producto.',
    image: '/screens/inventario-panel.png',
    imageAlt: 'Panel de inventario de Multiwork con existencias por bodega',
    breadcrumb: 'Inventario',
    moduleId: 'inventario',
    sections: [
      featuresOf('inventario'),
      {
        type: 'cards',
        title: 'Un inventario que se actualiza solo',
        items: [
          { t: 'Con cada venta', d: 'Al facturar, el kardex descuenta el producto de la bodega correcta.' },
          { t: 'Con cada compra', d: 'Al aplicar una compra suben las existencias y se actualiza el costo.' },
          { t: 'Con cada traslado y ajuste', d: 'Movimientos entre bodegas y diferencias de conteo quedan con su historial y su asiento contable.' },
        ],
      },
    ],
    faq: [
      { q: '¿Puedo manejar varias bodegas?', a: 'Sí. Las existencias se llevan por bodega, con traslados entre ellas y el historial de cada movimiento.' },
      { q: '¿El inventario se conecta con la facturación y la contabilidad?', a: 'Sí. Ventas, compras, traslados y ajustes mueven el inventario y generan su contabilidad automáticamente.' },
      { q: '¿Puedo hacer conteos físicos?', a: 'Sí. Registras lo contado y el sistema calcula la diferencia y la contabiliza como ajuste.' },
    ],
    related: ['facturacion-inventario-contabilidad', 'facturacion', 'contabilidad'],
  },
  {
    key: 'contabilidad',
    path: '/sistema-contable-honduras/',
    short: 'Contabilidad',
    title: 'Sistema contable para empresas en Honduras | Multiwork',
    description:
      'Contabilidad que se arma sola con tus ventas, compras y planillas. Balance, estado de resultados, libros y cierres con períodos protegidos.',
    kicker: 'Contabilidad',
    h1: 'Sistema contable: cierra el mes más rápido, tu contabilidad se arma sola',
    lead:
      'Ventas, compras, pagos y planillas generan sus partidas sin que nadie las digite. Obtén balance general, estado de resultados, libros y balanza en PDF y Excel.',
    image: '/screens/dashboard-ventas.png',
    imageAlt: 'Panel financiero de Multiwork',
    breadcrumb: 'Contabilidad',
    moduleId: 'contabilidad',
    sections: [
      featuresOf('contabilidad'),
      {
        type: 'cards',
        title: 'Control y rentabilidad',
        items: [
          { t: 'Cierres protegidos', d: 'Una vez cerrado un período, nadie puede alterar lo que ya cerraste.' },
          { t: 'Centros de costo', d: 'Mide ingresos y gastos por departamento, sucursal o proyecto.' },
          { t: 'Flujo de efectivo', d: 'Anticipa tus cobros y pagos con las cuentas por cobrar y por pagar.' },
        ],
      },
    ],
    faq: [
      { q: '¿La contabilidad se genera automáticamente?', a: 'Sí. Facturas, compras, pagos, planillas y depreciaciones generan sus partidas. También puedes registrar partidas de diario.' },
      { q: '¿Qué estados financieros puedo sacar?', a: 'Balance general, estado de resultados, balanza de comprobación, libro diario y libro mayor, en PDF y Excel.' },
      { q: '¿Puedo medir la rentabilidad por sucursal o departamento?', a: 'Sí, con centros de costo por dimensión (por ejemplo departamento, sucursal o proyecto).' },
    ],
    related: ['facturacion-inventario-contabilidad', 'impuestos', 'bancos'],
  },
  {
    key: 'bancos',
    path: '/conciliacion-bancaria-software/',
    short: 'Bancos y conciliación',
    title: 'Conciliación bancaria y control de bancos | Multiwork',
    description:
      'Emite cheques, registra transferencias y depósitos y concilia tu banco cargando el estado de cuenta. Menos horas conciliando, más control.',
    kicker: 'Bancos',
    h1: 'Conciliación bancaria: menos horas conciliando, más control sobre tu dinero',
    lead:
      'Carga el archivo de tu banco, deja que el sistema lo cruce con lo que ya registraste y concilia con reportes listos en PDF y Excel.',
    image: '/screens/dashboard-ventas.png',
    imageAlt: 'Módulo de bancos de Multiwork',
    breadcrumb: 'Bancos',
    moduleId: 'bancos',
    sections: [featuresOf('bancos')],
    faq: [
      { q: '¿Puedo importar el estado de cuenta de mi banco?', a: 'Sí. Cargas el archivo y el sistema lo cruza con los movimientos que ya registraste; puedes crear lo que falte desde cada fila.' },
      { q: '¿Se pueden automatizar movimientos repetidos?', a: 'Sí, con reglas que clasifican y registran los movimientos que se repiten.' },
      { q: '¿Los movimientos bancarios generan contabilidad?', a: 'Sí. Cheques, transferencias, depósitos y notas generan su partida contable.' },
    ],
    related: ['contabilidad', 'impuestos', 'facturacion'],
  },
  {
    key: 'impuestos',
    path: '/impuestos-sar-honduras-software/',
    short: 'Impuestos y SAR',
    title: 'Libros de compras y ventas y retenciones para el SAR | Multiwork',
    description:
      'Libros de ventas y compras, comprobantes de retención y reportes fiscales en PDF y Excel, listos para tu declaración al SAR.',
    kicker: 'Impuestos',
    h1: 'Impuestos y SAR: llega a la declaración con todo listo',
    lead:
      'Tus libros de compras y de ventas, tus comprobantes de retención y tus reportes fiscales se arman con lo que ya registras, para declarar sin correr a última hora.',
    image: '/screens/dashboard-ventas.png',
    imageAlt: 'Reportes fiscales de Multiwork',
    breadcrumb: 'Impuestos',
    moduleId: 'impuestos',
    sections: [featuresOf('impuestos')],
    faq: [
      { q: '¿Qué reportes puedo sacar para la declaración?', a: 'Libros de ventas y de compras y reportes de retenciones, en PDF y Excel.' },
      { q: '¿Puedo emitir comprobantes de retención?', a: 'Sí, con su número fiscal y su contabilidad.' },
      { q: '¿Cómo se relaciona con la factura electrónica?', a: 'Mira nuestra guía de facturación electrónica y el SAR para saber qué se sabe hoy y cómo nos preparamos.' },
    ],
    related: ['facturacion-electronica', 'contabilidad', 'facturacion'],
  },
  {
    key: 'rrhh',
    path: '/software-de-planillas-rrhh-honduras/',
    short: 'Planillas y RRHH',
    title: 'Software de planillas y RRHH en Honduras | Multiwork',
    description:
      'Calcula planillas con horas extra y deducciones, décimo tercer y cuarto mes, vacaciones, incapacidades y prestaciones. Paga a tiempo y sin errores.',
    kicker: 'Recursos Humanos',
    h1: 'Software de planillas y recursos humanos para Honduras',
    lead:
      'Paga la planilla a tiempo y sin errores, con el expediente de cada empleado, asistencia, vacaciones, préstamos y prestaciones en un solo lugar.',
    image: '/screens/rrhh-panel.png',
    imageAlt: 'Panel de recursos humanos de Multiwork',
    breadcrumb: 'Planillas y RRHH',
    moduleId: 'rrhh',
    sections: [featuresOf('rrhh')],
    faq: [
      { q: '¿Calcula décimo tercer y décimo cuarto mes?', a: 'Sí, además de vacaciones pendientes e impuesto vecinal.' },
      { q: '¿Se contabiliza la planilla?', a: 'Sí. Las planillas generan su partida contable sin digitarla.' },
      { q: '¿Se pueden manejar planillas por proyecto?', a: 'Sí. Las planillas se calculan por proyecto, con ingresos, deducciones y horas extra.' },
    ],
    related: ['contabilidad', 'proyectos', 'facturacion-inventario-contabilidad'],
  },
  {
    key: 'activos',
    path: '/software-de-activos-fijos/',
    short: 'Activos fijos',
    title: 'Software de activos fijos y depreciación | Multiwork',
    description:
      'Registra cada activo, asígnalo a un responsable y deja que la depreciación se calcule y contabilice cada mes. Reportes cuando los necesites.',
    kicker: 'Activos fijos',
    h1: 'Activos fijos: sabe qué tienes, quién lo usa y cuánto vale hoy',
    lead: 'Cada activo con su historial, su responsable y su depreciación, aplicada cada mes y contabilizada sola.',
    image: '/screens/inventario-panel.png',
    imageAlt: 'Módulo de activos fijos de Multiwork',
    breadcrumb: 'Activos fijos',
    moduleId: 'activos',
    sections: [featuresOf('activos')],
    faq: [
      { q: '¿La depreciación se contabiliza sola?', a: 'Sí. Se aplica cada mes y genera su partida contable.' },
      { q: '¿Puedo asignar cada activo a una persona?', a: 'Sí, a un responsable y a un área, con su historial.' },
    ],
    related: ['contabilidad', 'inventario', 'rrhh'],
  },
  {
    key: 'proyectos',
    path: '/software-de-proyectos-y-obras/',
    short: 'Proyectos y obras',
    title: 'Software para proyectos y obras con presupuesto | Multiwork',
    description:
      'Controla presupuestos por rubro, costos, contratos con avances, anticipos y retención. Sabe cuánto ganas en cada obra antes de que termine.',
    kicker: 'Proyectos y obras',
    h1: 'Proyectos y obras: sabe cuánto ganas antes de que termine',
    lead:
      'Presupuesto por rubro con avisos, costos que se suman solos a cada obra y contratos con avances, anticipos y retención de garantía.',
    image: '/screens/dashboard-ventas.png',
    imageAlt: 'Módulo de proyectos de Multiwork',
    breadcrumb: 'Proyectos y obras',
    moduleId: 'proyectos',
    sections: [featuresOf('proyectos')],
    faq: [
      { q: '¿Puedo controlar el presupuesto por rubro?', a: 'Sí. Recibes avisos antes de pasarte y puedes bloquear excesos.' },
      { q: '¿Maneja contratos con anticipo y retención?', a: 'Sí. Las estimaciones calculan anticipo amortizado, retención e ISV.' },
    ],
    related: ['contabilidad', 'inventario', 'rrhh'],
  },
  {
    key: 'restaurante',
    path: '/sistema-pos-para-restaurantes/',
    short: 'Restaurante',
    title: 'Sistema POS para restaurantes con inventario | Multiwork',
    description:
      'Toma pedidos en mesa, para llevar o a domicilio, envía comandas a cocina, descuenta ingredientes por receta y cierra el día con propinas.',
    kicker: 'Restaurante',
    h1: 'Sistema POS para restaurantes: atiende más mesas con menos errores',
    lead:
      'Pedidos en pantalla táctil, comandas a cocina o barra, recetas que descuentan ingredientes, propinas y cierre de caja propio, todo conectado con tu inventario y tu contabilidad.',
    image: '/screens/punto-de-venta.png',
    imageAlt: 'Punto de venta de restaurante de Multiwork',
    breadcrumb: 'Restaurante',
    moduleId: 'restaurante',
    sections: [featuresOf('restaurante')],
    faq: [
      { q: '¿Descuenta los ingredientes de cada plato?', a: 'Sí. Las recetas descuentan los ingredientes del inventario al cobrar.' },
      { q: '¿Se pueden dividir cuentas y manejar propinas?', a: 'Sí, con cierre del día que incluye propinas y pagos.' },
    ],
    related: ['inventario', 'facturacion', 'contabilidad'],
  },
  {
    key: 'hospital',
    path: '/software-para-clinicas-y-hospitales/',
    short: 'Hospital y clínicas',
    title: 'Software para clínicas y hospitales | Multiwork',
    description:
      'Expedientes, citas, hospitalizaciones, consumos y honorarios. Factura al paciente o a la aseguradora con el copago ya calculado.',
    kicker: 'Hospital y clínicas',
    h1: 'Software para clínicas y hospitales: factura cada atención completa',
    lead:
      'Del expediente a la factura, sin perder consumos ni honorarios: citas, hospitalizaciones, adelantos y cobro al paciente o a la aseguradora.',
    image: '/screens/clinicas-panel.png',
    imageAlt: 'Panel de clínicas de Multiwork',
    breadcrumb: 'Hospital y clínicas',
    moduleId: 'hospital',
    sections: [featuresOf('hospital')],
    faq: [
      { q: '¿Calcula el copago de aseguradoras?', a: 'Sí. Al facturar un evento el sistema calcula el copago del paciente y la parte de la aseguradora.' },
      { q: '¿Maneja honorarios de especialistas?', a: 'Sí, con sus recibos y cuentas por pagar.' },
    ],
    related: ['facturacion', 'contabilidad', 'inventario'],
  },
];

export const pages = [home, notFound, ...content];
export const contentPages = content;
export const pageByKey = Object.fromEntries(pages.map((p) => [p.key, p]));
export const getPage = (key) => pageByKey[key] || notFound;

// Para desarrollo (sin HTML previo): deduce la pagina a partir de la ruta.
export function pageFromPath(pathname) {
  const clean = pathname.endsWith('/') ? pathname : pathname + '/';
  const found = pages.find((p) => p.path === clean || p.path === pathname);
  return found ? found.key : pathname === '/' ? 'home' : 'notfound';
}

// Pagina de cada modulo, para enlazar desde las tarjetas del inicio.
export const pageOfModule = Object.fromEntries(content.filter((p) => p.moduleId).map((p) => [p.moduleId, p]));
