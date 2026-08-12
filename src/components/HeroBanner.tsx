import React from 'react';
import { BookOpen, Video, ShieldCheck, Sparkles, Award } from 'lucide-react';

interface HeroBannerProps {
  onGoToEbooks: () => void;
  onGoToVideos: () => void;
  totalVideos: number;
  totalEbooks: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onGoToEbooks,
  onGoToVideos,
  totalVideos,
  totalEbooks
}) => {
  return (
    <section className="relative overflow-hidden py-10 sm:py-14 bg-gradient-to-b from-[var(--bg-card)] to-[var(--bg-primary)] border-b border-[var(--border-color)]">
      {/* Decorative Warm Shapes */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-16 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs font-semibold mb-5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Curso Online 100% Saludable & Práctico</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--text-main)] tracking-tight leading-tight mb-4">
            Panes Sin Culpa <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 via-orange-600 to-amber-900 dark:from-amber-400 dark:via-orange-400 dark:to-amber-200">
              (Sin Gluten, Sin Leche y Sin Azúcar)
            </span>
          </h1>

          {/* Description headline requested */}
          <p className="text-base sm:text-lg text-[var(--text-muted)] font-medium mb-6 leading-relaxed max-w-2xl mx-auto">
            Aprende panadería sin gluten, sin azúcar y sin leche. Descubre el placer de preparar migas esponjosas, bolillos tradicionales y conchas mexicanas saludables con técnicas fáciles y explicadas paso a paso.
          </p>

          {/* Diet Highlights Badges */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-8 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 border border-amber-300/40">
              🌾 100% Sin Gluten
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-100 dark:bg-orange-950/80 text-orange-900 dark:text-orange-200 border border-orange-300/40">
              🥛 Sin Lácteos Ni Caseína
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-100 dark:bg-amber-950/80 text-yellow-900 dark:text-yellow-200 border border-yellow-300/40">
              🍯 Sin Azúcar Refinada
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 border border-amber-300/40">
              🇲🇽 Recetas de Panadería Mexicana
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={onGoToVideos}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[var(--accent-orange)] hover:bg-orange-700 text-white font-bold text-sm shadow-md shadow-orange-900/15 flex items-center justify-center gap-2 transition-all cursor-pointer transform hover:-translate-y-0.5"
            >
              <Video className="w-4 h-4" />
              <span>Ver Vídeos del Curso ({totalVideos})</span>
            </button>
            <button
              onClick={onGoToEbooks}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-main)] border border-[var(--border-color)] font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              <span>Descargar Ebooks PDF ({totalEbooks})</span>
            </button>
          </div>

          {/* Features Bar */}
          <div className="mt-10 pt-8 border-t border-[var(--border-color)]/70 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[var(--text-main)]">Medidas en Gramos</h4>
                <p className="text-[11px] text-[var(--text-muted)]">Fórmulas exactas garantizadas</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[var(--text-main)]">Material en PDF</h4>
                <p className="text-[11px] text-[var(--text-muted)]">Descarga directa en tu dispositivo</p>
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[var(--text-main)]">Paso a Paso Fácil</h4>
                <p className="text-[11px] text-[var(--text-muted)]">Diseñado para celular y tablet</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
