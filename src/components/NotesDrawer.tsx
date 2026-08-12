import React from 'react';
import { VideoLesson } from '../types';
import { StickyNote, Play, Trash2, X, FileText } from 'lucide-react';

interface NotesDrawerProps {
  videos: VideoLesson[];
  notesMap: Record<string, string>;
  onSelectVideo: (video: VideoLesson) => void;
  onDeleteNote: (videoId: string) => void;
  onClose: () => void;
}

export const NotesDrawer: React.FC<NotesDrawerProps> = ({
  videos,
  notesMap,
  onSelectVideo,
  onDeleteNote,
  onClose
}) => {
  const videoNotesList = videos
    .filter((vid) => Boolean(notesMap[vid.id] && notesMap[vid.id].trim() !== ''))
    .map((vid) => ({
      video: vid,
      noteText: notesMap[vid.id]
    }));

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div className="w-full max-w-md bg-[var(--bg-surface)] h-full shadow-2xl border-l border-[var(--border-color)] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-700 dark:text-amber-400">
              <StickyNote className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-[var(--text-main)]">
                Mis Anotaciones de Panadería
              </h3>
              <p className="text-[11px] text-[var(--text-muted)]">
                {videoNotesList.length} lecciones con notas guardadas
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[var(--bg-primary)] text-[var(--text-main)] hover:bg-[var(--bg-card-hover)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {videoNotesList.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[var(--bg-card)] mx-auto flex items-center justify-center text-[var(--text-muted)]">
                <FileText className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                Aún no has guardado notas personales.
              </p>
              <p className="text-[11px] text-[var(--text-muted)] max-w-xs mx-auto">
                Abre cualquier lección en video para anotar tus temperaturas de horno, equivalencias o comentarios personales.
              </p>
            </div>
          ) : (
            videoNotesList.map(({ video, noteText }) => (
              <div
                key={video.id}
                className="bg-[var(--bg-card)] p-4 rounded-xl border border-[var(--border-color)] space-y-2.5 hover:border-[var(--accent-orange)] transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-500/15 text-orange-700 dark:text-orange-400">
                    {video.moduleTitle.split(':')[0]}
                  </span>

                  <button
                    onClick={() => onDeleteNote(video.id)}
                    className="text-[var(--text-muted)] hover:text-red-500 p-1 rounded-md hover:bg-red-500/10 transition-colors"
                    title="Eliminar nota"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h4 className="text-xs font-bold text-[var(--text-main)] line-clamp-1">
                  {video.title}
                </h4>

                <p className="text-xs text-[var(--text-muted)] bg-[var(--bg-primary)] p-2.5 rounded-lg border border-[var(--border-color)] font-mono leading-relaxed whitespace-pre-wrap">
                  {noteText}
                </p>

                <button
                  onClick={() => {
                    onClose();
                    onSelectVideo(video);
                  }}
                  className="w-full py-1.5 rounded-lg bg-[var(--accent-orange)] hover:bg-orange-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Ver Lección</span>
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
