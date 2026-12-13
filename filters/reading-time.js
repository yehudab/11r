const WORDS_PER_MINUTE = 200;

const TEXT = {
    he: (minutes) => minutes === 1 ? "דקת קריאה אחת" : `${minutes} דקות קריאה`,
    en: (minutes) => `${minutes} min read`,
};

export default function (html, lang = "he") {
    const words = String(html || "")
        .replace(/<[^>]+>/g, " ")
        .split(/\s+/)
        .filter(Boolean).length;
    const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));

    return (TEXT[lang] || TEXT.he)(minutes);
};
