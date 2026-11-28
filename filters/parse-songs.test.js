import { test } from "node:test";
import assert from "node:assert/strict";
import parseSongs from "./parse-songs.js";
import postsWithSong from "./posts-with-song.js";

const songs = { a: { name: "א" }, b: { name: "ב" }, c: { name: "ג" } };
const A = { name: "א", url: "/songs/a/" };
const B = { name: "ב", url: "/songs/b/" };
const C = { name: "ג", url: "/songs/c/" };

test("one song per day", () => {
    assert.deepEqual(parseSongs(["a", "b"], songs, 2), [[A], [B]]);
});

test("several songs on a day", () => {
    assert.deepEqual(parseSongs([["a", "b"], "c"], songs, 2), [[A, B], [C]]);
});

test("skipped days", () => {
    assert.deepEqual(parseSongs([null, "a", "", [], "b"], songs, 5), [[], [A], [], [], [B]]);
    assert.deepEqual(parseSongs(["a"], songs, 3), [[A], [], []]);
});

test("a flat list in a single-day post is all that day's songs", () => {
    assert.deepEqual(parseSongs(["a", "b"], songs, 1), [[A, B]]);
    assert.deepEqual(parseSongs([["a", "b"]], songs, 1), [[A, B]]);
    assert.deepEqual(parseSongs(["a"], songs, 1), [[A]]);
});

test("without a day count, each item is a day", () => {
    assert.deepEqual(parseSongs(["a", ["b", "c"]], songs), [[A], [B, C]]);
});

test("more days of songs than the post has fails the build", () => {
    assert.throws(() => parseSongs(["a", "b", "c"], songs, 2), /3 days of songs, but the post has 2/);
    assert.throws(() => parseSongs([["a"], "b"], songs, 1), /2 days of songs, but the post has 1/);
});

test("anything but a song key fails the build", () => {
    for (const song of ["no-such-song", "toString", "[שיר](https://song.link/il/i/1)"]) {
        assert.throws(() => parseSongs([song], songs), /isn't a song/);
        assert.throws(() => parseSongs([["a", song]], songs), /isn't a song/);
    }
    assert.throws(() => parseSongs(["a"]), /isn't a song/);
});

test("finds the posts that list a song, on any day", () => {
    const posts = [
        { data: { trailSongs: ["a"] } },
        { data: {} },
        { data: { trailSongs: ["b"] } },
        { data: { trailSongs: [null, ["b", "a"]] } },
    ];
    assert.deepEqual(postsWithSong(posts, "a"), [posts[0], posts[3]]);
});
