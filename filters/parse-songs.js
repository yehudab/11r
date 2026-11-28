// A trail post's `trailSongs` lists the songs heard on each day, by their key
// in the `songs` data (src/globals/songs.yaml). Each item is one day:
//   "key"              one song
//   ["key1", "key2"]   several songs
//   null, "" or []     no songs that day
// In a single-day post, a flat list of keys is all that day's songs.
// Returns one list per day of { name, url }, each linked to the song's page.
export default function (trailSongs, songs = {}, days = trailSongs.length) {
  let perDay = trailSongs;
  if (days === 1 && trailSongs.length > 1 && trailSongs.every(day => typeof day === "string")) {
    perDay = [trailSongs];
  }
  if (perDay.length > days) {
    throw new Error(`trailSongs: ${perDay.length} days of songs, but the post has ${days} days (see src/songs/README.md)`);
  }
  return Array.from({ length: days }, (_, i) => [perDay[i] ?? []].flat().filter(Boolean).map(song => {
    if (!Object.hasOwn(songs, song)) {
      throw new Error(`trailSongs: "${song}" isn't a song in src/globals/songs.yaml (see src/songs/README.md)`);
    }
    return { name: songs[song].name, url: `/songs/${song}/` };
  }));
};
