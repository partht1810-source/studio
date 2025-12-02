"use client";

import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  Mic2,
  ListMusic,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useState, useEffect } from "react";
import { songs } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export function Player() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [progress, setProgress] = useState(30);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
            if (prev >= 99) {
                // Move to next song
                const currentIndex = songs.findIndex(s => s.id === currentSong.id);
                const nextIndex = (currentIndex + 1) % songs.length;
                setCurrentSong(songs[nextIndex]);
                return 0;
            }
            return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);


  const albumArt = placeholderImages.find(p => p.id === currentSong.albumArt);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
    setProgress(0);
  }

  const handlePrev = () => {
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    setCurrentSong(songs[prevIndex]);
    setProgress(0);
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-28 border-t bg-background/80 backdrop-blur-md">
      <div className="container mx-auto h-full flex items-center justify-between px-4">
        <div className="flex items-center gap-4 w-1/4">
          <Image
            src={albumArt?.imageUrl ?? `https://picsum.photos/seed/${currentSong.id}/64/64`}
            alt={currentSong.album}
            width={64}
            height={64}
            className="rounded-md"
            data-ai-hint={albumArt?.imageHint}
          />
          <div>
            <h3 className="font-semibold text-sm truncate">{currentSong.title}</h3>
            <p className="text-xs text-muted-foreground truncate">{currentSong.artist}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 flex-grow max-w-lg">
          <div className="flex items-center gap-4">
            <Shuffle className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer" />
            <SkipBack onClick={handlePrev} className="w-6 h-6 hover:text-primary cursor-pointer" fill="currentColor" />
            <button
              onClick={handlePlayPause}
              className="bg-primary rounded-full p-3 text-primary-foreground hover:scale-105 transition-transform"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-6 h-6" fill="currentColor" /> : <Play className="w-6 h-6" fill="currentColor" />}
            </button>
            <SkipForward onClick={handleNext} className="w-6 h-6 hover:text-primary cursor-pointer" fill="currentColor" />
            <Repeat className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer" />
          </div>
          <div className="flex items-center gap-2 w-full">
             <span className="text-xs text-muted-foreground">1:12</span>
             <Slider defaultValue={[progress]} max={100} step={1} className="w-full" onValueChange={(value) => setProgress(value[0])} />
             <span className="text-xs text-muted-foreground">{currentSong.duration}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 w-1/4 justify-end">
            <Mic2 className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer" />
            <ListMusic className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer" />
            <Volume2 className="w-5 h-5 text-muted-foreground hover:text-foreground cursor-pointer" />
            <Slider defaultValue={[70]} max={100} step={1} className="w-24" />
        </div>
      </div>
    </div>
  );
}
