import { test } from "node:test";
import assert from "node:assert/strict";
import translationOf, { translationPath } from "./translation-of.js";
import yearMonthFile from "./year-month-file.js";

test("translation paths go both ways", () => {
    assert.equal(translationPath("./src/posts/2026/12/x.md"), "./src/en/posts/2026/12/x.md");
    assert.equal(translationPath("./src/en/posts/2026/12/x.md"), "./src/posts/2026/12/x.md");
    assert.equal(translationPath("./other/x.md"), undefined);
});

test("finds the translation only when it exists", () => {
    const he = { inputPath: "./src/posts/2026/12/x.md" };
    const en = { inputPath: "./src/en/posts/2026/12/x.md" };
    const alone = { inputPath: "./src/posts/2026/12/y.md" };
    const all = [he, en, alone];
    assert.equal(translationOf(all, he), en);
    assert.equal(translationOf(all, en), he);
    assert.equal(translationOf(all, alone), undefined);
    assert.equal(translationOf(undefined, he), undefined);
});

test("English posts keep the Hebrew post's year/month/slug", () => {
    assert.equal(yearMonthFile("./src/posts/2026/12/x.md"), "2026/12/x");
    assert.equal(yearMonthFile("./src/en/posts/2026/12/x.md"), "2026/12/x");
});
