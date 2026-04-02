import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Zap, Radio, Library, Layers, ArrowRight, Music2 } from 'lucide-react';

const features = [
  { icon: Layers, title: 'Multi-Source', desc: 'Connect Plex, Spotify, Apple Music, YouTube, and more in one player.' },
  { icon: Library, title: 'Unified Library', desc: 'Browse all your music from every source in a single, beautiful interface.' },
  { icon: Radio, title: 'Smart Queue', desc: 'Seamless queue management across all your connected sources.' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Built for speed with instant search, smooth transitions, and zero lag.' },
];

const sources = ['Plex', 'Spotify', 'Apple Music', 'YouTube', 'Jellyfin', 'Navidrome'];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Music2 className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">Ampcast</span>
          </div>
          <Link to="/app" className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity glow-sm">
            Launch App
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border surface-2 text-xs text-muted-foreground mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
              Your music, unified
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
              One player for
              <br />
              <span className="text-gradient">all your music</span>
            </h1>
            <p className="text-lg text-muted-foreground mt-6 max-w-xl mx-auto leading-relaxed">
              Connect every music source you love. Browse, search, and play from Plex, Spotify, Apple Music, and more — all in one premium desktop experience.
            </p>
            <div className="flex items-center justify-center gap-4 mt-10">
              <Link to="/app" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-green text-sm">
                <Play className="w-4 h-4" />
                Open Ampcast
              </Link>
              <a href="#features" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border text-foreground hover:bg-secondary transition-colors text-sm">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* App preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 relative"
          >
            <div className="surface-2 border border-border rounded-2xl p-1 shadow-2xl">
              <div className="rounded-xl overflow-hidden surface-1 aspect-[16/9] flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-neon-violet/5" />
                <div className="text-center z-10">
                  <Music2 className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                  <p className="text-muted-foreground text-sm">App Preview</p>
                </div>
              </div>
            </div>
            <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Built for music lovers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="surface-2 border border-border rounded-xl p-6 hover:border-primary/20 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-20 px-6 surface-1">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Connect your sources</h2>
          <p className="text-muted-foreground mb-12">All your music libraries, one unified experience.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {sources.map((s) => (
              <div key={s} className="px-6 py-3 rounded-xl surface-2 border border-border text-sm text-foreground font-medium">
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">Ready to play?</h2>
          <p className="text-muted-foreground mb-8">Start listening across all your sources in seconds.</p>
          <Link to="/app" className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-green">
            <Play className="w-5 h-5" />
            Launch Ampcast
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <Music2 className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">Ampcast</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 Ampcast. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
