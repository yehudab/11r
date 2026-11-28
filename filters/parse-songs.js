// A trail post's `trailSongs` entry is either a key of the `songs` data
// (linked to its own page) or an old-style markdown link like "[name](url)".
export default function (trailSongs, songs = {}) {
  return trailSongs.map(song => {
    if (Object.hasOwn(songs, song)) {
      return { name: songs[song].name, url: `/songs/${song}/` };
    }
    const matches = /\[([^\]]+)\]\(([^)]+)\)/.exec(song);
    if (matches) {
      return { name: matches[1], url: matches[2] };
    }
    return { name: "***", url: "/" };
  });
};
