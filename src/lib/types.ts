export interface Song {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  duration: string;
  albumArt: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
  topTracks: string[]; // array of song IDs
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  songIds: string[];
}
