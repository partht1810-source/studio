import { getArtistById, getSongById } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock } from "lucide-react";

export default function ArtistPage({ params }: { params: { id: string } }) {
  const artist = getArtistById(params.id);

  if (!artist) {
    notFound();
  }

  const artistImage = placeholderImages.find(p => p.id === artist.imageUrl);
  const topTracks = artist.topTracks.map(id => getSongById(id)).filter(Boolean);

  return (
    <div className="w-full">
      <div className="relative h-80 md:h-96 w-full">
        <Image
            src={artistImage?.imageUrl ?? `https://picsum.photos/seed/${artist.id}/1200/600`}
            alt={artist.name}
            fill
            className="object-cover"
            data-ai-hint={artistImage?.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8">
            <p className="text-sm font-bold text-primary">Artist</p>
            <h1 className="font-headline text-5xl md:text-8xl mt-2 break-words">{artist.name}</h1>
        </div>
      </div>

      <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h2 className="font-headline text-2xl mb-4">Top Tracks</h2>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead className="hidden md:table-cell">Album</TableHead>
                    <TableHead className="text-right">
                        <Clock className="w-4 h-4 inline-block" />
                    </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {topTracks.map((song, index) => {
                    if (!song) return null;
                    const songArt = placeholderImages.find(p => p.id === song.albumArt);
                    return (
                    <TableRow key={song.id} className="group">
                        <TableCell className="text-muted-foreground">{index + 1}</TableCell>
                        <TableCell className="flex items-center gap-4">
                        <Image
                            src={songArt?.imageUrl ?? `https://picsum.photos/seed/${song.id}/40/40`}
                            alt={song.album}
                            width={40}
                            height={40}
                            className="rounded"
                            data-ai-hint={songArt?.imageHint}
                        />
                        <div>
                            <div className="font-medium text-foreground group-hover:text-primary transition-colors">{song.title}</div>
                        </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{song.album}</TableCell>
                        <TableCell className="text-right text-muted-foreground">{song.duration}</TableCell>
                    </TableRow>
                    )})}
                </TableBody>
            </Table>
        </div>
        <div>
            <h2 className="font-headline text-2xl mb-4">About</h2>
            <p className="text-muted-foreground leading-relaxed">{artist.bio}</p>
        </div>
      </div>
    </div>
  );
}
