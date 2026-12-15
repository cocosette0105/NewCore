import React from 'react';
import { BRAND_META } from '../data/brandData';

export default function Footer() {
  return (
    <footer className="bg-[#3B0A5A] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <img
            src="./assets/logo/03b_imagotipo_negativo_violeta_transparente.svg"
            alt="NewCore"
            className="h-10 w-auto"
          />
          <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-200">
            {BRAND_META.slogan} Brand Book interactivo y simulador de lanzamiento para instituciones de educación superior en Venezuela.
          </p>
        </div>

        <div className="text-left text-xs text-slate-200 sm:text-right">
          <div className="font-heading text-sm font-bold text-[#FFE178]">
            Autor: {BRAND_META.author}
          </div>
          <div className="mt-1">Branding y Gestión de Medios Digitales · Identidad Oficial NewCore</div>
          <div className="mt-3 flex flex-wrap gap-4 sm:justify-end">
            <a href="#branding" className="hover:text-[#FFE178]">Branding</a>
            <a href="#look-feel" className="hover:text-[#FFE178]">Look & Feel</a>
            <a href="#plan-medios" className="hover:text-[#FFE178]">Plan de Medios</a>
            <a href="#simulador" className="hover:text-[#FFE178]">Simulador Feed</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
