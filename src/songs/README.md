# Song pages

Trail posts link to the songs we heard on the way. Each song has its own page on
the site, at `/songs/<key>/`, with a button for every service it's on.

- The songs' details are in [`src/globals/songs.yaml`](../globals/songs.yaml).
- [`song.njk`](song.njk) builds one page per song.
- [`src/includes/song-services.njk`](../includes/song-services.njk) draws the
  service buttons.

This README isn't published (`.eleventy.js` ignores it).

## Adding a song

1. Pick a key for the song: a short name in lowercase English letters and
   hyphens, such as `zemer-ahava-layam`. It's the end of the page's URL, so
   don't change it once a post uses it.
2. Add the song to `src/globals/songs.yaml` under that key:

   ```yaml
   zemer-ahava-layam:
     name: זמר אהבה לים
     artist: התרנגולים
     appleMusic: https://music.apple.com/il/album/1465863886?i=1465863889
     spotify: https://open.spotify.com/track/0OhL7QyenOTcltPJTrvGS0
     youtube: https://www.youtube.com/watch?v=WVIjap9Ab8Q
     youtubeMusic: https://music.youtube.com/watch?v=WVIjap9Ab8Q
   ```

   Only `name` is required. A missing service gets no button.

   - `year` (for example `year: 1975`) is when the song first came out. A link's release date is often
     a later album or compilation, so check it.
   - To get a link, use the app's Share → Copy link.
     - Remove tracking parameters such as `?si=` from Spotify links.
     - Remove `&list=` and `&feature=` from YouTube links.

## Linking a song from a post

List the songs in the post's `trailSongs` front matter, by key. Each item is one
day of the post, in the same order as `trailSerial`:

```yaml
trailSongs: ["zemer-ahava-layam"]                  # one day, one song
trailSongs: ["song-a", "song-b"]                   # one song on each of two days
trailSongs: [["song-a", "song-b"], "song-c"]       # two songs on day 1, one on day 2
trailSongs: ["song-a", null, "song-c"]             # no songs on day 2
```

In a single-day post, a flat list such as `["song-a", "song-b"]` puts all the
songs on that day. Skipped days at the end can be left out. More days of songs
than the post has fails the build.

The post's summary table then shows a "שירים ששמענו:" row with a cell per
day. Each song in the cell is its name plus a 🔊 link to its page. The song's
page lists the posts that link to it.

Every entry must be a key in `songs.yaml`. Anything else, such as an old
`"[name](https://song.link/...)"` link, fails the build with an error.

## Checking

Run `npm run dev` and open `/songs/<key>/` and the post. `npm test` covers the
filter that reads `trailSongs` (`filters/parse-songs.js`).
