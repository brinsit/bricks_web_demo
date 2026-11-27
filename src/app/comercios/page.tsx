import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Comercios | Bricks",
  description:
    "Cobrá, gestioná tu negocio y atraé clientes con cashback y puntos. Mi Comercio, MPOS y Checkout Bricks.",
};

const MI_COMERCIO = "https://micomercio.bricks.com.ar/";
const CONTACT = "mailto:consultas@bricksm2v.com.ar?subject=Quiero%20sumar%20mi%20comercio";

const features = [
  {
    title: "Mi Comercio",
    tag: "Web",
    text: "Administrá sucursales, cajas, MPOS y personal desde una única plataforma web.",
    color: "bg-[#533cd3] text-white",
  },
  {
    title: "Gestión financiera",
    tag: "Web",
    text: "Cuentas, transferencias, cobros, comisiones y movimientos siempre a la vista.",
    color: "bg-white text-[#333333]",
  },
  {
    title: "Cashback",
    tag: "Campañas",
    text: "Creá campañas de reintegro para que tus clientes vuelvan a comprar.",
    color: "bg-[#ff006f] text-white",
  },
  {
    title: "Sistema de puntos",
    tag: "Fidelización",
    text: "Operaciones, cuentas y compensaciones de puntos. Tus clientes acumulan y canjean.",
    color: "bg-white text-[#333333]",
  },
  {
    title: "M2V",
    tag: "Operaciones",
    text: "Administrá operaciones y liquidaciones de M2V sin planillas.",
    color: "bg-white text-[#333333]",
  },
  {
    title: "Créditos",
    tag: "Financiamiento",
    text: "Accedé a productos crediticios y a tu perfil crediticio, y gestioná solicitudes.",
    color: "bg-[#333333] text-white",
  },
];

const mpos = [
  "Cobro con tarjetas",
  "Cobro con QR",
  "Consulta de ventas",
  "Devoluciones",
  "Comprobantes",
];

const extras = [
  { title: "Comunidad", text: "Gestioná beneficiarios y aplicaciones móviles de tu comunidad." },
  { title: "Seguros", text: "Consultá y gestioná productos de seguros." },
  { title: "Desarrolladores", text: "Integrá tus sistemas con Checkout Bricks." },
];

const steps = [
  { n: "1", title: "Escribinos", text: "Contanos de tu comercio y qué necesitás." },
  { n: "2", title: "Te damos de alta", text: "Configuramos tu cuenta, sucursales y cajas." },
  { n: "3", title: "Empezá a cobrar", text: "Ofrecé cashback y puntos y seguí tus ventas." },
];

