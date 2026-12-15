import React, { useEffect, useState } from 'react';
import { X, Copy, Check, ChevronLeft, ChevronRight, Instagram, Linkedin } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

export default function PostModal({ post, initialPlatform = 'instagram', onClose, onSelectPost, totalPosts }) {
  const [platformTab, setPlatformTab] = useState(initialPlatform);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPlatformTab(initialPlatform);
  }, [initialPlatform, post?.id]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!post) return null;

  const activeCopy = platformTab === 'linkedin' ? post.liCopy : post.igCopy;

  async function handleCopy() {
    const ok = await copyToClipboard(activeCopy);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-slate-900"
          aria-label="Cerrar modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Arte HD */}
        <div className="flex items-center justify-center bg-slate-100 p-4 lg:col-span-6">
          <img
            src={post.image}
            alt={post.title}
            className="max-h-[76vh] w-auto rounded-2xl object-contain shadow-md"
          />
        </div>

        {/* Ficha estratégica + Copy */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 lg:col-span-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-lg bg-[#3B0A5A] px-2.5 py-1 font-heading text-xs font-extrabold text-[#FFE178]">
                Post #{post.code}
              </span>
              <span className="rounded-full bg-[#1746A2]/10 px-3 py-1 text-xs font-bold text-[#1746A2]">
                Funnel: {post.funnel}
              </span>
              <span className="rounded-full bg-[#FF731D]/15 px-3 py-1 text-xs font-bold text-[#C2410C]">
                Estilo Web: {post.webStyle}
              </span>
            </div>

            <h3 className="font-heading text-xl font-extrabold text-[#3B0A5A]">
              {post.title}
            </h3>

            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 text-xs">
              <div>
                <span className="font-bold text-slate-500">Pilar:</span>
                <p className="font-semibold text-slate-900">{post.pillar}</p>
              </div>
              <div>
                <span className="font-bold text-slate-500">Enfoque:</span>
                <p className="font-semibold text-slate-900">{post.approach}</p>
              </div>
              <div className="col-span-2">
                <span className="font-bold text-slate-500">Objetivo:</span>
                <p className="text-slate-700">{post.objective}</p>
              </div>
            </div>

            {/* Alternador Instagram / LinkedIn */}
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-xl border border-slate-200 bg-[#F8FAFC] p-1">
                  <button
                    type="button"
                    onClick={() => setPlatformTab('instagram')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      platformTab === 'instagram'
                        ? 'bg-[#3B0A5A] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    Instagram
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlatformTab('linkedin')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      platformTab === 'linkedin'
                        ? 'bg-[#1746A2] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn B2B
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF731D] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#e86312]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? '¡Caption copiado!' : 'Copiar caption'}
                </button>
              </div>

              <div className="max-h-56 overflow-y-auto whitespace-pre-line rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs leading-relaxed text-slate-800">
                {activeCopy}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                KPIs de medición de la pieza:
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {post.kpis.map((k) => (
                  <span
                    key={k}
                    className="rounded-full border border-[#5F9DF7]/40 bg-[#5F9DF7]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#1746A2]"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
            <button
              type="button"
              disabled={post.id <= 1}
              onClick={() => onSelectPost(post.id - 1)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>
            <span className="text-xs font-semibold text-slate-500">
              {post.id} de {totalPosts}
            </span>
            <button
              type="button"
              disabled={post.id >= totalPosts}
              onClick={() => onSelectPost(post.id + 1)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
