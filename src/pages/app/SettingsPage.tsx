import { mockIntegrations } from '@/lib/mock-data';
import { Settings, Palette, Plug, Volume2, Eye } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const settingsNav = [
  { label: 'Integrations', path: '/app/settings/integrations', icon: Plug },
  { label: 'Appearance', path: '/app/settings/appearance', icon: Palette },
];

export default function SettingsPage() {
  const location = useLocation();
  const isRoot = location.pathname === '/app/settings';

  return (
    <div className="max-w-[900px]">
      <div className="flex items-center gap-3 mb-8">
        <Settings className="w-6 h-6 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
      </div>

      <div className="flex gap-6">
        <nav className="w-48 flex-shrink-0 space-y-1">
          {settingsNav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                location.pathname === item.path ? 'bg-secondary text-foreground font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1">
          {isRoot ? <SettingsIntegrations /> : <Outlet />}
        </div>
      </div>
    </div>
  );
}

export function SettingsIntegrations() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground mb-4">Music Sources</h2>
      {mockIntegrations.map((source) => (
        <div key={source.id} className="surface-2 border border-border rounded-xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg surface-3 flex items-center justify-center text-xl">
              {source.icon}
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground">{source.name}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {source.status === 'connected' && `${source.trackCount?.toLocaleString()} tracks · Synced ${source.lastSync}`}
                {source.status === 'not-connected' && 'Not connected'}
                {source.status === 'expired' && 'Session expired — reconnect required'}
                {source.status === 'syncing' && `Syncing... ${source.trackCount?.toLocaleString()} tracks`}
                {source.status === 'error' && 'Connection error'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${
              source.status === 'connected' ? 'bg-primary' :
              source.status === 'syncing' ? 'bg-neon-amber animate-pulse' :
              source.status === 'expired' ? 'bg-neon-amber' :
              source.status === 'error' ? 'bg-destructive' :
              'bg-muted-foreground/30'
            }`} />
            <button className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              source.status === 'connected' ? 'surface-3 text-muted-foreground hover:text-foreground' :
              source.status === 'not-connected' ? 'bg-primary text-primary-foreground hover:opacity-90' :
              'border border-border text-foreground hover:bg-secondary'
            }`}>
              {source.status === 'connected' ? 'Manage' :
               source.status === 'not-connected' ? 'Connect' :
               source.status === 'expired' ? 'Reconnect' :
               source.status === 'syncing' ? 'Cancel' : 'Retry'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SettingsAppearance() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Appearance</h2>
      <div className="surface-2 border border-border rounded-xl p-5">
        <h3 className="text-sm font-medium text-foreground mb-3">Theme</h3>
        <div className="flex gap-3">
          {['Dark', 'Midnight', 'OLED'].map((theme) => (
            <button key={theme} className={`px-4 py-2 rounded-lg text-sm transition-colors ${theme === 'Dark' ? 'bg-primary text-primary-foreground' : 'surface-3 text-muted-foreground hover:text-foreground'}`}>
              {theme}
            </button>
          ))}
        </div>
      </div>
      <div className="surface-2 border border-border rounded-xl p-5">
        <h3 className="text-sm font-medium text-foreground mb-3">Accent Color</h3>
        <div className="flex gap-3">
          {[
            { name: 'Green', color: 'bg-neon-green' },
            { name: 'Cyan', color: 'bg-neon-cyan' },
            { name: 'Violet', color: 'bg-neon-violet' },
            { name: 'Amber', color: 'bg-neon-amber' },
          ].map((c) => (
            <button key={c.name} className={`w-8 h-8 rounded-full ${c.color} ${c.name === 'Green' ? 'ring-2 ring-offset-2 ring-offset-background ring-primary' : ''}`} title={c.name} />
          ))}
        </div>
      </div>
    </div>
  );
}
