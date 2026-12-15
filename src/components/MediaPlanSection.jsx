import React, { useState } from 'react';
import {
  Instagram,
  Linkedin,
  Filter,
  Copy,
  Check,
  BarChart3,
  Users,
  Wrench,
  Shield,
  ExternalLink,
} from 'lucide-react';
import { CONTENT_PILLARS, POSTS_GRID, GOVERNANCE_DATA } from '../data/brandData';
import { copyToClipboard } from '../utils/clipboard';
import PostModal from './PostModal';

export default function MediaPlanSection() {
  const [simMode, setSimMode] = useState('instagram');
  const [funnelFilter, setFunnelFilter] = useState('Todos');
  const [styleFilter, setStyleFilter] = useState('Todos');
  const [activePostId, setActivePostId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const filteredPosts = POSTS_GRID.filter((p) => {
    const okFunnel = funnelFilter === 'Todos' || p.funnel === funnelFilter;
    const okStyle = styleFilter === 'Todos' || p.webStyle === styleFilter;
    return okFunnel && okStyle;
  });

  const activePost = POSTS_GRID.find((p) => p.id === activePostId) || null;

  async function quickCopy(e, id, text) {
    e.stopPropagation();
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  }

  return (
    <section id="plan-medios" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Encabezado */}
      <div className="mb-10 flex flex-col gap-3 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-block rounded-full bg-[#FF731D]/15 px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-[#C2410C]">
            Tercera Parte
          </span>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#3B0A5A] sm:text-4xl">
            Plan de Medios Digitales y Simulador
          </h2>
        </div>
        <p className="max-w-xl text-sm text-slate-600">
          Pilares estratégicos, iniciativas por plataforma, grilla filtrable de 9 publicaciones (Estilos Web + Funnel Inbound), KPIs y gestión de comunidad.
        </p>
      </div>

      {/* 1. Pilares e Iniciativas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {CONTENT_PILLARS.map((pil) => (
          <div
            key={pil.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            style={{ borderTopWidth: '5px', borderTopColor: pil.color }}
          >
            <div>
              <h3 className="font-heading text-base font-extrabold text-slate-900">
                {pil.name}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600">{pil.goal}</p>
            </div>
            <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-[11.5px]">
              <div>
                <strong className="text-[#3B0A5A]">Instagram:</strong>{' '}
                <span className="text-slate-600">{pil.instagram}</span>
              </div>
              <div>
                <strong className="text-[#1746A2]">LinkedIn B2B:</strong>{' '}
                <span className="text-slate-600">{pil.linkedin}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2. SIMULADOR INTERACTIVO DE FEED (Instagram 3x3 + LinkedIn B2B) */}
      <div id="simulador" className="mt-12 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF731D]">
              Experiencia Prosumidor en Vivo
            </span>
            <h3 className="mt-1 font-heading text-2xl font-extrabold text-[#3B0A5A]">
              Simulador de Lanzamiento: Instagram 3×3 y LinkedIn B2B
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Haz clic en cualquiera de las 9 publicaciones para inspeccionar el arte HD, su copy completo, adaptación B2B, estilo web y KPIs.
            </p>
          </div>

          <div className="inline-flex rounded-2xl border border-slate-200 bg-[#F8FAFC] p-1.5">
            <button
              type="button"
              onClick={() => setSimMode('instagram')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                simMode === 'instagram'
                  ? 'bg-[#3B0A5A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Instagram className="h-4 w-4" />
              Feed 3×3 Instagram
            </button>
            <button
              type="button"
              onClick={() => setSimMode('linkedin')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                simMode === 'linkedin'
                  ? 'bg-[#1746A2] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Linkedin className="h-4 w-4" />
              Vista LinkedIn B2B
            </button>
          </div>
        </div>

        {simMode === 'instagram' ? (
          <div className="mx-auto mt-8 max-w-3xl">
            {/* Perfil simulado de Instagram */}
            <div className="mb-6 flex flex-col items-start gap-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center">
              <img
                src="./assets/logo/09_isotipo_avatar_violeta.png"
                alt="Avatar @newcore.ve"
                className="h-20 w-20 rounded-full border-2 border-[#FF731D] p-0.5 shadow-sm"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-heading text-lg font-extrabold text-slate-900">
                    @newcore.ve
                  </span>
                  <span className="rounded-lg bg-[#1746A2] px-3 py-1 text-xs font-bold text-white">
                    Seguir
                  </span>
                  <span className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                    Diagnóstico B2B
                  </span>
                </div>
                <div className="mt-2 flex gap-5 text-xs font-semibold text-slate-700">
                  <span><strong>9</strong> publicaciones</span>
                  <span><strong>EdTech</strong> Venezuela</span>
                  <span><strong>60-30-10</strong> Visual</span>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  <strong>NewCore · Software Universitario</strong> — Transformamos la complejidad universitaria en soluciones claras. Apps web y móviles para educación superior.
                </p>
              </div>
            </div>

            {/* Cuadrícula 3x3 (4:5 = 1080x1350) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
              {POSTS_GRID.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setActivePostId(post.id)}
                  className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left shadow-sm transition hover:ring-2 hover:ring-[#FF731D]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between bg-slate-950/65 p-2.5 opacity-0 transition group-hover:opacity-100">
                    <span className="self-start rounded bg-[#FF731D] px-2 py-0.5 font-heading text-[10px] font-extrabold text-white">
                      #{post.code} · {post.funnel}
                    </span>
                    <div className="text-white">
                      <div className="line-clamp-2 font-heading text-xs font-bold">
                        {post.title}
                      </div>
                      <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#FFE178]">
                        Ver arte y copy <ExternalLink className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Vista LinkedIn B2B */
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {POSTS_GRID.map((post) => (
              <article
                key={post.id}
                onClick={() => setActivePostId(post.id)}
                className="flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm transition hover:-translate-y-1 hover:border-[#1746A2]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white p-3.5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="./assets/logo/09_isotipo_avatar_violeta.png"
                        alt="NewCore LinkedIn"
                        className="h-9 w-9 rounded-lg"
                      />
                      <div>
                        <div className="font-heading text-xs font-extrabold text-slate-900">
                          NewCore Tecnología Educativa
                        </div>
                        <div className="text-[10.5px] text-slate-500">
                          Post #{post.code} · {post.funnel} · {post.webStyle}
                        </div>
                      </div>
                    </div>
                    <Linkedin className="h-4 w-4 text-[#1746A2]" />
                  </div>

                  <div className="p-4">
                    <p className="line-clamp-5 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                      {post.liCopy}
                    </p>
                  </div>

                  <div className="px-4 pb-3">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="aspect-[4/5] w-full rounded-xl border border-slate-200 object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5">
                  <span className="text-[11px] font-bold text-[#1746A2]">
                    Abrir ficha completa →
                  </span>
                  <button
                    type="button"
                    onClick={(e) => quickCopy(e, post.id, post.liCopy)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    {copiedId === post.id ? (
                      <Check className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedId === post.id ? 'Copiado' : 'Copiar B2B'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* 3. Tabla Filtrable de la Grilla */}
      <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-heading text-xl font-extrabold text-[#3B0A5A]">
              Matriz Filtrable de la Grilla (Estilos Web + Funnel Inbound)
            </h3>
            <p className="text-xs text-slate-600">
              Haz clic en cualquier fila para abrir el arte y su copy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
              <Filter className="h-3.5 w-3.5" /> Filtros:
            </span>
            <select
              value={funnelFilter}
              onChange={(e) => setFunnelFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold"
            >
              <option value="Todos">Todas las fases del Funnel</option>
              <option value="Atracción">Atracción</option>
              <option value="Interacción">Interacción</option>
              <option value="Conversión">Conversión</option>
              <option value="Fidelidad">Fidelidad</option>
            </select>

            <select
              value={styleFilter}
              onChange={(e) => setStyleFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold"
            >
              <option value="Todos">Todos los Estilos Web</option>
              <option value="Informativo">Informativo</option>
              <option value="Persuasivo">Persuasivo</option>
              <option value="Creativo">Creativo (de entretenimiento)</option>
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] font-heading text-[11px] uppercase tracking-wider text-slate-600">
                <th className="px-3 py-3">N°</th>
                <th className="px-3 py-3">Publicación</th>
                <th className="px-3 py-3">Pilar</th>
                <th className="px-3 py-3">Estilo Web</th>
                <th className="px-3 py-3">Enfoque</th>
                <th className="px-3 py-3">Funnel</th>
                <th className="px-3 py-3">Objetivo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPosts.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => setActivePostId(p.id)}
                  className="cursor-pointer transition hover:bg-[#EFF6FF]"
                >
                  <td className="px-3 py-3 font-heading font-extrabold text-[#3B0A5A]">
                    #{p.code}
                  </td>
                  <td className="px-3 py-3 font-semibold text-slate-900">{p.title}</td>
                  <td className="px-3 py-3 text-slate-600">{p.pillar}</td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700">
                      {p.webStyle}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 font-semibold ${
                        p.approach === 'Redacción Publicitaria'
                          ? 'bg-[#FF731D]/15 text-[#C2410C]'
                          : 'bg-[#5F9DF7]/15 text-[#1746A2]'
                      }`}
                    >
                      {p.approach}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-bold text-[#1746A2]">{p.funnel}</td>
                  <td className="px-3 py-3 text-slate-600">{p.objective}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Cierre Estratégico: Herramientas, Roles, 3 KPIs y Comunidad */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {/* Herramientas y Roles */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-heading text-lg font-extrabold text-[#3B0A5A]">
              <Wrench className="h-5 w-5 text-[#FF731D]" />
              Plataformas y Herramientas de Gestión
            </h3>
            <div className="mt-4 space-y-2.5">
              {GOVERNANCE_DATA.tools.map((t) => (
                <div
                  key={t.name}
                  className="flex flex-col justify-between gap-1 rounded-xl bg-[#F8FAFC] p-3 text-xs sm:flex-row sm:items-center"
                >
                  <div>
                    <strong className="text-[#1746A2]">{t.name}</strong>{' '}
                    <span className="text-slate-400">· {t.category}</span>
                  </div>
                  <span className="text-slate-600 sm:text-right">{t.role}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-heading text-lg font-extrabold text-[#3B0A5A]">
              <Users className="h-5 w-5 text-[#5F9DF7]" />
              Roles en la Gestión de Medios
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {GOVERNANCE_DATA.roles.map((r) => (
                <div key={r.title} className="rounded-2xl bg-[#F8FAFC] p-3.5 text-xs">
                  <div className="font-heading font-extrabold text-[#1746A2]">{r.title}</div>
                  <p className="mt-1 text-slate-600">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Niveles de KPIs + Gestión de Comunidad */}
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#1746A2] p-6 text-white shadow-sm">
            <h3 className="flex items-center gap-2 font-heading text-lg font-extrabold">
              <BarChart3 className="h-5 w-5 text-[#FFE178]" />
              Los 3 Niveles de KPIs
            </h3>
            <div className="mt-4 space-y-3">
              {GOVERNANCE_DATA.kpiLevels.map((k) => (
                <div key={k.level} className="rounded-2xl bg-white/10 p-3.5 text-xs">
                  <div className="font-heading font-extrabold text-[#FFE178]">{k.level}</div>
                  <p className="mt-1 text-slate-100">{k.metrics}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-heading text-lg font-extrabold text-[#3B0A5A]">
              <Shield className="h-5 w-5 text-[#FF731D]" />
              Gestión de Comunidades (4 Pautas)
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {GOVERNANCE_DATA.communityProtocol.map((c) => (
                <div key={c.step} className="rounded-2xl bg-[#F8FAFC] p-3.5 text-xs">
                  <div className="font-heading font-extrabold text-[#3B0A5A]">{c.step}</div>
                  <p className="mt-1 text-slate-600">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal interactivo */}
      <PostModal
        post={activePost}
        initialPlatform={simMode === 'linkedin' ? 'linkedin' : 'instagram'}
        onClose={() => setActivePostId(null)}
        onSelectPost={(id) => setActivePostId(id)}
        totalPosts={POSTS_GRID.length}
      />
    </section>
  );
}
