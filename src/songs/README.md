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
     appleMusic: https://music.apple.com/il/album/1572508246?i=1572508248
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

List the song's key in the post's `trailSongs` front matter, one item per day of
the post:

```yaml
trailSongs: ["zemer-ahava-layam"]
```

The post's summary table then shows a "שירים ששמענו:" row. Each entry is the
song's name plus a 🔊 link to its page. The song's page lists the posts that
link to it.

Old entries in the form `"[name](https://song.link/...)"` still work and link to
that URL. To move one to a song page, add the song to `songs.yaml` and replace
the entry with its key.

## Checking

Run `npm run dev` and open `/songs/<key>/` and the post. `npm test` covers the
filter that reads `trailSongs` (`filters/parse-songs.js`).
