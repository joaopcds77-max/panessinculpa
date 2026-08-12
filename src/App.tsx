import React, { useState, useEffect } from 'react';
import { EBOOKS_DATA, MODULES_DATA, VIDEOS_DATA } from './data/courseData';
import { ThemeMode, VideoLesson } from './types';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { EbooksSection } from './components/EbooksSection';
import { VideoSection } from './components/VideoSection';
import { VideoModal } from './components/VideoModal';
import { NotesDrawer } from './components/NotesDrawer';
import { Footer } from './components/Footer';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('panes_theme');
    return (saved as ThemeMode) || 'light';
  });

  // Completed videos tracking in localStorage
  const [completedVideoIds, setCompletedVideoIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('panes_completed_vids');
      if (saved) {
        return new Set(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
    return new Set<string>();
  });

  // Personal notes tracking in localStorage
  const [notesMap, setNotesMap] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('panes_notes_map');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return {};
  });

  // UI state
  const [activeVideo, setActiveVideo] = useState<VideoLesson | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'all' | 'ebooks' | 'videos' | 'notes'>('all');
  const [isNotesOpen, setIsNotesOpen] = useState<boolean>(false);

  // Apply theme class to <html> element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('panes_theme', theme);
  }, [theme]);

  // Persist completed videos
  useEffect(() => {
    localStorage.setItem('panes_completed_vids', JSON.stringify(Array.from(completedVideoIds)));
  }, [completedVideoIds]);

  // Persist notes
  useEffect(() => {
    localStorage.setItem('panes_notes_map', JSON.stringify(notesMap));
  }, [notesMap]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleToggleComplete = (videoId: string) => {
    setCompletedVideoIds((prev) => {
      const next = new Set(prev);
      if (next.has(videoId)) {
        next.delete(videoId);
      } else {
        next.add(videoId);
      }
      return next;
    });
  };

  const handleSaveNote = (videoId: string, noteText: string) => {
    setNotesMap((prev) => ({
      ...prev,
      [videoId]: noteText
    }));
  };

  const handleDeleteNote = (videoId: string) => {
    setNotesMap((prev) => {
      const copy = { ...prev };
      delete copy[videoId];
      return copy;
    });
  };

  const handleTabChange = (tab: 'all' | 'ebooks' | 'videos' | 'notes') => {
    setActiveTab(tab);
    if (tab === 'notes') {
      setIsNotesOpen(true);
      return;
    }

    if (tab === 'ebooks') {
      const el = document.getElementById('ebooks-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'videos') {
      const el = document.getElementById('videos-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const notesCount = Object.values(notesMap).filter((txt) => txt && txt.trim() !== '').length;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors duration-200">
      
      {/* Navbar Header */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        completedCount={completedVideoIds.size}
        totalCount={VIDEOS_DATA.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        notesCount={notesCount}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Welcome Banner */}
        {(activeTab === 'all' || activeTab === 'videos') && (
          <HeroBanner
            onGoToEbooks={() => handleTabChange('ebooks')}
            onGoToVideos={() => handleTabChange('videos')}
            totalVideos={VIDEOS_DATA.length}
            totalEbooks={EBOOKS_DATA.length}
          />
        )}

        {/* Ebooks Section */}
        {(activeTab === 'all' || activeTab === 'ebooks') && (
          <EbooksSection ebooks={EBOOKS_DATA} />
        )}

        {/* Video Lessons Section */}
        {(activeTab === 'all' || activeTab === 'videos') && (
          <VideoSection
            videos={VIDEOS_DATA}
            modules={MODULES_DATA}
            completedVideoIds={completedVideoIds}
            onToggleComplete={handleToggleComplete}
            onSelectVideo={setActiveVideo}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            notesMap={notesMap}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onGoToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

      {/* Interactive Video Player Modal */}
      {activeVideo && (
        <VideoModal
          video={activeVideo}
          allVideos={VIDEOS_DATA}
          isCompleted={completedVideoIds.has(activeVideo.id)}
          onToggleComplete={handleToggleComplete}
          onClose={() => setActiveVideo(null)}
          onSelectVideo={setActiveVideo}
          savedNote={notesMap[activeVideo.id] || ''}
          onSaveNote={handleSaveNote}
        />
      )}

      {/* Personal Notes Drawer */}
      {isNotesOpen && (
        <NotesDrawer
          videos={VIDEOS_DATA}
          notesMap={notesMap}
          onSelectVideo={(video) => {
            setIsNotesOpen(false);
            setActiveVideo(video);
          }}
          onDeleteNote={handleDeleteNote}
          onClose={() => setIsNotesOpen(false)}
        />
      )}

    </div>
  );
}
