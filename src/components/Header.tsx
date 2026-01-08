import { Music, Headphones } from 'lucide-react';

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full" />
              <div className="relative bg-primary/20 p-2 rounded-xl border border-primary/50">
                <Music className="h-6 w-6 text-primary" />
              </div>
            </div>
            <span className="text-xl font-bold text-gradient">SoundGrab</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Trending
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Genres
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Playlists
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Free Downloads</span>
          </div>
        </nav>
      </div>
    </header>
  );
};
