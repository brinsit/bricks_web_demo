import type { Metadata } from "next";
import Image from "next/image";
import { CommunityAppShowcase } from "@/components/CommunityAppShowcase";

export const metadata: Metadata = {
  title: "Comunidades | Bricks",
  description: "Para empresas e instituciones con su propia comunidad: una app móvil personalizada con tu marca.",
};

const CONTACT = "mailto:consultas@bricksm2v.com.ar?subject=Quiero%20mi%20comunidad%20Bricks";

const features = [
  {
    title: "App móvil propia",
    text: "La app Bricks con los colores, el logo y los beneficios de tu comunidad. Probala arriba con cada club.",
    color: "bg-[#533cd3] text-white",
  },
  {
    title: "Beneficiarios",
    text: "Administrá a los miembros de tu comunidad y sus aplicaciones móviles desde Mi Comercio.",
    color: "bg-white text-[#333333]",
  },
  {
    title: "Beneficios y puntos",
    text: "Sumá a tu comunidad al ecosistema Bricks de cashback, puntos y comercios adheridos.",
    color: "bg-[#ff006f] text-white",
  },
];

const members = [
  {
    name: "Estudiantes de La Plata",
    goal: "Plena ocupación del Estadio los días de partido de local.",
    image: "/assets/comunidades/estudiantes.png",
  },
  {
    name: "Santa Bárbara Hockey Club",
    goal: "Ampliar la base de socios y exsocios vinculados a la institución.",
    image: "/assets/comunidades/santa-barbara.png",
  },
  {
    name: "Club Los Tilos",
    goal: "Ampliar la base de socios y exsocios vinculados a la institución.",
    image: "/assets/comunidades/los-tilos.png",
  },
];

const audiences = ["Empresas", "Instituciones", "Asociaciones", "Clubes", "Mutuales", "Gremios"];

export default function Comunidades() {
  return (
    <main className="overflow-hidden bg-[#faecf2] text-[#333333]">
      {/* Hero */}
      <section className="relative bg-[#533cd3] px-5 pb-24 pt-12 text-white sm:px-8 lg:px-12 lg:pt-20">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-[#ff006f]/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 size-[26rem] rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
              Para personas jurídicas
            </p>
            <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              Tu comunidad,
              <br />
              <span className="text-[#ff006f]">tu propia app.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 sm:text-xl">
              Empresas e instituciones con su propia comunidad pueden tener una app móvil personalizada, con la
              tecnología de Bricks.
            </p>
            <a
              href={CONTACT}
              className="mt-8 inline-flex rounded-full bg-[#ff006f] px-7 py-4 font-semibold text-white shadow-[0_18px_40px_rgba(255,0,111,0.35)] transition hover:bg-white hover:text-[#533cd3]"
            >
              Quiero mi comunidad
            </a>
          </div>

          {/* App de ejemplo: Bricks customizada por comunidad */}
          <CommunityAppShowcase />
        </div>
      </section>

      {/* Qué incluye */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <p className="font-medium text-[#ff006f]">Qué incluye</p>
        <h2 className="mt-1 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
          Una app hecha para tu comunidad
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className={`rounded-[2rem] p-8 shadow-[0_24px_80px_rgba(83,60,211,0.10)] ${f.color}`}>
              <h3 className="text-3xl font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-3 leading-7 opacity-85">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Para quién */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="rounded-[2.5rem] bg-[#ebeeff] p-8 sm:p-12">
          <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">¿Para quién es?</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {audiences.map((a) => (
              <li key={a} className="rounded-full bg-white px-5 py-3 font-semibold text-[#533cd3] shadow-sm">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ya están con nosotros */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <p className="font-medium text-[#ff006f]">Ya están con nosotros</p>
        <h2 className="mt-1 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Comunidades Bricks</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {members.map((m) => (
            <article key={m.name} className="overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_rgba(83,60,211,0.10)]">
              <div className="relative aspect-[4/3]">
                <Image src={m.image} alt={m.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-semibold tracking-tight">{m.name}</h3>
                <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-[#533cd3]">Objetivo</p>
                <p className="mt-1 leading-7 text-[#6f6f6f]">{m.goal}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#ff006f] p-10 text-center text-white shadow-[0_30px_100px_rgba(255,0,111,0.3)] sm:p-16">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Llevá tu comunidad a Bricks</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">Escribinos y armamos juntos tu app.</p>
          <a
            href={CONTACT}
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-semibold text-[#ff006f] transition hover:bg-[#533cd3] hover:text-white"
          >
            consultas@bricksm2v.com.ar
          </a>
        </div>
      </section>
    </main>
  );
}
