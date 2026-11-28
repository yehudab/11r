import { test } from "node:test";
import assert from "node:assert/strict";
import parseSongs from "./parse-songs.js";
import postsWithSong from "./posts-with-song.js";

const songs = { "some-song": { name: "שיר", artist: "אמן" } };

test("a song key links to the song's page", () => {
    assert.deepEqual(parseSongs(["some-song"], songs), [{ name: "שיר", url: "/songs/some-song/" }]);
});

test("an old markdown link is kept as is", () => {
    assert.deepEqual(parseSongs(["[שיר אחר](https://song.link/il/i/1)"], songs),
        [{ name: "שיר אחר", url: "https://song.link/il/i/1" }]);
});

test("an unknown key gets a placeholder", () => {
    assert.deepEqual(parseSongs(["no-such-song", "toString"], songs),
        [{ name: "***", url: "/" }, { name: "***", url: "/" }]);
});

test("the songs data is optional", () => {
    assert.deepEqual(parseSongs(["[שיר](https://x)"]), [{ name: "שיר", url: "https://x" }]);
});

test("finds the posts that list a song", () => {
    const posts = [
        { data: { trailSongs: ["some-song"] } },
        { data: {} },
        { data: { trailSongs: ["[שיר](https://x)"] } },
    ];
    assert.deepEqual(postsWithSong(posts, "some-song"), [posts[0]]);
});
