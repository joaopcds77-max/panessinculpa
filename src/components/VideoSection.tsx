import React, { useState } from 'react';
import { VideoLesson, VideoModule } from '../types';
import { Play, CheckCircle2, Circle, AlertTriangle, Sparkles, Clock, Search, Tag, Filter } from 'lucide-react';

interface VideoSectionProps {
  videos: VideoLesson[];
  modules: VideoModule[];
  completedVideoIds: Set<string>;
  onToggleComplete: (videoId: string) => void;
  onSelectVideo: (video: VideoLesson) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  notesMap: Record<string, string>;
}

export const VideoSection: React.FC<VideoSectionProps> = ({
  videos,
  modules,
  completedVideoIds,
  onToggleComplete,
  onSelectVideo,
  searchQuery,
  onSearchChange,
  notesMap
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Filter videos by module, search query, and status
  const filteredVideos = videos.filter((vid) => {
    const matchesModule = selectedModuleId === 'all' || vid.moduleCategoryId === selectedModuleId;
    const matchesSearch =
      searchQuery.trim() === '' ||
      vid.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vid.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vid.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const isCompleted = completedVideoIds.has(vid.id);
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'completed' && isCompleted) ||
      (statusFilter === 'pending' && !isCompleted);

    return matchesModule && matchesSearch && matchesStatus;
  });

  return (
    <section id="videos-section" className="py-12 sm:py-16 bg-[var(--bg-card)]/50 border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Aulas y Demostraciones en Video</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-main)] tracking-tight">
              🎥 Vídeos Complementarios
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 max-w-2xl">
              Explora las 23 video lecciones organizadas por módulos temáticos para dominar las técnicas de amasado, fermentación y horneado sin gluten.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
            <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
              {completedVideoIds.size} de {videos.length} completados
            </span>
          </div>
        </div>

        {/* Low Opacity Disclaimer Box (Prompt Requirement) */}
        <div className="opacity-70 hover:opacity-100 transition-opacity duration-300 bg-amber-500/10 dark:bg-amber-950/40 border border-amber-500/20 p-3.5 rounded-2xl mb-8 flex items-start gap-3 text-amber-900 dark:text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed font-medium">
            ⚠️ Estos vídeos son indicaciones para complementar tu conocimiento práctico. No forman parte de la producción original, pero han sido seleccionados para ayudarte a evolucionar más rápido.
          </p>
        </div>

        {/* Category & Module Navigation Filter */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 no-scrollbar">
            <div className="flex items-center gap-1.5 min-w-max">
              <button
                onClick={() => setSelectedModuleId('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedModuleId === 'all'
                    ? 'bg-[var(--accent-orange)] text-white shadow-sm'
                    : 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-muted)] border border-[var(--border-color)]'
                }`}
              >
                Todos ({videos.length})
              </button>

              {modules.map((mod) => (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    selectedModuleId === mod.id
                      ? 'bg-[var(--accent-orange)] text-white shadow-sm'
                      : 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-muted)] border border-[var(--border-color)]'
                  }`}
                >
                  {mod.title.split(':')[0]} ({mod.videoCount})
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Controls: Search & Status Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[var(--bg-card)] p-3 rounded-2xl border border-[var(--border-color)]">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Filtrar por nombre o ingrediente..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-[var(--bg-primary)] text-[var(--text-main)] border border-[var(--border-color)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-orange)]"
              />
            </div>

            {/* Status Filter Pills */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
              <Filter className="w-3.5 h-3.5 text-[var(--text-muted)] hidden sm:block" />
              <span className="text-[11px] text-[var(--text-muted)] font-medium hidden sm:block">Estado:</span>
              
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                  statusFilter === 'all'
                    ? 'bg-[var(--accent-warm)] text-amber-900 dark:text-amber-200 font-bold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setStatusFilter('pending')}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                  statusFilter === 'pending'
                    ? 'bg-[var(--accent-warm)] text-amber-900 dark:text-amber-200 font-bold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                Pendientes
              </button>
              <button
                onClick={() => setStatusFilter('completed')}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                  statusFilter === 'completed'
                    ? 'bg-[var(--accent-warm)] text-amber-900 dark:text-amber-200 font-bold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                Completadas
              </button>
            </div>
          </div>
        </div>

        {/* Video Cards Grid */}
        {filteredVideos.length === 0 ? (
          <div className="text-center py-16 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6">
            <p className="text-sm font-semibold text-[var(--text-muted)]">
              No se encontraron vídeo lecciones con los filtros seleccionados.
            </p>
            <button
              onClick={() => {
                setSelectedModuleId('all');
                onSearchChange('');
                setStatusFilter('all');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[var(--accent-orange)] text-white text-xs font-bold"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => {
              const isCompleted = completedVideoIds.has(video.id);
              const hasNote = Boolean(notesMap[video.id]);
              const thumbnailUrl = `https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`;

              return (
                <div
                  key={video.id}
                  className={`flex flex-col bg-[var(--bg-primary)] rounded-2xl border transition-all duration-300 overflow-hidden group hover:shadow-md ${
                    isCompleted
                      ? 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/10'
                      : 'border-[var(--border-color)]'
                  }`}
                >
                  {/* Thumbnail Container */}
                  <div
                    className="relative aspect-video w-full bg-black/80 overflow-hidden cursor-pointer"
                    onClick={() => onSelectVideo(video)}
                  >
                    <img
                      src={thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                      loading="lazy"
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Play button overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[var(--accent-orange)] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/80 text-white text-[10px] font-bold flex items-center gap-1 backdrop-blur-xs">
                      <Clock className="w-3 h-3" />
                      {video.duration}
                    </div>

                    {/* Completion Status Overlay Badge */}
                    {isCompleted && (
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold flex items-center gap-1 shadow-xs">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Completado</span>
                      </div>
                    )}
                  </div>

                  {/* Content Info */}
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                        {video.moduleTitle.split(':')[0]}
                      </span>
                      {hasNote && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300">
                          📝 Con nota
                        </span>
                      )}
                    </div>

                    <h3
                      onClick={() => onSelectVideo(video)}
                      className="font-bold text-sm text-[var(--text-main)] group-hover:text-[var(--accent-orange)] transition-colors line-clamp-2 leading-snug cursor-pointer mb-2"
                    >
                      {video.title}
                    </h3>

                    <p className="text-xs text-[var(--text-muted)] line-clamp-2 mb-4 leading-relaxed flex-1">
                      {video.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {video.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border-color)] font-medium flex items-center gap-0.5"
                        >
                          <Tag className="w-2.5 h-2.5 opacity-60" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 border-t border-[var(--border-color)]/60 flex items-center justify-between gap-2">
                      <button
                        onClick={() => onToggleComplete(video.id)}
                        className={`flex items-center gap-1.5 text-xs font-semibold py-1 px-2.5 rounded-lg transition-colors cursor-pointer ${
                          isCompleted
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]'
                        }`}
                        title={isCompleted ? 'Marcar como no visto' : 'Marcar como visto'}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                        <span>{isCompleted ? 'Visto' : 'Marcar listo'}</span>
                      </button>

                      <button
                        onClick={() => onSelectVideo(video)}
                        className="py-1.5 px-3 rounded-xl bg-[var(--accent-orange)] hover:bg-orange-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>Ver Lección</span>
                        <Play className="w-3 h-3 fill-current" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
