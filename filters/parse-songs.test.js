import { test } from "node:test";
import assert from "node:assert/strict";
import parseSongs from "./parse-songs.js";
import postsWithSong from "./posts-with-song.js";

const songs = { "some-song": { name: "שיר", artist: "אמן" } };

test("a song key links to the song's page", () => {
    assert.deepEqual(parseSongs(["some-song"], songs), [{ name: "שיר", url: "/songs/some-song/" }]);
});

test("anything else fails the build", () => {
    for (const song of ["no-such-song", "toString", "[שיר](https://song.link/il/i/1)"]) {
        assert.throws(() => parseSongs([song], songs), /isn't a song/);
    }
    assert.throws(() => parseSongs(["some-song"]), /isn't a song/);
});

test("finds the posts that list a song", () => {
    const posts = [
        { data: { trailSongs: ["some-song"] } },
        { data: {} },
        { data: { trailSongs: ["other-song"] } },
    ];
    assert.deepEqual(postsWithSong(posts, "some-song"), [posts[0]]);
});
