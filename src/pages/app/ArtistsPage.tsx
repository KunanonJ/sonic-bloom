import { mockArtists } from '@/lib/mock-data';
import { ArtistCard } from '@/components/ArtistCard';
import { Users } from 'lucide-react';

export default function ArtistsPage() {
  return (
    <div className="max-w-[1200px]">
      <div className="flex items-center gap-3 mb-6">
        <Users className="w-6 h-6 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Artists</h1>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {mockArtists.map((a, i) => <ArtistCard key={a.id} artist={a} index={i} />)}
      </div>
    </div>
  );
}
