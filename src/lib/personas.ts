export type Feature = {
  slug: string;
  title: string;
  short: string;
  color: string;
  headline: string;
  intro: string;
  points: { title: string; text: string }[];
  steps: string[];
};

// Contenido basado en el Mapa de Negocio BRICKS (segmento Personas / App Mobile).
export const features: Feature[] = [
  {
    slug: "cuenta-digital",
    title: "Cuenta digital",
    short: "Tu CVU y alias, tu saldo y tus movimientos, siempre a mano.",
    color: "bg-[#533cd3] text-white",
    headline: "Tu cuenta, en tu celular",
    intro:
      "Con Bricks tenés una cuenta digital con CVU y alias propios. Desde la app ves tu saldo y todos tus movimientos al instante.",
    points: [
      { title: "CVU y alias", text: "Compartí tu CVU o tu alias para recibir dinero desde cualquier banco o billetera." },
      { title: "Saldo al instante", text: "Mirá cuánto tenés disponible en todo momento." },
      { title: "Movimientos", text: "Consultá el detalle de cada ingreso y egreso de tu cuenta." },
    ],
    steps: ["Descargá la app Bricks.", "Registrate y validá tu identidad.", "Listo: ya tenés tu CVU y alias."],
  },
  {
    slug: "transferencias",
    title: "Transferencias",
    short: "Enviá y recibí dinero al instante.",
    color: "bg-white text-[#333333]",
    headline: "Mandá y recibí plata al toque",
    intro: "Transferí dinero a cualquier cuenta bancaria o billetera virtual usando CBU, CVU o alias.",
    points: [
      { title: "Envíos", text: "Transferí a cuentas de bancos y billeteras con CBU, CVU o alias." },
      { title: "Recepción", text: "Recibí dinero en tu cuenta Bricks compartiendo tu alias." },
      { title: "Contactos", text: "Guardá a quienes les transferís seguido para hacerlo más rápido." },
    ],
    steps: ["Entrá a Transferir.", "Ingresá el CBU, CVU o alias.", "Elegí el monto y confirmá."],
  },
  {
    slug: "pagos",
    title: "Pagos",
    short: "Pagá con QR o tarjeta, y también servicios y eventos.",
    color: "bg-white text-[#333333]",
    headline: "Pagá como quieras",
    intro: "Pagá en comercios con QR o con tus tarjetas, y pagá también tus servicios y entradas a eventos desde la app.",
    points: [
      { title: "Pago con QR", text: "Escaneá el código QR del comercio y pagá en segundos." },
      { title: "Tarjetas", text: "Usá las tarjetas que vinculaste a tu cuenta." },
      { title: "Servicios y eventos", text: "Pagá servicios y comprá entradas sin salir de la app." },
    ],
    steps: ["Tocá Pagar QR.", "Escaneá el código del comercio.", "Confirmá el pago y sumá beneficios."],
  },
  {
    slug: "tarjetas",
    title: "Tarjetas",
    short: "Vinculá y administrá tus tarjetas desde la app.",
    color: "bg-[#333333] text-white",
    headline: "Tus tarjetas, en un solo lugar",
    intro: "Vinculá tus tarjetas a Bricks y administralas desde la app para pagar más fácil.",
    points: [
      { title: "Vinculación", text: "Agregá tus tarjetas a tu cuenta Bricks." },
      { title: "Administración", text: "Consultá y gestioná las tarjetas que tenés vinculadas." },
      { title: "Pagos", text: "Elegí con qué tarjeta pagar en cada compra." },
    ],
    steps: ["Entrá a Tarjetas.", "Agregá los datos de tu tarjeta.", "Usala para pagar desde la app."],
  },
  {
    slug: "puntos-y-cashback",
    title: "Puntos y cashback",
    short: "Acumulá y usá puntos. Aprovechá promociones, descuentos y reintegros.",
    color: "bg-[#ff006f] text-white",
    headline: "Cada compra te devuelve algo",
    intro:
      "Cuando pagás con Bricks en comercios adheridos sumás puntos o recibís cashback. También accedés a promociones y descuentos.",
    points: [
      { title: "Cashback", text: "Recibí un porcentaje de reintegro directo en tu cuenta." },
      { title: "Puntos", text: "Acumulá puntos con tus compras y usalos para consumir beneficios." },
      { title: "Promociones y descuentos", text: "Encontrá ofertas de comercios adheridos cerca tuyo." },
    ],
    steps: ["Buscá un comercio adherido.", "Pagá con Bricks.", "Recibí tu cashback o tus puntos."],
  },
  {
    slug: "inversiones",
    title: "Inversiones",
    short: "Hacé crecer tu dinero con instrumentos de inversión.",
    color: "bg-white text-[#333333]",
    headline: "Que tu plata trabaje",
    intro: "Accedé a instrumentos de inversión desde la app y seguí tus rendimientos.",
    points: [
      { title: "Instrumentos", text: "Elegí entre los instrumentos de inversión disponibles." },
      { title: "Rendimientos", text: "Consultá cuánto ganó tu dinero." },
      { title: "Desde la app", text: "Invertí y rescatá sin trámites ni papeles." },
    ],
    steps: ["Entrá a Invertir.", "Elegí un instrumento.", "Ingresá el monto y seguí tus rendimientos."],
  },
  {
    slug: "prestamos",
    title: "Préstamos",
    short: "Pedí y administrá tus préstamos desde el celular.",
    color: "bg-white text-[#333333]",
    headline: "Un préstamo cuando lo necesitás",
    intro: "Solicitá préstamos desde la app y administrá tus cuotas en un solo lugar.",
    points: [
      { title: "Solicitud", text: "Pedí tu préstamo desde el celular." },
      { title: "Administración", text: "Consultá el estado de tus préstamos y tus cuotas." },
      { title: "Todo digital", text: "Sin ir a una sucursal." },
    ],
    steps: ["Entrá a Préstamos.", "Mirá la oferta disponible para vos.", "Solicitalo y seguí tus cuotas."],
  },
  {
    slug: "registro",
    title: "Registro en minutos",
    short: "Te registrás desde el celular y validamos tu identidad.",
    color: "border-2 border-dashed border-[#533cd3]/30 text-[#333333]",
    headline: "Abrí tu cuenta en minutos",
    intro: "El alta se hace desde el celular. Validamos tu identidad para que tu cuenta sea segura.",
    points: [
      { title: "100% digital", text: "Te registrás desde la app, sin papeles." },
      { title: "Validación de identidad", text: "Verificamos tu identidad para proteger tu cuenta." },
      { title: "Desde cualquier lugar", text: "No necesitás ir a ninguna oficina." },
    ],
    steps: ["Descargá Bricks en Google Play o App Store.", "Cargá tus datos y validá tu identidad.", "Empezá a usar tu cuenta."],
  },
];

export function getFeature(slug: string) {
  return features.find((f) => f.slug === slug);
}
