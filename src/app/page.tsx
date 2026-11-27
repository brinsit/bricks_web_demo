import Image from "next/image";
import Link from "next/link";
import { features } from "@/lib/personas";
import { APP_STORE, PLAY_STORE } from "@/lib/stores";

const BENEFITS_URL = process.env.NEXT_PUBLIC_BENEFITS_URL ?? "#beneficios";

const benefits = ["Promociones", "Descuentos", "Comercios adheridos", "Cupones", "Programa de puntos"];

export default function Personas() {
  return (
    <main className="overflow-hidden bg-[#faecf2] text-[#333333]">
      {/* Hero */}
      <section className="relative bg-[#533cd3] px-5 pb-24 pt-12 text-white sm:px-8 lg:px-12 lg:pt-20">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-[#ff006f]/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 size-[26rem] rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
              Billetera digital para personas
            </p>
            <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              Tu plata,
              <br />
              <span className="text-[#ff006f]">con beneficios.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 sm:text-xl">
              Cuenta, transferencias, pagos con QR y tarjetas, inversiones y préstamos. Y cada compra suma puntos y
              cashback.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#descarga"
                className="rounded-full bg-[#ff006f] px-7 py-4 text-center font-semibold text-white shadow-[0_18px_40px_rgba(255,0,111,0.35)] transition hover:bg-white hover:text-[#533cd3]"
              >
                Abrí tu cuenta gratis
              </a>
              <Link
                href="/comercios"
                className="rounded-full border border-white/40 px-7 py-4 text-center font-semibold text-white transition hover:bg-white/10"
              >
                Tengo un comercio
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="transition hover:scale-105">
                <Image src="/assets/google-play.png" alt="Bricks M2V en Google Play" width={160} height={48} className="h-12 w-auto rounded-lg" />
              </a>
              <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="transition hover:scale-105">
                <Image src="/assets/app-store.png" alt="Bricks en el App Store" width={160} height={48} className="h-12 w-auto rounded-lg" />
              </a>
            </div>
          </div>

          {/* Mockup de la app */}
          <div className="relative mx-auto w-full max-w-sm rounded-[3rem] border-8 border-[#333333] bg-white p-5 text-[#333333] shadow-[0_35px_110px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Hola 👋</span>
              <span className="rounded-full bg-[#faecf2] px-3 py-1 text-xs font-semibold text-[#ff006f]">1.250 pts</span>
            </div>
            <div className="mt-5 rounded-[2rem] bg-[#533cd3] p-6 text-white">
              <p className="text-sm text-white/70">Saldo disponible</p>
              <p className="mt-1 text-4xl font-semibold tracking-tight">$ 85.320</p>
              <p className="mt-2 text-xs text-white/60">Ejemplo ilustrativo</p>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs font-semibold">
              {["Transferir", "Pagar QR", "Invertir"].map((a) => (
                <div key={a} className="rounded-2xl bg-[#ebeeff] px-2 py-4 text-[#533cd3]">
                  {a}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-[#ff006f] p-4 text-white">
              <p className="text-xs text-white/80">Cashback recibido</p>
              <p className="text-xl font-semibold">+ $ 1.540</p>
            </div>
          </div>
        </div>
      </section>

      {/* App */}
      <section id="app" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <p className="font-medium text-[#ff006f]">App Bricks</p>
        <h2 className="mt-1 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
          Todo tu dinero en una sola app
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Link
              key={f.slug}
              href={`/personas/${f.slug}`}
              className={`group flex flex-col justify-between rounded-[2rem] p-8 shadow-[0_24px_80px_rgba(83,60,211,0.10)] transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(83,60,211,0.20)] ${f.color}`}
            >
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-3 leading-7 opacity-85">{f.short}</p>
              </div>
              <span className="mt-6 text-sm font-semibold opacity-80 transition group-hover:opacity-100">Ver más →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Beneficios */}
      <section id="beneficios" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 rounded-[2.5rem] bg-[#ff006f] p-8 text-white sm:p-12 lg:grid-cols-2">
          <div>
            <p className="font-medium text-white/80">Página de beneficios</p>
            <h2 className="mt-1 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Ahorrá en cada compra</h2>
            <p className="mt-4 max-w-md text-lg leading-8 text-white/85">
              Encontrá comercios adheridos, cupones y promociones, y mirá qué podés hacer con tus puntos.
            </p>
            <a
              href={BENEFITS_URL}
              className="mt-8 inline-flex rounded-full bg-white px-7 py-4 font-semibold text-[#ff006f] transition hover:bg-[#333333] hover:text-white"
            >
              Ver beneficios
            </a>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-3 rounded-2xl bg-white/15 px-5 py-4 font-semibold backdrop-blur">
                <span className="size-3 shrink-0 rounded-full bg-white" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Descarga */}
      <section id="descarga" className="scroll-mt-24 bg-[#333333] px-5 py-20 text-center text-white sm:px-8 lg:px-12">
        <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Descargá Bricks</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
          El registro se hace desde el celular para validar tu identidad.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="transition hover:scale-105">
            <Image src="/assets/google-play.png" alt="Disponible en Google Play" width={192} height={58} className="rounded-lg" />
          </a>
          <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="transition hover:scale-105">
            <Image src="/assets/app-store.png" alt="Consíguelo en el App Store" width={192} height={58} className="rounded-lg" />
          </a>
        </div>
      </section>
    </main>
  );
}
