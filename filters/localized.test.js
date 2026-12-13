import { test } from "node:test";
import assert from "node:assert/strict";
import dateDisplay from "./date-display.js";
import dateAndTime from "./date-and-time.js";
import readingTime from "./reading-time.js";

const date = "2026-12-12T15:00:00.000+02:00";

test("dates default to Hebrew and follow the page's language", () => {
    assert.equal(dateDisplay(date), "12 בדצמבר 2026");
    assert.equal(dateDisplay(date, "he"), "12 בדצמבר 2026");
    assert.equal(dateDisplay(date, "en"), "12 December 2026");
    assert.equal(dateAndTime(date, "en"), "12 December 2026 at 15:00");
});

test("reading time follows the page's language", () => {
    const words = (n) => "word ".repeat(n);
    assert.equal(readingTime(words(10)), "דקת קריאה אחת");
    assert.equal(readingTime(words(600), "he"), "3 דקות קריאה");
    assert.equal(readingTime(words(600), "en"), "3 min read");
});
