import { Card, CardContent } from "@/components/ui/card";
import { playlists, getSongById } from "@/lib/data";
import { placeholderImages } from "@/lib/placeholder-images";
import { ListMusic, Music2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function PlaylistsPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <h1 className="font-headline text-4xl mb-8 text-primary">Your Playlists</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {playlists.map((playlist) => {
          const firstSong = getSongById(playlist.songIds[0]);
          const albumArt = placeholderImages.find(p => p.id === firstSong?.albumArt);
          return (
            <Link href={`/playlists/${playlist.id}`} key={playlist.id}>
              <Card className="group border-0 overflow-hidden bg-card hover:bg-muted/50 transition-colors duration-300">
                <CardContent className="p-0">
                  <div className="relative w-full aspect-square bg-muted flex items-center justify-center">
                    {albumArt ? (
                       <Image
                        src={albumArt.imageUrl}
                        alt={playlist.name}
                        width={400}
                        height={400}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={albumArt.imageHint}
                      />
                    ) : (
                        <ListMusic className="w-16 h-16 text-muted-foreground" />
                    )}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300"></div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold truncate">{playlist.name}</h3>
                    <p className="text-sm text-muted-foreground">{playlist.songIds.length} tracks</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
