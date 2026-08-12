import React, { useState, useEffect } from 'react';
import { VideoLesson } from '../types';
import { X, CheckCircle2, Circle, ChevronLeft, ChevronRight, Save, StickyNote, Clock, Tag } from 'lucide-react';

interface VideoModalProps {
  video: VideoLesson;
  allVideos: VideoLesson[];
  isCompleted: boolean;
  onToggleComplete: (videoId: string) => void;
  onClose: () => void;
  onSelectVideo: (video: VideoLesson) => void;
  savedNote: string;
  onSaveNote: (videoId: string, noteText: string) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  video,
  allVideos,
  isCompleted,
  onToggleComplete,
  onClose,
  onSelectVideo,
  savedNote,
  onSaveNote
}) => {
  const [noteText, setNoteText] = useState<string>(savedNote || '');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  useEffect(() => {
    setNoteText(savedNote || '');
    setIsSaved(false);
  }, [video, savedNote]);

  const currentIndex = allVideos.findIndex((v) => v.id === video.id);
  const prevVideo = currentIndex > 0 ? allVideos[currentIndex - 1] : null;
  const nextVideo = currentIndex < allVideos.length - 1 ? allVideos[currentIndex + 1] : null;

  const handleSave = () => {
    onSaveNote(video.id, noteText);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden shadow-2xl flex flex-col my-auto max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-card)]">
          <div className="flex items-center gap-2 truncate pr-2">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-700 dark:text-orange-400 border border-orange-500/20 shrink-0">
              {video.moduleTitle.split(':')[0]}
            </span>
            <h3 className="font-extrabold text-xs sm:text-sm md:text-base text-[var(--text-main)] truncate">
              {video.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onToggleComplete(video.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                isCompleted
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-[var(--bg-primary)] hover:bg-[var(--bg-card-hover)] text-[var(--text-muted)] border border-[var(--border-color)]'
              }`}
            >
              {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              <span className="hidden sm:inline">{isCompleted ? 'Completado' : 'Marcar visto'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-[var(--bg-primary)] text-[var(--text-main)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-color)]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player & Info Area */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6">
          
          {/* YouTube Embed Player */}
          <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg border border-[var(--border-color)]">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Lesson Details & Navigation */}
          <div className="flex flex-col md:flex-row justify-between gap-6 border-b border-[var(--border-color)] pb-6">
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="flex items-center gap-1 font-semibold text-[var(--text-main)]">
                  <Clock className="w-3.5 h-3.5 text-amber-600" /> {video.duration}
                </span>
                <span>•</span>
                <span>Lección {video.order} de {allVideos.length}</span>
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-main)]">
                {video.title}
              </h2>

              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {video.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {video.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2.5 py-0.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border-color)] font-medium flex items-center gap-1"
                  >
                    <Tag className="w-3 h-3 text-orange-500 opacity-80" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Prev / Next Lesson Navigation */}
            <div className="flex md:flex-col justify-between gap-3 shrink-0">
              <button
                disabled={!prevVideo}
                onClick={() => prevVideo && onSelectVideo(prevVideo)}
                className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border ${
                  prevVideo
                    ? 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-main)] border-[var(--border-color)] cursor-pointer'
                    : 'opacity-40 cursor-not-allowed border-[var(--border-color)] text-[var(--text-muted)]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior Lección</span>
              </button>

              <button
                disabled={!nextVideo}
                onClick={() => nextVideo && onSelectVideo(nextVideo)}
                className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border ${
                  nextVideo
                    ? 'bg-[var(--accent-orange)] hover:bg-orange-700 text-white border-transparent cursor-pointer shadow-xs'
                    : 'opacity-40 cursor-not-allowed border-[var(--border-color)] text-[var(--text-muted)]'
                }`}
              >
                <span>Siguiente Lección</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Personal Student Notes Area */}
          <div className="bg-[var(--bg-card)] p-4 sm:p-5 rounded-xl border border-[var(--border-color)] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)]">
                <StickyNote className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Mis Anotaciones de esta Lección</span>
              </div>
              {isSaved && (
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> ¡Anotación guardada!
                </span>
              )}
            </div>

            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Escribe tus trucos de temperatura, marcas de harinas o ajustes de recetas aquí..."
              className="w-full h-24 p-3 text-xs rounded-xl bg-[var(--bg-primary)] text-[var(--text-main)] border border-[var(--border-color)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-orange)] resize-none"
            />

            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-xl bg-[var(--accent-orange)] hover:bg-orange-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Guardar Nota</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
