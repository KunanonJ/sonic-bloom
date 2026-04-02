import { usePlayerStore } from '@/lib/store';
import { TrackRow } from '@/components/TrackRow';
import { ListMusic, Trash2 } from 'lucide-react';

export default function QueuePage() {
  const { queue, queueIndex, currentTrack, removeFromQueue } = usePlayerStore();

  return (
    <div className="max-w-[1200px]">
      <div className="flex items-center gap-3 mb-6">
        <ListMusic className="w-6 h-6 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Queue</h1>
        <span className="text-sm text-muted-foreground ml-2">{queue.length} tracks</span>
      </div>

      {currentTrack && (
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Now Playing</p>
          <div className="surface-2 border border-primary/20 rounded-xl overflow-hidden">
            <TrackRow track={currentTrack} index={0} />
          </div>
        </div>
      )}

      <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Up Next</p>
      {queue.length > queueIndex + 1 ? (
        <div className="surface-2 border border-border rounded-xl overflow-hidden">
          {queue.slice(queueIndex + 1).map((t, i) => (
            <TrackRow key={`${t.id}-${i}`} track={t} index={i} />
          ))}
        </div>
      ) : (
        <div className="surface-2 border border-border rounded-xl p-12 text-center">
          <ListMusic className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">Queue is empty. Add some tracks!</p>
        </div>
      )}
    </div>
  );
}
