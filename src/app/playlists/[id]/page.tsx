import { getPlaylistById, getSongById } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Clock, ListMusic } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { placeholderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export default function PlaylistPage({ params }: { params: { id: string } }) {
  const playlist = getPlaylistById(params.id);

  if (!playlist) {
    notFound();
  }
  
  const songs = playlist.songIds.map(id => getSongById(id)).filter(Boolean);
  const firstSong = songs[0];
  const albumArt = placeholderImages.find(p => p.id === firstSong?.albumArt);


  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row items-center gap-8 p-8 bg-gradient-to-b from-primary/20 to-transparent">
        <div className="w-48 h-48 md:w-56 md:h-56 flex-shrink-0 shadow-2xl relative bg-muted flex items-center justify-center rounded-md">
            {albumArt ? (
                <Image
                    src={albumArt.imageUrl}
                    alt={playlist.name}
                    width={224}
                    height={224}
                    className="w-full h-full object-cover rounded-md"
                    data-ai-hint={albumArt.imageHint}
                />
            ) : (
                <ListMusic className="w-24 h-24 text-muted-foreground" />
            )}
        </div>
        <div className="text-center md:text-left">
          <p className="text-sm">Playlist</p>
          <h1 className="font-headline text-4xl md:text-7xl mt-2 mb-4 break-words">{playlist.name}</h1>
          <p className="text-muted-foreground">{playlist.description}</p>
          <p className="text-sm mt-2">{songs.length} songs</p>
        </div>
      </div>

      <div className="p-4 md:p-8">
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
            {songs.map((song, index) => {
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
                    <Link href={`/artists/${song.artistId}`} className="text-sm text-muted-foreground hover:underline">{song.artist}</Link>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">{song.album}</TableCell>
                <TableCell className="text-right text-muted-foreground">{song.duration}</TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
