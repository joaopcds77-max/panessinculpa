import React from 'react';
import { Wheat, BookOpen, Video, CheckCircle2, Moon, Sun, Search, StickyNote } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  completedCount: number;
  totalCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeTab: 'all' | 'ebooks' | 'videos' | 'notes';
  onTabChange: (tab: 'all' | 'ebooks' | 'videos' | 'notes') => void;
  notesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  completedCount,
  totalCount,
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  notesCount
}) => {
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg-primary)]/90 border-b border-[var(--border-color)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          {/* Logo & Course Brand */}
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer" onClick={() => onTabChange('all')}>
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-600 via-orange-600 to-amber-800 flex items-center justify-center text-white shadow-md shadow-orange-900/10">
              <Wheat className="w-6 h-6 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-[var(--text-main)] leading-none">
                  Panes Sin Culpa
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-orange-500/15 text-amber-700 dark:text-amber-400 border border-orange-500/20">
                  MX
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)] hidden sm:block">
                Sin Gluten • Sin Leche • Sin Azúcar
              </p>
            </div>
          </div>

          {/* Quick Navigation Tabs - Desktop */}
          <nav className="hidden md:flex items-center gap-1 bg-[var(--bg-card)] p-1 rounded-xl border border-[var(--border-color)]">
            <button
              onClick={() => onTabChange('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'all'
                  ? 'bg-[var(--accent-orange)] text-white shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-hover)]'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => onTabChange('ebooks')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'ebooks'
                  ? 'bg-[var(--accent-orange)] text-white shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-hover)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>📚 Ebooks</span>
            </button>
            <button
              onClick={() => onTabChange('videos')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'videos'
                  ? 'bg-[var(--accent-orange)] text-white shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-hover)]'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>🎥 Vídeos</span>
            </button>
          </nav>

          {/* Search Bar & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative hidden sm:block w-40 md:w-52">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Buscar recetas o lecciones..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-orange)] transition-all placeholder-[var(--text-muted)]"
              />
            </div>

            {/* Progress Badge */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[var(--accent-warm)] border border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>{completedCount}/{totalCount}</span>
              <span className="hidden xs:inline text-[10px] opacity-75">({percent}%)</span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleTheme}
              title={theme === 'light' ? 'Cambiar a Tema Oscuro' : 'Cambiar a Tema Claro'}
              className="p-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-main)] hover:bg-[var(--bg-card-hover)] transition-colors"
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-amber-900" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-[var(--border-color)]/60 gap-1 overflow-x-auto no-scrollbar">
          <button
            onClick={() => onTabChange('all')}
            className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${
              activeTab === 'all' ? 'bg-[var(--accent-orange)] text-white' : 'text-[var(--text-muted)]'
            }`}
          >
            Inicio
          </button>
          <button
            onClick={() => onTabChange('ebooks')}
            className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'ebooks' ? 'bg-[var(--accent-orange)] text-white' : 'text-[var(--text-muted)]'
            }`}
          >
            📚 Ebooks
          </button>
          <button
            onClick={() => onTabChange('videos')}
            className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'videos' ? 'bg-[var(--accent-orange)] text-white' : 'text-[var(--text-muted)]'
            }`}
          >
            🎥 Vídeos
          </button>
        </div>

        {/* Mobile Search Input */}
        <div className="pb-2.5 sm:hidden">
          <div className="relative w-full">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Buscar recetas o lecciones..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-orange)]"
            />
          </div>
        </div>

      </div>
    </header>
  );
};
