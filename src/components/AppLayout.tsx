import { Outlet } from 'react-router-dom';
import { AppSidebar } from '@/components/AppSidebar';
import { PlayerBar } from '@/components/PlayerBar';
import { GlobalSearch } from '@/components/GlobalSearch';
import { Search } from 'lucide-react';
import { usePlayerStore } from '@/lib/store';
import { NowPlayingFullscreen } from '@/components/NowPlayingFullscreen';

export function AppLayout() {
  const { setSearchOpen, isFullscreenPlayer } = usePlayerStore();

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <GlobalSearch />
      {isFullscreenPlayer && <NowPlayingFullscreen />}

      <div className="ml-[var(--sidebar-width)] pb-[var(--player-height)]">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-14 glass border-b border-border flex items-center px-6 gap-4">
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg surface-3 border border-border text-sm text-muted-foreground hover:text-foreground transition-colors flex-1 max-w-md"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search...</span>
            <kbd className="ml-auto text-[10px] px-1.5 py-0.5 rounded border border-border bg-muted">⌘K</kbd>
          </button>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>

      <PlayerBar />
    </div>
  );
}
