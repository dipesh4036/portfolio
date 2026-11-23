export interface Track {
  title: string;
  artist: string;
  year?: string;
  src: string;
}

// NOTE: Add MP3 files you have the rights to under public/audio/ and list them here.
// When empty or when files do not exist, the music player section hides automatically.
export const tracks: Track[] = [
  // Example entry (uncomment and supply audio file to activate):
  // {
  //   title: "Night Drive",
  //   artist: "Dipesh",
  //   year: "2026",
  //   src: "/audio/night-drive.mp3",
  // },
];
