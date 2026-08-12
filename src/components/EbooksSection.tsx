import React, { useState } from 'react';
import { Ebook } from '../types';
import { Download, FileText, Maximize2, X, ExternalLink, Sparkles } from 'lucide-react';

interface EbooksSectionProps {
  ebooks: Ebook[];
}

export const EbooksSection: React.FC<EbooksSectionProps> = ({ ebooks }) => {
  const [fullscreenEbook, setFullscreenEbook] = useState<Ebook | null>(null);

  return (
    <section id="ebooks-section" className="py-12 sm:py-16 bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-color)] pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-700 dark:text-orange-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Material Complementario en PDF</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-main)] tracking-tight">
              📚 Ebooks Disponibles
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 max-w-2xl">
              Visualiza tus recetarios y guías directamente desde el navegador o descárgalos en formato PDF para consultarlos sin conexión a internet.
            </p>
          </div>
          <div className="text-xs font-medium text-[var(--text-muted)] bg-[var(--bg-card)] px-3 py-2 rounded-xl border border-[var(--border-color)] self-start sm:self-auto">
            📄 3 Recetarios PDF con vista previa
          </div>
        </div>

        {/* Ebooks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {ebooks.map((ebook) => (
            <div
              key={ebook.id}
              className="flex flex-col bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              {/* Header Info */}
              <div className="p-5 pb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/20">
                    {ebook.badge}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] font-medium flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {ebook.pagesCount} págs.
                  </span>
                </div>
                <h3 className="font-extrabold text-lg text-[var(--text-main)] group-hover:text-[var(--accent-orange)] transition-colors leading-snug">
                  {ebook.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-1.5 line-clamp-2 leading-relaxed">
                  {ebook.subtitle}
                </p>
              </div>

              {/* Embedded PDF Preview (Google Drive iframe) */}
              <div className="relative w-full aspect-[4/3] bg-[var(--bg-primary)] border-y border-[var(--border-color)] overflow-hidden">
                <iframe
                  src={ebook.driveEmbedUrl}
                  title={`Vista previa de ${ebook.title}`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allow="autoplay"
                />
                
                {/* Fullscreen Overlay Button */}
                <button
                  onClick={() => setFullscreenEbook(ebook)}
                  className="absolute top-2 right-2 p-2 rounded-lg bg-[var(--bg-surface)]/90 text-[var(--text-main)] hover:bg-[var(--accent-orange)] hover:text-white transition-all shadow-md backdrop-blur-xs text-xs font-semibold flex items-center gap-1.5"
                  title="Ampliar vista previa"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Ampliar</span>
                </button>
              </div>

              {/* Action Buttons Below Preview */}
              <div className="p-4 mt-auto space-y-2 bg-[var(--bg-card)]">
                {/* Requested Download Button */}
                <a
                  href={ebook.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[var(--accent-orange)] hover:bg-orange-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>👉 📥 Descargar PDF</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <button
                  onClick={() => setFullscreenEbook(ebook)}
                  className="w-full py-2 px-3 rounded-xl bg-[var(--bg-primary)] hover:bg-[var(--bg-card-hover)] text-[var(--text-muted)] hover:text-[var(--text-main)] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-[var(--border-color)]"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Ver vista previa interactiva</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Ebook Modal */}
      {fullscreenEbook && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col p-2 sm:p-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-[var(--bg-surface)] px-4 py-3 rounded-t-2xl border-b border-[var(--border-color)]">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-600">
                {fullscreenEbook.badge}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[var(--text-main)] truncate max-w-xs sm:max-w-md">
                {fullscreenEbook.title}
              </h3>
            </div>
            
            <div className="flex items-center gap-2">
              <a
                href={fullscreenEbook.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[var(--accent-orange)] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-orange-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Descargar PDF</span>
              </a>
              <button
                onClick={() => setFullscreenEbook(null)}
                className="p-1.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-main)] hover:bg-[var(--bg-card-hover)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 bg-[var(--bg-primary)] rounded-b-2xl overflow-hidden relative">
            <iframe
              src={fullscreenEbook.driveEmbedUrl}
              title={fullscreenEbook.title}
              className="w-full h-full border-0"
              allow="autoplay"
            />
          </div>
        </div>
      )}
    </section>
  );
};
