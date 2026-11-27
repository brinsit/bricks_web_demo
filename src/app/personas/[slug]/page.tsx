import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { features, getFeature } from "@/lib/personas";
import { APP_STORE, PLAY_STORE } from "@/lib/stores";

export const dynamicParams = false;

export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata(props: PageProps<"/personas/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const feature = getFeature(slug);
  return feature ? { title: `${feature.title} | Bricks`, description: feature.intro } : {};
}

export default async function FeaturePage(props: PageProps<"/personas/[slug]">) {
  const { slug } = await props.params;
  const feature = getFeature(slug);
  if (!feature) notFound();

  const others = features.filter((f) => f.slug !== feature.slug);

  return (
    <main className="overflow-hidden bg-[#faecf2] text-[#333333]">
      {/* Hero */}
      <section className="relative bg-[#533cd3] px-5 pb-20 pt-10 text-white sm:px-8 lg:px-12 lg:pt-14">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-[#ff006f]/40 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <Link href="/#app" className="text-sm font-medium text-white/70 transition hover:text-white">
            ← Volver a Personas
          </Link>
          <p className="mt-8 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
            {feature.title}
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl">
            {feature.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">{feature.intro}</p>
        </div>
      </section>

      {/* Qué podés hacer */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <p className="font-medium text-[#ff006f]">Qué podés hacer</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {feature.points.map((p) => (
            <article key={p.title} className="rounded-[2rem] bg-white p-8 shadow-[0_24px_80px_rgba(83,60,211,0.10)]">
              <span className="block size-3 rounded-full bg-[#ff006f]" />
              <h2 className="mt-5 text-2xl font-semibold tracking-tight">{p.title}</h2>
              <p className="mt-3 leading-7 text-[#6f6f6f]">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-[#333333] px-5 py-20 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="font-medium text-[#ff006f]">Cómo funciona</p>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {feature.steps.map((step, i) => (
              <li key={step} className="rounded-[2rem] bg-white/5 p-8 ring-1 ring-white/10">
                <span className="text-5xl font-semibold text-[#ff006f]">{i + 1}</span>
                <p className="mt-4 text-xl font-semibold">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="transition hover:scale-105">
              <Image src="/assets/google-play.png" alt="Bricks M2V en Google Play" width={160} height={48} className="h-12 w-auto rounded-lg" />
            </a>
            <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="transition hover:scale-105">
              <Image src="/assets/app-store.png" alt="Bricks en el App Store" width={160} height={48} className="h-12 w-auto rounded-lg" />
            </a>
          </div>
        </div>
      </section>

      {/* Más funciones */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Conocé más de la app</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {others.map((f) => (
            <Link
              key={f.slug}
              href={`/personas/${f.slug}`}
              className="rounded-full bg-white px-5 py-3 font-semibold text-[#533cd3] shadow-sm transition hover:bg-[#533cd3] hover:text-white"
            >
              {f.title}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
