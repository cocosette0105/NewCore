import React, { useState } from 'react';
import {
  Copy,
  Check,
  Grid,
  Type,
  Ban,
  Laptop,
  Smartphone,
  CreditCard,
  Eye,
} from 'lucide-react';
import {
  LOGO_JUSTIFICATION,
  COLOR_PALETTE,
  NEUTRAL_COLORS,
  TYPOGRAPHY_SPEC,
} from '../data/brandData';
import { copyToClipboard } from '../utils/clipboard';

export default function LookAndFeelSection() {
  const [selectedVariant, setSelectedVariant] = useState(LOGO_JUSTIFICATION.variants[0]);
  const [showSafeGrid, setShowSafeGrid] = useState(false);
  const [copiedToken, setCopiedToken] = useState('');

  // Typography tester state
  const [sampleText, setSampleText] = useState(
    'Transformamos la complejidad universitaria en soluciones claras.'
  );
  const [fontFamily, setFontFamily] = useState('Montserrat');
  const [fontWeight, setFontWeight] = useState('800');
  const [fontSize, setFontSize] = useState(32);

  async function handleCopy(label, value) {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedToken(`${label}-${value}`);
      setTimeout(() => setCopiedToken(''), 1800);
    }
  }

  return (
    <section
      id="look-feel"
      className="border-y border-slate-200 bg-white py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="mb-10 flex flex-col gap-3 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-full bg-[#5F9DF7]/20 px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-[#1746A2]">
              Segunda Parte · 4 Puntos
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#3B0A5A] sm:text-4xl">
              Look & Feel — Guía Visual Interactiva
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-600">
            Logotipo oficial <strong>Propuesta B (Núcleo Prismático)</strong>, normativa técnica, paleta cromática 60-30-10 con copiado instantáneo y sistema tipográfico Montserrat + Inter.
          </p>
        </div>

        {/* 1. Justificación + Visor Interactivo del Logotipo */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6">
              <span className="rounded-full bg-[#3B0A5A] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-[#FFE178]">
                Identificador Oficial
              </span>
              <h3 className="mt-3 font-heading text-2xl font-extrabold text-[#3B0A5A]">
                {LOGO_JUSTIFICATION.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {LOGO_JUSTIFICATION.intro}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {LOGO_JUSTIFICATION.coreMeaning}
              </p>

              <div className="mt-4 space-y-2.5">
                {LOGO_JUSTIFICATION.facets.map((f) => (
                  <div
                    key={f.name}
                    className="rounded-xl border border-slate-200 bg-white p-3"
                  >
                    <div className="font-heading text-xs font-extrabold text-[#1746A2]">
                      {f.name} → {f.role}
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-slate-600">{f.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-[#1746A2]/25 bg-[#1746A2]/5 p-3.5 text-xs text-slate-700">
                <strong className="text-[#1746A2]">Ajuste de contraste en #1746A2: </strong>
                {LOGO_JUSTIFICATION.contrastNote}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <h4 className="font-heading text-sm font-extrabold text-[#3B0A5A]">
                Especificaciones Técnicas
              </h4>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-[#F8FAFC] p-3">
                  <dt className="font-bold text-slate-500">Retícula base</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {LOGO_JUSTIFICATION.specs.grid}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] p-3">
                  <dt className="font-bold text-slate-500">Área de seguridad</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {LOGO_JUSTIFICATION.specs.safeArea}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] p-3">
                  <dt className="font-bold text-slate-500">Mínimo digital</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {LOGO_JUSTIFICATION.specs.minDigital}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] p-3">
                  <dt className="font-bold text-slate-500">Mínimo impreso</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {LOGO_JUSTIFICATION.specs.minPrint}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Visor Interactivo */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-[#1746A2]" />
                  <span className="font-heading text-sm font-extrabold text-[#3B0A5A]">
                    Visor Interactivo de Variaciones
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowSafeGrid((v) => !v)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    showSafeGrid
                      ? 'bg-[#FF731D] text-white shadow-sm'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Grid className="h-4 w-4" />
                  {showSafeGrid ? 'Ocultar Retícula y Área 1x' : 'Mostrar Retícula y Área 1x'}
                </button>
              </div>

              {/* Botonera de variantes */}
              <div className="mt-4 flex flex-wrap gap-2">
                {LOGO_JUSTIFICATION.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      selectedVariant.id === v.id
                        ? 'bg-[#1746A2] text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              {/* Escenario de exhibición */}
              <div
                className={`relative mt-5 flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 p-8 transition-colors ${
                  showSafeGrid && selectedVariant.bg === 'bg-white'
                    ? 'prism-grid-bg'
                    : selectedVariant.bg
                }`}
              >
                {showSafeGrid && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(95,157,247,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(95,157,247,0.45) 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />
                )}
                <div
                  className={`relative flex items-center justify-center rounded-xl transition-all ${
                    showSafeGrid
                      ? 'border-2 border-dashed border-[#FF731D] bg-[#FF731D]/10 px-10 py-8'
                      : 'p-2'
                  }`}
                >
                  {showSafeGrid && (
                    <>
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded bg-[#FF731D] px-2 py-0.5 text-[10px] font-bold text-white">
                        Área de seguridad: 1x
                      </span>
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 rounded bg-[#FF731D] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        1x
                      </span>
                      <span className="absolute -right-3 top-1/2 -translate-y-1/2 rounded bg-[#FF731D] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        1x
                      </span>
                    </>
                  )}
                  <img
                    src={selectedVariant.src}
                    alt={selectedVariant.label}
                    className={`object-contain ${
                      selectedVariant.id === 'color-v' || selectedVariant.id === 'avatar'
                        ? 'h-40 w-40'
                        : 'h-24 w-auto sm:h-28'
                    }`}
                  />
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-slate-600">
                <strong className="text-[#3B0A5A]">{selectedVariant.label}:</strong>{' '}
                {selectedVariant.note}
              </p>
            </div>

            {/* Lámina Técnica Completa */}
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="font-heading text-sm font-extrabold text-[#3B0A5A]">
                  Lámina Técnica Oficial (Retícula, Mínimos y Prohibiciones)
                </h4>
                <a
                  href="./assets/logo/10_lamina_tecnica_logotipo.png"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#1746A2] underline"
                >
                  Abrir HD
                </a>
              </div>
              <img
                src="./assets/logo/10_lamina_tecnica_logotipo.png"
                alt="Lámina técnica del logotipo NewCore Propuesta B"
                className="w-full rounded-xl border border-slate-200 shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Usos Incorrectos */}
        <div className="mt-10 rounded-3xl border border-red-200 bg-red-50/40 p-6">
          <div className="flex items-center gap-2 font-heading text-base font-extrabold text-red-800">
            <Ban className="h-5 w-5 text-red-600" />
            Galería de Usos Incorrectos (Prohibiciones de Marca)
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOGO_JUSTIFICATION.incorrectUses.map((bad) => (
              <div
                key={bad.title}
                className="rounded-2xl border border-red-200 bg-white p-4 shadow-sm"
              >
                <div
                  className={`relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-slate-200 ${
                    bad.mode === 'contrast' ? 'bg-[#1746A2]' : 'bg-[#F8FAFC]'
                  }`}
                >
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">
                    ✕
                  </span>
                  <img
                    src="./assets/logo/01_imagotipo_color_horizontal.svg"
                    alt={bad.title}
                    className={`h-10 w-auto ${
                      bad.mode === 'stretch'
                        ? 'scale-x-150 scale-y-50'
                        : bad.mode === 'recolor'
                        ? 'hue-rotate-180 saturate-200'
                        : bad.mode === 'rotate'
                        ? '-rotate-12 drop-shadow-[4px_5px_2px_rgba(0,0,0,0.5)]'
                        : ''
                    }`}
                  />
                </div>
                <h5 className="mt-3 font-heading text-xs font-extrabold text-red-900">
                  {bad.title}
                </h5>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">{bad.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Paleta de Colores Interactiva + Regla 60-30-10 */}
        <div className="mt-12">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-heading text-2xl font-extrabold text-[#3B0A5A]">
                Colorimetría Oficial y Regla 60-30-10
              </h3>
              <p className="text-sm text-slate-600">
                Haz clic en cualquier botón para copiar el código exacto en <strong>HEX, RGB o CMYK</strong>.
              </p>
            </div>
            {copiedToken && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                <Check className="h-3.5 w-3.5" />
                ¡Copiado al portapapeles!
              </span>
            )}
          </div>

          {/* Visualizador de Regla 60-30-10 */}
          <div className="mb-6 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5">
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Distribución Jerárquica Obligatoria (60-30-10)</span>
              <span>Cero saturación visual</span>
            </div>
            <div className="flex h-10 w-full overflow-hidden rounded-xl border border-slate-200 shadow-inner">
              <div
                className="flex items-center justify-center bg-[#3B0A5A] text-[11px] font-bold text-white"
                style={{ width: '30%' }}
                title="Base Violeta + Neutros"
              >
                30 % Violeta / Neutro
              </div>
              <div
                className="flex items-center justify-center bg-[#1746A2] text-[11px] font-bold text-white"
                style={{ width: '30%' }}
                title="Base Azul Profundo"
              >
                30 % Azul Base
              </div>
              <div
                className="flex items-center justify-center bg-[#5F9DF7] text-[11px] font-bold text-slate-950"
                style={{ width: '30%' }}
                title="Secundario Azul Claro"
              >
                30 % Secundario
              </div>
              <div
                className="flex items-center justify-center bg-[#FF731D] text-[10px] font-bold text-white"
                style={{ width: '6%' }}
                title="Acento Anaranjado"
              >
                6%
              </div>
              <div
                className="flex items-center justify-center bg-[#FFE178] text-[10px] font-bold text-slate-900"
                style={{ width: '4%' }}
                title="Acento Amarillo"
              >
                4%
              </div>
            </div>
          </div>

          {/* Tarjetas de color */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COLOR_PALETTE.map((c) => (
              <div
                key={c.hex}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div
                  className={`flex h-28 flex-col justify-between p-4 ${
                    c.darkText ? 'text-slate-900' : 'text-white'
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                    {c.role}
                  </span>
                  <span className="font-heading text-lg font-extrabold">{c.hex}</span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h4 className="font-heading text-sm font-extrabold text-slate-900">
                      {c.name}
                    </h4>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">
                      {c.meaning}
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5">
                    {[
                      { label: 'HEX', val: c.hex },
                      { label: 'RGB', val: `rgb(${c.rgb})` },
                      { label: 'CMYK', val: `cmyk(${c.cmyk})` },
                    ].map((fmt) => {
                      const isCopied = copiedToken === `${fmt.label}-${fmt.val}`;
                      return (
                        <button
                          key={fmt.label}
                          type="button"
                          onClick={() => handleCopy(fmt.label, fmt.val)}
                          className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 text-left text-[11px] font-medium text-slate-700 transition hover:border-[#5F9DF7] hover:bg-[#EFF6FF]"
                        >
                          <span className="truncate">
                            <strong className="text-[#1746A2]">{fmt.label}:</strong> {fmt.val}
                          </span>
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5 flex-shrink-0 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 flex-shrink-0 text-slate-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {NEUTRAL_COLORS.map((n) => (
              <div
                key={n.hex}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-xl border border-slate-300"
                    style={{ backgroundColor: n.hex }}
                  />
                  <div>
                    <div className="font-heading text-xs font-extrabold text-slate-900">
                      {n.name} · {n.hex}
                    </div>
                    <div className="text-[11px] text-slate-600">
                      RGB({n.rgb}) · CMYK({n.cmyk}) — {n.note}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('NEUTRAL', n.hex)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Copiar HEX
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Probador Interactivo de Tipografías */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <h3 className="font-heading text-2xl font-extrabold text-[#3B0A5A]">
              Sistema Tipográfico
            </h3>
            {TYPOGRAPHY_SPEC.map((t) => (
              <div
                key={t.family}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-2xl font-extrabold text-[#1746A2]"
                    style={{ fontFamily: t.family }}
                  >
                    {t.family}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 border border-slate-200">
                    Google Fonts
                  </span>
                </div>
                <div className="mt-1 text-xs font-bold text-[#FF731D]">{t.role}</div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{t.justification}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {t.weights.map((w) => (
                    <span
                      key={w}
                      className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 border border-slate-200"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-7">
            <div className="flex items-center gap-2 font-heading text-base font-extrabold text-[#3B0A5A]">
              <Type className="h-5 w-5 text-[#FF731D]" />
              Probador Tipográfico en Vivo
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500">
                  Familia
                </label>
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  <option value="Montserrat">Montserrat (Títulos)</option>
                  <option value="Inter">Inter (Cuerpo / UI)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500">
                  Peso
                </label>
                <select
                  value={fontWeight}
                  onChange={(e) => setFontWeight(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                >
                  <option value="400">Regular (400)</option>
                  <option value="600">SemiBold (600)</option>
                  <option value="700">Bold (700)</option>
                  <option value="800">ExtraBold (800)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500">
                  Tamaño: {fontSize} px
                </label>
                <input
                  type="range"
                  min="16"
                  max="54"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#FF731D]"
                />
              </div>
            </div>

            <input
              type="text"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 focus:border-[#1746A2] focus:outline-none"
              placeholder="Escribe aquí tu texto de prueba..."
            />

            <div className="mt-4 flex min-h-[150px] items-center rounded-2xl border border-slate-200 bg-white p-6">
              <p
                className="break-words leading-tight text-[#3B0A5A]"
                style={{
                  fontFamily,
                  fontWeight: Number(fontWeight),
                  fontSize: `${fontSize}px`,
                }}
              >
                {sampleText || 'NewCore · Claridad Universitaria'}
              </p>
            </div>
          </div>
        </div>

        {/* 4. Mockups Visuales de Aplicación */}
        <div className="mt-12">
          <h3 className="font-heading text-2xl font-extrabold text-[#3B0A5A]">
            Aplicaciones y Mockups de Marca
          </h3>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase text-[#1746A2]">
                <Laptop className="h-4 w-4 text-[#FF731D]" />
                Portal Web Directivo
              </div>
              <div className="rounded-2xl border border-slate-300 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <img
                    src="./assets/logo/01_imagotipo_color_horizontal.svg"
                    alt="Portal NewCore"
                    className="h-5 w-auto"
                  />
                  <span className="rounded bg-[#FF731D] px-2 py-0.5 text-[9px] font-bold text-white">
                    En línea
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-3 w-3/4 rounded bg-[#3B0A5A]/15" />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-[#1746A2] p-2 text-[10px] font-bold text-white">
                      99.4 % Flujo
                    </div>
                    <div className="rounded-lg bg-[#5F9DF7]/20 p-2 text-[10px] font-bold text-[#1746A2]">
                      Actas Digitales
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600">
                Experiencia responsiva de alta legibilidad para control de estudios y gestión administrativa.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase text-[#1746A2]">
                <Smartphone className="h-4 w-4 text-[#FF731D]" />
                App Móvil Estudiantil
              </div>
              <div className="mx-auto w-44 rounded-3xl border-4 border-slate-800 bg-[#3B0A5A] p-3 text-white shadow-md">
                <div className="flex items-center justify-between">
                  <img
                    src="./assets/logo/08_isotipo_color.svg"
                    alt="App"
                    className="h-5 w-5 rounded bg-white p-0.5"
                  />
                  <span className="text-[9px] font-bold text-[#FFE178]">Campus App</span>
                </div>
                <div className="mt-3 rounded-xl bg-white/15 p-2.5 text-[10px]">
                  <div className="font-bold">Inscripción 2026-I</div>
                  <div className="text-[#FFE178]">Completada en 4 min</div>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600">
                Acceso rápido desde cualquier teléfono con bajo consumo de datos móviles.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase text-[#1746A2]">
                <CreditCard className="h-4 w-4 text-[#FF731D]" />
                Carnet Universitario Inteligente
              </div>
              <div className="mx-auto flex w-52 flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <img
                  src="./assets/logo/02_imagotipo_color_vertical.svg"
                  alt="Carnet"
                  className="h-20 w-20"
                />
                <div className="mt-2 w-full border-t border-slate-100 pt-2 text-center">
                  <div className="font-heading text-xs font-extrabold text-[#3B0A5A]">
                    Credencial Digital QR
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-gradient-to-r from-[#3B0A5A] via-[#1746A2] to-[#FF731D]" />
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600">
                Coherencia visual desde el entorno virtual hasta la identidad física del campus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
