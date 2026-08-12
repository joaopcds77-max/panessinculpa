import React from 'react';
import { Wheat, Heart, ArrowUp, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onGoToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onGoToTop }) => {
  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-color)] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-[var(--border-color)]">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-600 text-white flex items-center justify-center">
                <Wheat className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-base text-[var(--text-main)]">
                Panes Sin Culpa
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Plataforma de educación en panadería artesanal sin gluten, sin lácteos y sin azúcar refinada. Diseñada para aprender desde casa al ritmo de cada alumno.
            </p>
          </div>

          {/* Guarantee / Quality */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-main)]">
              Compromiso de Calidad
            </h4>
            <ul className="text-xs text-[var(--text-muted)] space-y-1.5">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                <span>Ingredientes naturales y de fácil acceso</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                <span>Fórmulas verificadas en pesaje por gramos</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                <span>Formatos optimizados para celular y tablet</span>
              </li>
            </ul>
          </div>

          {/* Mexican Baker Note & Back to top */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-main)] mb-1">
                Idioma y Región
              </h4>
              <p className="text-xs text-[var(--text-muted)]">
                🇲🇽 Contenido en español nativo de México, adaptado a ingredientes locales.
              </p>
            </div>

            <button
              onClick={onGoToTop}
              className="self-start px-3.5 py-2 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-main)] border border-[var(--border-color)] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Volver arriba</span>
            </button>
          </div>
        </div>

        {/* Bottom credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} Panes Sin Culpa. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-1 text-[11px]">
            <span>Hecho con</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
            <span>para amantes del pan saludable</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
