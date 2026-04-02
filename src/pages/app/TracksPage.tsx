import { mockTracks } from '@/lib/mock-data';
import { TrackRow } from '@/components/TrackRow';
import { Music2 } from 'lucide-react';

export default function TracksPage() {
  return (
    <div className="max-w-[1200px]">
      <div className="flex items-center gap-3 mb-6">
        <Music2 className="w-6 h-6 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Tracks</h1>
        <span className="text-sm text-muted-foreground ml-2">{mockTracks.length} tracks</span>
      </div>
      <div className="surface-2 border border-border rounded-xl overflow-hidden">
        {mockTracks.map((t, i) => <TrackRow key={t.id} track={t} index={i} />)}
      </div>
    </div>
  );
}
