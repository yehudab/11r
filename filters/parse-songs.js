// A trail post's `trailSongs` lists songs by their key in the `songs` data
// (src/globals/songs.yaml); each links to the song's own page.
export default function (trailSongs, songs = {}) {
  return trailSongs.map(song => {
    if (!Object.hasOwn(songs, song)) {
      throw new Error(`trailSongs: "${song}" isn't a song in src/globals/songs.yaml (see src/songs/README.md)`);
    }
    return { name: songs[song].name, url: `/songs/${song}/` };
  });
};
