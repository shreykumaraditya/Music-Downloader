import { useState } from 'react';
import { Download, Play, Pause, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  cover: string;
}

interface SongCardProps {
  song: Song;
}

export const SongCard = ({ song }: SongCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'complete'>('idle');

  const handleDownload = async () => {
    setDownloadState('downloading');
    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 2000));
    setDownloadState('complete');
    setTimeout(() => setDownloadState('idle'), 3000);
  };

  return (
    <div className="group relative gradient-card rounded-2xl p-4 border border-border/50 hover:border-primary/50 transition-all duration-500 hover:scale-[1.02] hover:glow-primary">
      {/* Cover Art */}
      <div className="relative aspect-square rounded-xl overflow-hidden mb-4">
        <img
          src={song.cover}
          alt={song.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button
            variant="glass"
            size="icon"
            className="h-14 w-14 rounded-full"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? (
              <Pause className="h-6 w-6 text-primary" />
            ) : (
              <Play className="h-6 w-6 text-primary ml-1" />
            )}
          </Button>
        </div>
      </div>

      {/* Song Info */}
      <div className="space-y-1 mb-4">
        <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
          {song.title}
        </h3>
        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{song.album}</span>
          <span>{song.duration}</span>
        </div>
      </div>

      {/* Download Button */}
      <Button
        variant="download"
        className="w-full"
        onClick={handleDownload}
        disabled={downloadState === 'downloading'}
      >
        {downloadState === 'idle' && (
          <>
            <Download className="h-4 w-4" />
            Download
          </>
        )}
        {downloadState === 'downloading' && (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Downloading...
          </>
        )}
        {downloadState === 'complete' && (
          <>
            <CheckCircle className="h-4 w-4" />
            Downloaded!
          </>
        )}
      </Button>
    </div>
  );
};
