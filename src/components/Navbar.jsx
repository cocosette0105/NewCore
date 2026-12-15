import React, { useState } from 'react';
import { Menu, X, Sparkles, Grid3X3 } from 'lucide-react';

const LINKS = [
  { href: '#branding', label: '1. Branding' },
  { href: '#look-feel', label: '2. Look & Feel' },
  { href: '#plan-medios', label: '3. Plan de Medios' },
  { href: '#simulador', label: 'Simulador Feed' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3 focus:outline-none">
          <img
            src="./assets/logo/01_imagotipo_color_horizontal.svg"
            alt="Logotipo oficial de NewCore"
            className="h-9 w-auto sm:h-10"
          />
          <span className="hidden rounded-full bg-[#3B0A5A]/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#3B0A5A] sm:inline-block">
            Brand Book 2.0
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-[#1746A2]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5F9DF7]/40 bg-[#5F9DF7]/10 px-3 py-1 text-xs font-semibold text-[#1746A2]">
            <Sparkles className="h-3.5 w-3.5 text-[#FF731D]" />
            Modo Prosumidor
          </span>
          <a
            href="#simulador"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF731D] px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#e86312]"
          >
            <Grid3X3 className="h-4 w-4" />
            Feed 3×3
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          aria-label="Abrir menú"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
