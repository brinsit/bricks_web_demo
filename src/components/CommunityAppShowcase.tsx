"use client";

import Image from "next/image";
import { useState } from "react";

// Colores y logos tomados del look & feel real de cada comunidad en app_mobile_m2v.
const apps = [
  {
    id: "edlp",
    name: "Estudiantes de La Plata",
    short: "EdeLP",
    logo: "/assets/comunidades/logo_edlp.png",
    primary: "#E41E26",
    accent: "#ADA072",
    soft: "#fdecec",
    perk: "Entradas y descuentos en el Estadio",
  },
  {
    id: "santa-barbara",
    name: "Santa Bárbara Hockey Club",
    short: "Santa Bárbara",
    logo: "/assets/comunidades/logo_santa_barbara.png",
    primary: "#006634",
    accent: "#FFFFFF",
    soft: "#e6f2ec",
    perk: "Beneficios para socios y exsocios",
  },
  {
    id: "los-tilos",
    name: "Club Los Tilos",
    short: "Los Tilos",
    logo: "/assets/comunidades/logo_tilos.png",
    primary: "#07361C",
    accent: "#F2C230",
    soft: "#e7eee9",
    perk: "Beneficios para socios y exsocios",
  },
];

export function CommunityAppShowcase() {
  const [selected, setSelected] = useState(apps[0]);

  return (
    <div>
      {/* Teléfono */}
      <div className="mx-auto w-72 rounded-[2.75rem] border-8 border-[#333333] bg-white p-4 text-[#333333] shadow-[0_35px_110px_rgba(0,0,0,0.35)] transition-colors">
        <div className="flex items-center gap-3">
          <Image
            src={selected.logo}
            alt={selected.name}
            width={40}
            height={40}
            className="size-10 rounded-xl object-contain"
            style={{ backgroundColor: selected.primary }}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{selected.name}</p>
            <p className="text-xs text-[#6f6f6f]">con tecnología Bricks</p>
          </div>
        </div>

        <div className="mt-4 rounded-[1.75rem] p-5 text-white transition-colors" style={{ backgroundColor: selected.primary }}>
          <p className="text-xs text-white/75">Saldo disponible</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">$ 52.840</p>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-white/70">Ejemplo ilustrativo</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 font-semibold">980 pts</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
          {["Transferir", "Pagar QR", "Beneficios"].map((action) => (
            <div key={action} className="rounded-2xl px-1 py-3 transition-colors" style={{ backgroundColor: selected.soft, color: selected.primary }}>
              {action}
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-2xl border p-4 transition-colors" style={{ borderColor: selected.soft }}>
          <p className="text-xs text-[#6f6f6f]">Para vos</p>
          <p className="mt-1 text-sm font-semibold">{selected.perk}</p>
          <span
            className="mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: selected.accent === "#FFFFFF" ? selected.primary : selected.accent,
              color: selected.accent === "#FFFFFF" ? "#FFFFFF" : "#333333",
            }}
          >
            Ver más
          </span>
        </div>

        <div className="mt-4 flex justify-around border-t pt-3 text-[10px] font-semibold text-[#b4b4b4]">
          <span style={{ color: selected.primary }}>Inicio</span>
          <span>Pagos</span>
          <span>Beneficios</span>
          <span>Perfil</span>
        </div>
      </div>

      <div role="tablist" aria-label="Comunidad" className="mt-6 flex flex-wrap justify-center gap-2">
        {apps.map((app) => {
          const active = app.id === selected.id;
          return (
            <button
              key={app.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(app)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                active ? "bg-white text-[#333333]" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <span className="size-3 rounded-full ring-2 ring-white/60" style={{ backgroundColor: app.primary }} />
              {app.short}
            </button>
          );
        })}
      </div>
    </div>
  );
}
