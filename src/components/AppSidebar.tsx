import { NavLink } from '@/components/NavLink';
import { Home, Search, Library, ListMusic, Settings, Music2, Disc3, Users, Radio } from 'lucide-react';

const mainNav = [
  { title: 'Home', url: '/app', icon: Home },
  { title: 'Search', url: '/app/search', icon: Search },
  { title: 'Queue', url: '/app/queue', icon: ListMusic },
  { title: 'Now Playing', url: '/app/now-playing', icon: Radio },
];

const libraryNav = [
  { title: 'Tracks', url: '/app/library/tracks', icon: Music2 },
  { title: 'Albums', url: '/app/library/albums', icon: Disc3 },
  { title: 'Artists', url: '/app/library/artists', icon: Users },
  { title: 'Playlists', url: '/app/library/playlists', icon: Library },
];

export function AppSidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-[var(--player-height)] w-[var(--sidebar-width)] surface-1 border-r border-border z-40 flex flex-col">
      {/* Logo */}
      <div className="h-14 flex items-center px-5 gap-2.5 border-b border-border">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <Music2 className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-bold text-base tracking-tight text-foreground">Ampcast</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        <div className="space-y-1">
          {mainNav.map((item) => (
            <NavLink
              key={item.url}
              to={item.url}
              end={item.url === '/app'}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              activeClassName="!text-foreground !bg-secondary font-medium"
            >
              <item.icon className="w-4 h-4" />
              <span>{item.title}</span>
            </NavLink>
          ))}
        </div>

        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">Library</p>
          <div className="space-y-1">
            {libraryNav.map((item) => (
              <NavLink
                key={item.url}
                to={item.url}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                activeClassName="!text-foreground !bg-secondary font-medium"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.title}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60">Settings</p>
          <NavLink
            to="/app/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            activeClassName="!text-foreground !bg-secondary font-medium"
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </NavLink>
        </div>
      </nav>
    </aside>
  );
}
