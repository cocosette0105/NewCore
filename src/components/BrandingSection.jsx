import React, { useState } from 'react';
import {
  Building2,
  Compass,
  ShieldCheck,
  Target,
  User,
  Zap,
  MessageSquare,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_META,
  IDENTITY_AXES,
  BRANDING_PRINCIPLES,
  FODA_DATA,
  BRAND_PERSONA,
  SLACK_MATRIX,
  BUYER_PERSONA,
  PROSUMER_APPROACH,
} from '../data/brandData';

const FODA_FILTERS = [
  { id: 'all', label: 'Todos los cuadrantes (4)' },
  { id: 'internal', label: 'Factores Internos (Fortalezas y Debilidades)' },
  { id: 'external', label: 'Entorno VE (Oportunidades y Amenazas)' },
];

export default function BrandingSection() {
  const [fodaFilter, setFodaFilter] = useState('all');

  const visibleFoda = FODA_DATA.filter((q) => {
    if (fodaFilter === 'internal') return q.key === 'fortalezas' || q.key === 'debilidades';
    if (fodaFilter === 'external') return q.key === 'oportunidades' || q.key === 'amenazas';
    return true;
  });

  return (
    <section id="branding" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Encabezado de Sección */}
      <div className="mb-10 flex flex-col gap-3 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-block rounded-full bg-[#3B0A5A]/10 px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-[#3B0A5A]">
            Primera Parte
          </span>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#3B0A5A] sm:text-4xl">
            Branding e Identidad Estratégica
          </h2>
        </div>
        <p className="max-w-xl text-sm text-slate-600">
          Construcción corporativa alineada con la taxonomía de Adá-Lameiras (2022), los 3 ejes distintivos, los 5 principios del branding, la matriz estratégica y el enfoque de prosumidor.
        </p>
      </div>

      {/* 1. Origen, Clasificación y Misión/Visión */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1746A2]">
            <Building2 className="h-4 w-4 text-[#FF731D]" />
            Nombre, Origen y Clasificación (Adá-Lameiras, 2022)
          </div>
          <h3 className="mt-2 font-heading text-2xl font-extrabold text-slate-900">
            ¿Quién es {BRAND_META.name}?
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{BRAND_META.origin}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {BRAND_META.classification.map((c) => (
              <div
                key={c.type}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <span className="font-heading text-sm font-extrabold text-[#3B0A5A]">
                  {c.type}
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl bg-[#1746A2] p-6 text-white shadow-sm lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFE178]">
              <Compass className="h-4 w-4" />
              Propósito Institucional
            </div>
            <h3 className="mt-2 font-heading text-xl font-extrabold">Nuestra Misión</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-100">{BRAND_META.mission}</p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
            <h4 className="font-heading text-sm font-bold text-[#FFE178]">Visión</h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-100">{BRAND_META.vision}</p>
          </div>
        </div>
      </div>

      {/* 1b. Eslogan y Promesa de Marca */}
      <div className="mt-6 grid gap-4 rounded-3xl border border-[#3B0A5A]/15 bg-gradient-to-r from-[#3B0A5A] to-[#1746A2] p-6 text-white shadow-sm md:grid-cols-12">
        <div className="md:col-span-5 md:border-r md:border-white/20 md:pr-6">
          <span className="font-heading text-[11px] font-bold uppercase tracking-widest text-[#FFE178]">
            Eslogan
          </span>
          <p className="mt-1.5 font-heading text-lg font-extrabold leading-snug sm:text-xl">
            «{BRAND_META.slogan}»
          </p>
        </div>
        <div className="md:col-span-7 md:pl-2">
          <span className="font-heading text-[11px] font-bold uppercase tracking-widest text-[#93C5FD]">
            Promesa de Marca
          </span>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-100 sm:text-sm">
            {BRAND_META.promise}
          </p>
        </div>
      </div>

      {/* 1c. Origen Conceptual y Evolución de Marca (Antes -> Después) */}
      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-wider text-[#FF731D]">
              <Sparkles className="h-3.5 w-3.5" />
              Metáfora de Isaac Newton (1660) &amp; Rebranding
            </span>
            <h3 className="mt-1 font-heading text-xl font-extrabold text-[#3B0A5A]">
              Origen Conceptual y Evolución de Marca (Antes → Después)
            </h3>
          </div>
          <span className="inline-block self-start rounded-full bg-[#EFF6FF] px-3 py-1 font-heading text-[11px] font-bold text-[#1746A2] sm:self-auto">
            Principio: mantenimiento y mejora de la marca
          </span>
        </div>

        <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-12">
          {/* Antes: Concepto Inicial / Inspiración */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-6">
            <div>
              <span className="inline-block rounded-full bg-[#3B0A5A] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-[#FFE178]">
                Concepto Inicial / Inspiración
              </span>
              <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-[#2D0746]">
                <img
                  src="./assets/logo/11_diagrama_prisma_origen.svg"
                  alt="Diagrama conceptual del prisma de Newton: Problema complejo entra, NewCore ordena y salen soluciones modulares"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                <span className="block font-heading text-[10px] font-extrabold uppercase text-[#3B0A5A]">
                  Luz blanca que entra
                </span>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                  <strong className="text-slate-900">Problema complejo:</strong> procesos lentos, manuales y fragmentados.
                </p>
              </div>
              <div className="rounded-xl border border-[#FF731D]/30 bg-[#FFF7ED] p-2.5">
                <span className="block font-heading text-[10px] font-extrabold uppercase text-[#C2410C]">
                  El prisma
                </span>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-700">
                  <strong className="text-slate-900">NewCore:</strong> núcleo tecnológico que recibe y ordena la complejidad.
                </p>
              </div>
              <div className="rounded-xl border border-[#5F9DF7]/40 bg-[#EFF6FF] p-2.5">
                <span className="block font-heading text-[10px] font-extrabold uppercase text-[#1746A2]">
                  Espectro que sale
                </span>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-700">
                  <strong className="text-slate-900">Soluciones modulares:</strong> académica, administrativa y comunicacional.
                </p>
              </div>
            </div>
          </div>

          {/* Conector central Evolución */}
          <div className="flex flex-col items-center justify-center gap-1.5 py-1 lg:col-span-1">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF731D] text-white shadow-sm">
              <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
            </div>
            <span className="text-center font-heading text-[10px] font-extrabold uppercase tracking-wider text-[#FF731D]">
              Evolución
            </span>
          </div>

          {/* Después: Identificador Oficial Actual */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-[#1746A2]/25 bg-gradient-to-br from-white to-[#EFF6FF] p-4 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-[#1746A2] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-white">
                Identificador Oficial Actual (Núcleo Prismático)
              </span>
              <div className="mt-3 flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-5">
                <img
                  src="./assets/logo/01_imagotipo_color_horizontal.svg"
                  alt="Identificador Oficial Actual NewCore - Núcleo Prismático"
                  className="h-16 w-auto object-contain"
                />
                <div className="flex items-center gap-3 rounded-lg bg-[#F8FAFC] px-3 py-1.5 text-[11px] font-semibold text-slate-600">
                  <img
                    src="./assets/logo/08_isotipo_color.svg"
                    alt="Isotipo a escala mínima"
                    className="h-6 w-6 object-contain"
                  />
                  <span>Legibilidad verificada desde 24×24 px</span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5">
              <h4 className="font-heading text-xs font-extrabold uppercase tracking-wide text-[#3B0A5A]">
                Justificación del Rebranding
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Bajo el principio de <strong>mantenimiento y mejora de la marca a lo largo del tiempo</strong>, evolucionamos de una metáfora literal del prisma hacia una geometría sintética (<em>Núcleo Prismático</em>) que garantiza lectura nítida a <strong>24×24 px</strong>, alto contraste sobre fondos oscuros (&gt;10:1) y solidez institucional B2B.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Los 3 Ejes Distintivos y los 5 Principios */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
          <h3 className="font-heading text-lg font-extrabold text-[#3B0A5A]">
            Los 3 Ejes de Identidad
          </h3>
          <div className="mt-4 space-y-3">
            {IDENTITY_AXES.map((axis) => (
              <div
                key={axis.id}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
                style={{ borderLeftWidth: '5px', borderLeftColor: axis.accent }}
              >
                <h4 className="font-heading text-sm font-bold text-slate-900">{axis.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{axis.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-lg font-extrabold text-[#3B0A5A]">
              Cumplimiento de los 5 Principios del Branding
            </h3>
            <ShieldCheck className="h-5 w-5 text-[#FF731D]" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {BRANDING_PRINCIPLES.map((p) => (
              <div
                key={p.n}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#3B0A5A] font-heading text-[11px] font-extrabold text-[#FFE178]">
                    {p.n}
                  </span>
                  <h4 className="font-heading text-sm font-bold text-[#1746A2]">{p.title}</h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Análisis FODA Corporativo Interactivo */}
      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-2xl font-extrabold text-[#3B0A5A]">
              Análisis FODA Corporativo
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Atributos empresariales EdTech en el sector de educación superior venezolano. Filtra para analizar el plano interno o externo:
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FODA_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFodaFilter(f.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  fodaFilter === f.id
                    ? 'bg-[#1746A2] text-white shadow-sm'
                    : 'border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {visibleFoda.map((quad) => (
            <div
              key={quad.key}
              className={`rounded-2xl border ${quad.border} bg-[#F8FAFC] p-5`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={`rounded-lg px-3 py-1 font-heading text-xs font-extrabold uppercase tracking-wider text-white ${quad.badgeBg}`}
                >
                  {quad.label}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {quad.scope}
                </span>
              </div>
              <ul className="space-y-3">
                {quad.items.map((item) => (
                  <li key={item.title} className="rounded-xl bg-white p-3.5 shadow-sm">
                    <div className="font-heading text-sm font-bold text-slate-900">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Brand Persona y Tono Comunicacional */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl bg-[#3B0A5A] p-6 text-white lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FFE178]">
            Brand Persona · Arquetipo {BRAND_PERSONA.archetype}
          </span>
          <h3 className="mt-2 font-heading text-2xl font-extrabold">
            {BRAND_PERSONA.profile}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            {BRAND_PERSONA.description}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
          <h3 className="font-heading text-lg font-extrabold text-[#3B0A5A]">
            Tono Comunicacional
          </h3>
          <div className="mt-4 grid gap-3">
            {BRAND_PERSONA.tones.map((t) => (
              <div
                key={t.name}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5"
              >
                <span className="mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[#FF731D]" />
                <div>
                  <div className="font-heading text-sm font-bold text-[#1746A2]">{t.name}</div>
                  <p className="text-xs text-slate-600">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Cuadro Estratégico Estilo Slack */}
      <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-[#F8FAFC] p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1746A2]">
            <Target className="h-4 w-4 text-[#FF731D]" />
            Segmentación Estratégica
          </div>
          <h3 className="mt-1 font-heading text-2xl font-extrabold text-[#3B0A5A]">
            Matriz Comparativa: Mercado, Competencia, Target y Audiencia
          </h3>
          <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs sm:grid-cols-3">
            <div>
              <span className="font-bold text-[#3B0A5A]">Marca:</span>
              <p className="mt-1 text-slate-600">{SLACK_MATRIX.brand}</p>
            </div>
            <div>
              <span className="font-bold text-[#1746A2]">Propuesta de valor:</span>
              <p className="mt-1 text-slate-600">{SLACK_MATRIX.valueProp}</p>
            </div>
            <div>
              <span className="font-bold text-[#FF731D]">Producto principal:</span>
              <p className="mt-1 text-slate-600">{SLACK_MATRIX.mainProduct}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-px bg-slate-200 md:grid-cols-3">
          {SLACK_MATRIX.cells.map((cell) => (
            <div key={cell.title} className="flex flex-col bg-white">
              <div className={`px-5 py-3 font-heading text-sm font-extrabold ${cell.accent}`}>
                {cell.title}
              </div>
              <div className="flex-1 p-5 text-xs leading-relaxed text-slate-700">
                {cell.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Buyer Persona + Enfoque Prosumidor */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Buyer Persona */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1746A2] text-[#FFE178]">
                <User className="h-7 w-7" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF731D]">
                  Buyer Persona · Decisor B2B
                </span>
                <h3 className="font-heading text-xl font-extrabold text-[#3B0A5A]">
                  {BUYER_PERSONA.name} ({BUYER_PERSONA.age})
                </h3>
                <p className="text-xs font-medium text-slate-600">
                  {BUYER_PERSONA.role} · {BUYER_PERSONA.institution}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-600">{BUYER_PERSONA.bio}</p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#F8FAFC] p-4">
              <h4 className="flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase text-[#1746A2]">
                <CheckCircle2 className="h-4 w-4 text-[#5F9DF7]" />
                Objetivos Clave
              </h4>
              <ul className="mt-2 space-y-2 text-xs text-slate-600">
                {BUYER_PERSONA.goals.map((g) => (
                  <li key={g}>• {g}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#FFF7ED] p-4">
              <h4 className="flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase text-[#C2410C]">
                <AlertTriangle className="h-4 w-4 text-[#FF731D]" />
                Puntos de Dolor
              </h4>
              <ul className="mt-2 space-y-2 text-xs text-slate-700">
                {BUYER_PERSONA.pains.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {BUYER_PERSONA.channels.map((ch) => (
              <span
                key={ch}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700"
              >
                {ch}
              </span>
            ))}
          </div>
        </div>

        {/* Enfoque Prosumidor */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#5F9DF7]/40 bg-gradient-to-br from-[#F8FAFC] to-[#EFF6FF] p-6 shadow-sm lg:col-span-6">
          <div>
            <span className="inline-block rounded-full bg-[#1746A2] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-[#FFE178]">
              Enfoque del Internauta como Prosumidor
            </span>
            <h3 className="mt-3 font-heading text-xl font-extrabold text-[#3B0A5A]">
              Del 50 % Pasivo al 100 % Activo
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {PROSUMER_APPROACH.summary}
            </p>

            <div className="mt-4 space-y-3">
              {PROSUMER_APPROACH.pillars.map((pil, idx) => (
                <div key={pil.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="flex items-center gap-2 font-heading text-sm font-extrabold text-[#1746A2]">
                      {idx === 0 ? (
                        <Zap className="h-4 w-4 text-[#FF731D]" />
                      ) : (
                        <MessageSquare className="h-4 w-4 text-[#3B0A5A]" />
                      )}
                      {pil.title}
                    </h4>
                  </div>
                  <span className="mt-1 inline-block rounded bg-[#5F9DF7]/15 px-2 py-0.5 text-[10px] font-bold text-[#1746A2]">
                    {pil.badge}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{pil.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
