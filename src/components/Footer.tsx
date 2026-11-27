const legalLinks = [
  { label: "FAQ", href: "https://www.bricks.com.ar/#faq" },
  { label: "Comunidades", href: "https://www.bricks.com.ar/comunidades" },
  { label: "Política de Privacidad", href: "https://www.bricks.com.ar/policies" },
  { label: "Términos y Condiciones", href: "https://www.bricks.com.ar/terminos" },
  { label: "Defensa del Consumidor", href: "https://autogestion.produccion.gob.ar/consumidores" },
  { label: "Comisiones", href: "https://www.bricks.com.ar/legal-terms/comisiones" },
  { label: "Seguridad", href: "https://www.bricks.com.ar/videos" },
];

const siteLinks = [
  { label: "Home", href: "https://www.bricks.com.ar/" },
  { label: "Servicios", href: "https://www.bricks.com.ar/#feature" },
  { label: "Como es posible", href: "https://www.bricks.com.ar/#pricing" },
  { label: "Arquitectura", href: "https://www.bricks.com.ar/#integration" },
  { label: "Contacto", href: "https://www.bricks.com.ar/#contact" },
  {
    label: "Atención a usuarios financieros",
    href: "https://www.bricks.com.ar/legal-terms/atencion-al-usuario-de-servicios-financieros",
  },
  { label: "Eliminar cuenta", href: "https://www.bricks.com.ar/legal-terms/eliminacion-de-cuenta" },
];

const institutionLinks = [
  {
    label: "PDP",
    href: "https://www.argentina.gob.ar/aaip/datospersonales/reclama/30715414038--RL-2023-25651464-APN-DNPDP#AAIP",
  },
  { label: "BCRA", href: "https://www.bcra.gob.ar/herramientas-conocimientos/" },
];

const appVersion = process.env.NEXT_PUBLIC_APP_VERSION ?? "";

export function Footer() {
  return (
    <footer className="border-t border-[#333333]/10 bg-white/60 px-5 py-10 text-[#333333] backdrop-blur-2xl sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr_1fr]">
        <section>
          <p className="text-sm font-medium text-[#ff006f]">Contacto</p>
          <a className="mt-3 block text-lg font-semibold transition hover:text-[#533cd3]" href="mailto:consultas@bricksm2v.com.ar">
            consultas@bricksm2v.com.ar
          </a>
        </section>

        <nav aria-label="Información legal" className="grid gap-3 text-sm text-[#6f6f6f]">
          {legalLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#ff006f]">
              {link.label}
            </a>
          ))}
        </nav>

        <nav aria-label="Navegación Bricks" className="grid gap-3 text-sm text-[#6f6f6f]">
          {siteLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#533cd3]">
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-5 border-t border-[#333333]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          {institutionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#333333]/10 bg-white/70 px-4 py-2 text-sm font-semibold text-[#533cd3] transition hover:border-[#533cd3]/30 hover:bg-white"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="text-sm text-[#6f6f6f]">Versión: {appVersion}</p>
      </div>
    </footer>
  );
}
