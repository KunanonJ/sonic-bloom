import { mockTracks, mockAlbums, mockArtists, mockPlaylists, mockStats, mockListeningHistory } from '@/lib/mock-data';
import { AlbumCard } from '@/components/AlbumCard';
import { ArtistCard } from '@/components/ArtistCard';
import { PlaylistCard } from '@/components/PlaylistCard';
import { TrackRow } from '@/components/TrackRow';
import { usePlayerStore } from '@/lib/store';
import { Play, TrendingUp, Clock, Disc3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

export default function HomePage() {
  const { setQueue } = usePlayerStore();

  return (
    <div className="space-y-10 max-w-[1200px]">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Good evening</h1>
        <p className="text-muted-foreground mt-1">Pick up where you left off</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {mockStats.map((stat) => (
          <div key={stat.label} className="surface-2 border border-border rounded-xl p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {stat.value.toLocaleString()}
              {stat.unit && <span className="text-sm text-muted-foreground ml-1">{stat.unit}</span>}
            </p>
            {stat.change && (
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-primary" />
                <span className="text-xs text-primary">+{stat.change}%</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Listening Activity */}
      <div className="surface-2 border border-border rounded-xl p-6">
        <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          Listening Activity
        </h2>
        <div className="h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockListeningHistory}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(0 0% 55%)', fontSize: 11 }} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: 'hsl(0 0% 10%)', border: '1px solid hsl(0 0% 14%)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: 'hsl(0 0% 70%)' }}
              />
              <Bar dataKey="hours" fill="hsl(142 72% 50%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Resume */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Play className="w-4 h-4 text-primary" />
          Recently Played
        </h2>
        <div className="surface-2 border border-border rounded-xl overflow-hidden">
          {mockTracks.slice(0, 6).map((t, i) => (
            <TrackRow key={t.id} track={t} index={i} />
          ))}
        </div>
      </div>

      {/* Playlists */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Your Playlists</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {mockPlaylists.slice(0, 5).map((p, i) => (
            <PlaylistCard key={p.id} playlist={p} index={i} />
          ))}
        </div>
      </div>

      {/* Albums */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Disc3 className="w-4 h-4 text-primary" />
          Favorite Albums
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {mockAlbums.slice(0, 5).map((a, i) => (
            <AlbumCard key={a.id} album={a} index={i} />
          ))}
        </div>
      </div>

      {/* Artists */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Top Artists</h2>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {mockArtists.map((a, i) => (
            <ArtistCard key={a.id} artist={a} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
