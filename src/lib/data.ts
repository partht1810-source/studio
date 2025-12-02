import type { Artist, Playlist, Song } from './types';

export const songs: Song[] = [
  { id: 'dp-01', title: 'One More Time', artist: 'Daft Punk', artistId: 'daft-punk', album: 'Discovery', duration: '5:20', albumArt: 'discovery-album' },
  { id: 'dp-02', title: 'Harder, Better, Faster, Stronger', artist: 'Daft Punk', artistId: 'daft-punk', album: 'Discovery', duration: '3:45', albumArt: 'discovery-album' },
  { id: 'dp-03', title: 'Get Lucky', artist: 'Daft Punk', artistId: 'daft-punk', album: 'Random Access Memories', duration: '6:09', albumArt: 'random-access-memories-album' },
  { id: 'dp-04', title: 'Around the World', artist: 'Daft Punk', artistId: 'daft-punk', album: 'Homework', duration: '7:09', albumArt: 'homework-album' },
  { id: 'justice-01', title: 'D.A.N.C.E.', artist: 'Justice', artistId: 'justice', album: 'Cross', duration: '4:02', albumArt: 'cross-album' },
  { id: 'justice-02', title: 'Genesis', artist: 'Justice', artistId: 'justice', album: 'Cross', duration: '3:54', albumArt: 'cross-album' },
  { id: 'justice-03', title: 'Safe and Sound', artist: 'Justice', artistId: 'justice', album: 'Woman', duration: '5:45', albumArt: 'avd-album' },
  { id: 'lcd-01', title: 'All My Friends', artist: 'LCD Soundsystem', artistId: 'lcd-soundsystem', album: 'Sound of Silver', duration: '7:37', albumArt: 'sound-of-silver-album' },
  { id: 'lcd-02', title: 'Daft Punk Is Playing at My House', artist: 'LCD Soundsystem', artistId: 'lcd-soundsystem', album: 'LCD Soundsystem', duration: '5:16', albumArt: 'sound-of-silver-album' },
  { id: 'lcd-03', title: 'Dance Yrself Clean', artist: 'LCD Soundsystem', artistId: 'lcd-soundsystem', album: 'This Is Happening', duration: '8:56', albumArt: 'this-is-happening-album' },
  { id: 'parcels-01', title: 'Tieduprightnow', artist: 'Parcels', artistId: 'parcels', album: 'Parcels', duration: '4:09', albumArt: 'parcels-album' },
  { id: 'parcels-02', title: 'Lightenup', artist: 'Parcels', artistId: 'parcels', album: 'Parcels', duration: '4:59', albumArt: 'parcels-album' },
  { id: 'limperatrice-01', title: 'Erreur 404', artist: 'L\'Impératrice', artistId: 'limperatrice', album: 'Tako Tsubo', duration: '3:33', albumArt: 'limperatrice-album' },
  { id: 'roosevelt-01', title: 'Fever', artist: 'Roosevelt', artistId: 'roosevelt', album: 'Roosevelt', duration: '4:25', albumArt: 'roosevelt-album' },
  { id: 'breakbot-01', title: 'Baby I\'m Yours', artist: 'Breakbot', artistId: 'breakbot', album: 'By Your Side', duration: '3:35', albumArt: 'breakbot-album' },
  { id: 'phoenix-01', title: '1901', artist: 'Phoenix', artistId: 'phoenix', album: 'Wolfgang Amadeus Phoenix', duration: '3:13', albumArt: 'phoenix-album' },
];

export const artists: Artist[] = [
  { 
    id: 'daft-punk', 
    name: 'Daft Punk', 
    bio: 'Daft Punk were a French electronic music duo formed in 1993 in Paris by Guy-Manuel de Homem-Christo and Thomas Bangalter. They achieved popularity in the late 1990s as part of the French house movement.',
    imageUrl: 'daft-punk-artist',
    topTracks: ['dp-01', 'dp-02', 'dp-03', 'dp-04']
  },
  { 
    id: 'justice', 
    name: 'Justice', 
    bio: 'Justice is a French electronic music duo consisting of Gaspard Augé and Xavier de Rosnay. The duo\'s brand of music is often considered to be part of the second wave of French house.',
    imageUrl: 'justice-artist',
    topTracks: ['justice-01', 'justice-02', 'justice-03']
  },
  { 
    id: 'lcd-soundsystem', 
    name: 'LCD Soundsystem', 
    bio: 'LCD Soundsystem is an American rock band from Brooklyn, New York, formed in 2002 by James Murphy. The band\'s music is a mix of dance music and punk, and has been described as dance-punk and post-punk revival.',
    imageUrl: 'lcd-soundsystem-artist',
    topTracks: ['lcd-01', 'lcd-02', 'lcd-03']
  },
  { 
    id: 'parcels', 
    name: 'Parcels', 
    bio: 'Parcels are an Australian electropop and disco-soul band from Byron Bay, Australia, formed in 2014. Now based in Berlin, Germany, the band\'s line-up is composed of Louie Swain, Patrick Hetherington, Noah Hill, Anatole "Toto" Serret, and Jules Crommelin.',
    imageUrl: 'parcels-artist',
    topTracks: ['parcels-01', 'parcels-02']
  },
  {
    id: 'limperatrice',
    name: 'L\'Impératrice',
    bio: 'L\'Impératrice is a French pop and nu-disco band, founded in Paris in 2012.',
    imageUrl: 'limperatrice-artist',
    topTracks: ['limperatrice-01']
  },
  {
    id: 'roosevelt',
    name: 'Roosevelt',
    bio: 'Marius Lauber, known professionally as Roosevelt, is a German singer, songwriter and producer from Viersen.',
    imageUrl: 'roosevelt-artist',
    topTracks: ['roosevelt-01']
  },
  {
    id: 'breakbot',
    name: 'Breakbot',
    bio: 'Thibaut Berland, known by his stage name Breakbot, is a French producer and DJ.',
    imageUrl: 'breakbot-artist',
    topTracks: ['breakbot-01']
  },
  {
    id: 'phoenix',
    name: 'Phoenix',
    bio: 'Phoenix is a French indie pop band from Versailles, France, consisting of Thomas Mars, Deck d\'Arcy, Christian Mazzalai and Laurent Brancowitz.',
    imageUrl: 'phoenix-artist',
    topTracks: ['phoenix-01']
  }
];

export const playlists: Playlist[] = [
  { 
    id: 'french-touch', 
    name: 'French Touch',
    description: 'The finest electronic music from France.',
    songIds: ['dp-01', 'dp-04', 'justice-01', 'justice-02', 'breakbot-01']
  },
  {
    id: 'indie-dance',
    name: 'Indie Dance Party',
    description: 'Get on your dancing shoes.',
    songIds: ['lcd-01', 'lcd-02', 'parcels-01', 'phoenix-01']
  },
  {
    id: 'late-night-vibes',
    name: 'Late Night Vibes',
    description: 'Chill electronic beats for the late hours.',
    songIds: ['dp-03', 'parcels-02', 'roosevelt-01']
  }
];

export const getSongById = (id: string) => songs.find(song => song.id === id);
export const getSongByTitle = (title: string) => songs.find(song => song.title.toLowerCase() === title.toLowerCase());
export const getArtistById = (id: string) => artists.find(artist => artist.id === id);
export const getPlaylistById = (id: string) => playlists.find(playlist => playlist.id === id);
