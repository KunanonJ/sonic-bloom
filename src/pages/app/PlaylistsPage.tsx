import { mockPlaylists } from '@/lib/mock-data';
import { PlaylistCard } from '@/components/PlaylistCard';
import { Library, Plus } from 'lucide-react';

export default function PlaylistsPage() {
  return (
    <div className="max-w-[1200px]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Library className="w-6 h-6 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Playlists</h1>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" />
          New Playlist
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {mockPlaylists.map((p, i) => <PlaylistCard key={p.id} playlist={p} index={i} />)}
      </div>
    </div>
  );
}