export default function Comercios() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#faecf2] text-[#333333]">
      {/* Hero */}
      <section className="relative bg-[#533cd3] px-5 pb-24 pt-4 text-white sm:px-8 lg:px-12">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-[#ff006f]/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 size-[26rem] rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid items-center gap-12 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
            <div>
              <p className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
                Para comercios y empresas
              </p>
              <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
                Vendé más.
                <br />
                Cobrá <span className="text-[#ff006f]">simple.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 sm:text-xl">
                Gestioná tu negocio, cobrá con tarjeta o QR y atraé clientes con cashback y puntos. Todo en un solo lugar.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={MI_COMERCIO} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#ff006f] px-7 py-4 text-center font-semibold text-white shadow-[0_18px_40px_rgba(255,0,111,0.35)] transition hover:bg-white hover:text-[#533cd3]">
                  Quiero sumar mi comercio
                </a>
                <a href="#que-ofrecemos" className="rounded-full border border-white/40 px-7 py-4 text-center font-semibold text-white transition hover:bg-white/10">
                  Ver qué ofrecemos
                </a>
              </div>
            </div>

            {/* Panel de ejemplo */}
            <div className="relative mx-auto w-full max-w-md rounded-[2.5rem] bg-white p-4 text-[#333333] shadow-[0_35px_110px_rgba(0,0,0,0.3)]">
              <div className="rounded-[2rem] bg-[#333333] p-6 text-white">
                <div className="flex items-center justify-between text-sm">
                  <span className="rounded-full bg-white/10 px-3 py-1 font-medium">Mi comercio</span>
                  <span className="text-white/60">Hoy</span>
                </div>
                <p className="mt-10 text-white/60">Ventas del día</p>
                <p className="mt-1 text-5xl font-semibold tracking-tight">$ 248.500</p>
                <p className="mt-3 text-sm text-[#ff006f]">Ejemplo ilustrativo</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-[#faecf2] p-5">
                  <p className="text-sm text-[#6f6f6f]">Cashback</p>
                  <p className="mt-1 text-2xl font-semibold text-[#ff006f]">Campañas</p>
                </div>
                <div className="rounded-3xl bg-[#ebeeff] p-5">
                  <p className="text-sm text-[#6f6f6f]">Puntos</p>
                  <p className="mt-1 text-2xl font-semibold text-[#533cd3]">Fidelización</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qué ofrecemos */}
      <section id="que-ofrecemos" className="mx-auto max-w-7xl scroll-mt-6 px-5 py-20 sm:px-8 lg:px-12">
        <p className="font-medium text-[#ff006f]">Mi Comercio</p>
        <h2 className="mt-1 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
          Todo lo que tu negocio necesita
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className={`rounded-[2rem] p-8 shadow-[0_24px_80px_rgba(83,60,211,0.10)] ${f.color}`}>
              <span className="inline-flex rounded-full bg-current/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider opacity-80 ring-1 ring-current/20">
                {f.tag}
              </span>
              <h3 className="mt-6 text-3xl font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-3 leading-7 opacity-85">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MPOS */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 rounded-[2.5rem] bg-[#ebeeff] p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <p className="inline-flex rounded-full bg-[#533cd3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              MPOS · Próximamente
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Cobrá desde tu celular
            </h2>
            <p className="mt-4 max-w-md text-lg leading-8 text-[#6f6f6f]">
              Una solución de cobros presenciales pensada para comercios. Sin terminales ni equipos extra.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {mpos.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 font-semibold shadow-sm">
                <span className="size-3 shrink-0 rounded-full bg-[#ff006f]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Extras */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="grid gap-4 md:grid-cols-3">
          {extras.map((e) => (
            <div key={e.title} className="rounded-[2rem] border border-[#533cd3]/15 bg-white/70 p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-semibold text-[#533cd3]">{e.title}</h3>
              <p className="mt-3 leading-7 text-[#6f6f6f]">{e.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comunidades */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 rounded-[2.5rem] bg-[#533cd3] p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-medium text-[#ff006f]">Comunidades</p>
            <h2 className="mt-1 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Tu empresa, con su propia app</h2>
            <p className="mt-3 max-w-xl leading-7 text-white/80">
              Para empresas e instituciones con su propia comunidad: una app móvil personalizada con tu marca.
            </p>
          </div>
          <Link href="/comunidades" className="shrink-0 rounded-full bg-white px-7 py-4 text-center font-semibold text-[#533cd3] transition hover:bg-[#ff006f] hover:text-white">
            Conocé Comunidades
          </Link>
        </div>
      </section>

      {/* Pasos */}
      <section className="bg-[#333333] px-5 py-20 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="font-medium text-[#ff006f]">Cómo empezar</p>
          <h2 className="mt-1 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">En tres pasos</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-[2rem] bg-white/5 p-8 ring-1 ring-white/10">
                <span className="text-6xl font-semibold text-[#ff006f]">{s.n}</span>
                <h3 className="mt-4 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-7 text-white/70">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#ff006f] p-10 text-center text-white shadow-[0_30px_100px_rgba(255,0,111,0.3)] sm:p-16">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">¿Listo para vender más?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
            Escribinos y te contamos cómo sumar tu comercio a Bricks.
          </p>
          <a href={CONTACT} className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-semibold text-[#ff006f] transition hover:bg-[#533cd3] hover:text-white">
            consultas@bricksm2v.com.ar
          </a>
        </div>
      </section>
    </main>
  );
}
