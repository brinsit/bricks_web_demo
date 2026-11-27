"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Personas", href: "/" },
  { label: "Comercios", href: "/comercios" },
  { label: "Comunidades", href: "/comunidades" },
];

export function Navbar() {
  const pathname = usePathname();
  const cta = pathname.startsWith("/comercios")
    ? { label: "Sumá tu comercio", href: "https://micomercio.bricks.com.ar/" }
    : pathname.startsWith("/comunidades")
      ? { label: "Contactanos", href: "mailto:consultas@bricksm2v.com.ar?subject=Quiero%20mi%20comunidad%20Bricks" }
      : { label: "Abrí tu cuenta", href: "/#descarga" };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#533cd3]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
            <Image src="/nd_logo_bricks.svg" alt="" width={28} height={28} className="size-7 shrink-0" priority />
            bricks
          </Link>
          <nav aria-label="Segmento" className="flex rounded-full bg-white/10 p-1 text-sm font-semibold">
            {tabs.map((tab) => {
              const active = tab.href === "/" ? pathname === "/" || pathname.startsWith("/personas") : pathname.startsWith(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-1.5 transition ${active ? "bg-white text-[#533cd3]" : "text-white/80 hover:text-white"}`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <a
          href={cta.href}
          className="hidden rounded-full bg-[#ff006f] px-5 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-[#ff006f] sm:block"
        >
          {cta.label}
        </a>
      </div>
    </header>
  );
}
