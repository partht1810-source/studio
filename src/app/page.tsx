import { recommendTracksBasedOnHistory } from "@/ai/flows/recommend-tracks-based-on-history";
import { Card, CardContent } from "@/components/ui/card";
import { getArtistById, getSongByTitle } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from "@/lib/placeholder-images";
import { PlayCircle } from "lucide-react";

async function RecommendedTracks() {
  const recommendations = await recommendTracksBasedOnHistory({
    listeningHistory: 'Daft Punk - Around the World, Justice - D.A.N.C.E., LCD Soundsystem - All My Friends, Phoenix - 1901',
    preferences: 'I like french house, electronic music, and indie dance from the 2000s.'
  }).catch(() => ({ recommendedTracks: 'L\'Impératrice - Erreur 404, Parcels - Tieduprightnow, Roosevelt - Fever, Breakbot - Baby I\'m Yours' }));

  const trackTitles = recommendations.recommendedTracks.split(',').map(t => t.trim());

  const tracks = trackTitles.map(title => getSongByTitle(title)).filter(Boolean);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {tracks.map((track) => {
        if (!track) return null;
        const albumArt = placeholderImages.find(p => p.id === track.albumArt);
        return (
          <Link href={`/artists/${track.artistId}`} key={track.id}>
            <Card className="group border-0 overflow-hidden bg-card hover:bg-muted/50 transition-colors duration-300">
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={albumArt?.imageUrl || `https://picsum.photos/seed/${track.id}/400/400`}
                    alt={track.album}
                    width={400}
                    height={400}
                    className="w-full h-auto aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={albumArt?.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                   <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <PlayCircle className="w-12 h-12 text-primary drop-shadow-lg" fill="currentColor" />
                   </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold truncate">{track.title}</h3>
                  <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}


function TopArtists() {
  const artists = [
    getArtistById("daft-punk"),
    getArtistById("justice"),
    getArtistById("lcd-soundsystem"),
    getArtistById("parcels"),
    getArtistById("phoenix"),
  ].filter(Boolean);

  return (
     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {artists.map((artist) => {
        if (!artist) return null;
        const artistImage = placeholderImages.find(p => p.id === artist.imageUrl);
        return (
          <Link href={`/artists/${artist.id}`} key={artist.id}>
            <Card className="group border-0 overflow-hidden bg-card hover:bg-muted/50 transition-colors duration-300 text-center">
              <CardContent className="p-4">
                <div className="relative mb-4">
                  <Image
                    src={artistImage?.imageUrl || `https://picsum.photos/seed/${artist.id}/400/400`}
                    alt={artist.name}
                    width={400}
                    height={400}
                    className="w-full h-auto aspect-square object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={artistImage?.imageHint}
                  />
                  <div className="absolute inset-0 rounded-full bg-primary/20 group-hover:bg-primary/30 transition-all duration-300"></div>
                </div>
                <div>
                  <h3 className="font-semibold truncate">{artist.name}</h3>
                  <p className="text-sm text-muted-foreground">Artist</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  )
}

export default function Home() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <section className="mb-12">
        <h1 className="font-headline text-4xl mb-6 text-primary">For You</h1>
        <RecommendedTracks />
      </section>

      <section>
        <h2 className="font-headline text-3xl mb-6">Your Top Artists</h2>
        <TopArtists />
      </section>
    </div>
  );
}
