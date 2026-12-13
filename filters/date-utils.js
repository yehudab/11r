import { DateTime } from "luxon";

// Display formats are per language; the rest are the same in every language
export const YEAR = "yyyy";
export const DATE = { he: "d בMMMM yyyy", en: "d MMMM yyyy" };
export const DATE_AND_TIME = { he: "d בMMMM yyyy בשעה H:mm", en: "d MMMM yyyy 'at' H:mm" };
export const ISO_DATE = "ISO_DATE";
export const ISO_DATE_AND_TIME = "ISO_DATE_AND_TIME";

const LOCALES = { he: "he-IL", en: "en-GB" };

export function formattedDate(date, format, lang = "he") {
    const dateObj = new Date(date);
    const dt = DateTime.fromJSDate(dateObj).setZone('Asia/Jerusalem').setLocale(LOCALES[lang] || LOCALES.he);
    switch (format) {
      case ISO_DATE_AND_TIME:
        return dt.toISO();
      case ISO_DATE:
        return dt.toISODate();
      default:
        return dt.toFormat(typeof format === "string" ? format : format[lang] || format.he);
    }
};
