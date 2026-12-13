// Pairs a page with its translation by path: src/en/<path> translates src/<path>.
// (Eleventy's I18n plugin pairs pages the same way, but needs every language in its own
// folder, src/he/ included; here Hebrew stays at the root so its URLs don't change.)
const EN_PREFIX = "./src/en/";
const ROOT_PREFIX = "./src/";

export function translationPath(inputPath) {
    if (inputPath.startsWith(EN_PREFIX)) {
        return ROOT_PREFIX + inputPath.slice(EN_PREFIX.length);
    }
    if (inputPath.startsWith(ROOT_PREFIX)) {
        return EN_PREFIX + inputPath.slice(ROOT_PREFIX.length);
    }
    return undefined;
}

const byInputPath = new WeakMap();

// Usage: {% set translation = collections.all | translationOf(page) %}
export default function (allPages, page) {
    if (!allPages || !page?.inputPath) {
        return undefined;
    }
    let index = byInputPath.get(allPages);
    if (!index) {
        index = new Map(allPages.map((item) => [item.inputPath, item]));
        byInputPath.set(allPages, index);
    }
    const path = translationPath(page.inputPath);
    return path ? index.get(path) : undefined;
};
