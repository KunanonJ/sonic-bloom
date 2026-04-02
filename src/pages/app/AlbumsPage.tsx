import { mockAlbums } from '@/lib/mock-data';
import { AlbumCard } from '@/components/AlbumCard';
import { Disc3 } from 'lucide-react';

export default function AlbumsPage() {
  return (
    <div className="max-w-[1200px]">
      <div className="flex items-center gap-3 mb-6">
        <Disc3 className="w-6 h-6 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Albums</h1>
        <span className="text-sm text-muted-foreground ml-2">{mockAlbums.length} albums</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {mockAlbums.map((a, i) => <AlbumCard key={a.id} album={a} index={i} />)}
      </div>
    </div>
  );
}
