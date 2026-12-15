import React from 'react';
import { ArrowRight, Layers, Palette, Megaphone, UserCheck } from 'lucide-react';
import { BRAND_META } from '../data/brandData';

const QUICK_CARDS = [
  {
    href: '#branding',
    num: '01',
    title: 'Branding Estratégico',
    desc: 'Taxonomía, 3 ejes, 5 principios, FODA corporativo, matriz de segmentación y Buyer Persona.',
    icon: Layers,
    color: 'border-t-[#3B0A5A]',
  },
  {
    href: '#look-feel',
    num: '02',
    title: 'Look & Feel Interactivo',
    desc: 'Visor del Núcleo Prismático, retícula 1x, copiado HEX/RGB/CMYK y probador tipográfico.',
    icon: Palette,
    color: 'border-t-[#5F9DF7]',
  },
  {
    href: '#plan-medios',
    num: '03',
    title: 'Plan de Medios + Feed 3×3',
    desc: 'Pilares, tabla filtrable de 9 posts y simulador dual Instagram + LinkedIn B2B.',
    icon: Megaphone,
    color: 'border-t-[#FF731D]',
  },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-[#3B0A5A] via-[#27165F] to-[#1746A2] text-white"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#5F9DF7]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-80 w-80 rounded-full bg-[#FF731D]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#5F9DF7]/40 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#FFE178]">
              <span>PROYECTO FINAL · BRANDING Y GESTIÓN DE MEDIOS DIGITALES</span>
              <span className="text-white/40">•</span>
              <span className="inline-flex items-center gap-1 text-white">
                <UserCheck className="h-3.5 w-3.5 text-[#FFE178]" />
                Autor: {BRAND_META.author}
              </span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {BRAND_META.slogan}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {BRAND_META.promise}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#simulador"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF731D] px-5 py-3 font-heading text-sm font-bold text-white shadow-lg shadow-[#FF731D]/30 transition hover:bg-[#e86312]"
              >
                Abrir Simulador de Feed 3×3
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#look-feel"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 font-heading text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Probar Paleta y Logotipo
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-heading text-xs font-bold uppercase tracking-widest text-[#FFE178]">
                  Metáfora del Prisma (1660)
                </span>
                <span className="rounded-full bg-[#5F9DF7]/25 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  Identidad Oficial
                </span>
              </div>
              <div className="flex flex-col items-center rounded-2xl bg-[#3B0A5A]/70 p-6 text-center">
                <img
                  src="./assets/logo/03b_imagotipo_negativo_violeta_transparente.svg"
                  alt="Imagotipo NewCore Núcleo Prismático"
                  className="h-20 w-auto"
                />
                <p className="mt-4 text-xs leading-relaxed text-slate-200">
                  Un problema complejo entra al <strong className="text-[#FFE178]">núcleo central</strong> y se refracta en tres soluciones modulares: <span className="font-semibold text-white">Académica</span>, <span className="font-semibold text-[#93C5FD]">Administrativa</span> y <span className="font-semibold text-[#FFE178]">Comunicacional</span>.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {QUICK_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.href}
                href={card.href}
                className={`group rounded-2xl border border-white/15 border-t-4 ${card.color} bg-white p-5 text-slate-900 shadow-lg transition hover:-translate-y-1`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#1746A2]">
                    Sección {card.num}
                  </span>
                  <Icon className="h-5 w-5 text-[#3B0A5A] transition group-hover:text-[#FF731D]" />
                </div>
                <h2 className="mt-2 font-heading text-lg font-extrabold text-[#3B0A5A]">
                  {card.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{card.desc}</p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
