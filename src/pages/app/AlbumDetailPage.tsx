import { useParams } from 'react-router-dom';
import { mockAlbums, mockTracks, mockArtists } from '@/lib/mock-data';
import { TrackRow } from '@/components/TrackRow';
import { AlbumCard } from '@/components/AlbumCard';
import { usePlayerStore } from '@/lib/store';
import { Play, Shuffle } from 'lucide-react';

export default function AlbumDetailPage() {
  const { id } = useParams();
  const album = mockAlbums.find(a => a.id === id) || mockAlbums[0];
  const albumTracks = mockTracks.filter(t => t.albumId === album.id);
  const displayTracks = albumTracks.length > 0 ? albumTracks : mockTracks.slice(0, 8);
  const { setQueue } = usePlayerStore();
  const relatedAlbums = mockAlbums.filter(a => a.id !== album.id).slice(0, 4);

  return (
    <div className="max-w-[1200px]">
      <div className="flex gap-8 mb-8">
        <img src={album.artwork} alt="" className="w-56 h-56 rounded-xl object-cover shadow-2xl" />
        <div className="flex flex-col justify-end">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Album</p>
          <h1 className="text-4xl font-bold text-foreground">{album.title}</h1>
          <p className="text-muted-foreground mt-2">{album.artist} · {album.year} · {album.genre}</p>
          <div className="flex items-center gap-3 mt-6">
            <button onClick={() => setQueue(displayTracks)} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity glow-sm">
              <Play className="w-4 h-4" /> Play
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-border text-foreground text-sm hover:bg-secondary transition-colors">
              <Shuffle className="w-4 h-4" /> Shuffle
            </button>
          </div>
        </div>
      </div>

      <div className="surface-2 border border-border rounded-xl overflow-hidden mb-10">
        {displayTracks.map((t, i) => <TrackRow key={t.id} track={t} index={i} showAlbum={false} />)}
      </div>

      <h2 className="text-lg font-semibold text-foreground mb-4">More by {album.artist}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {relatedAlbums.map((a, i) => <AlbumCard key={a.id} album={a} index={i} />)}
      </div>
    </div>
  );
}
