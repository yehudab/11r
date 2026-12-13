import { load as yamlLoad } from "js-yaml";
import siteSettings from "./src/globals/site.js";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import { rssPlugin } from "@11ty/eleventy-plugin-rss";
import dateDisplay from "./filters/date-display.js";
import htmlDateString from "./filters/html-date-string.js";
import dateAndTime from "./filters/date-and-time.js";
import dateISO from "./filters/date-iso.js";
import yearMonthFile from "./filters/year-month-file.js";
import commentsTree from "./filters/comments-tree.js";
import commentsCount from "./filters/comments-count.js";
import getTags from "./filters/get-tags.js";
import isCommentable from "./filters/is-commentable.js";
import postsByYear from "./filters/posts-by-year.js";
import getYears from "./filters/get-years.js";
import postYear from "./filters/post-year.js";
import parseSongs from "./filters/parse-songs.js";
import postsWithSong from "./filters/posts-with-song.js";
import readingTime from "./filters/reading-time.js";
import translationOf from "./filters/translation-of.js";
import i18n from "./src/globals/i18n.js";
import imageFigures from "./markdown/image-figures.js";
import { photoEditorMiddleware } from "./tools/trail/photo-editor.js";
import { THUMBS_DIR } from "./tools/trail/photos.js";
import { promises as fs } from "node:fs";
import path from "node:path";
import { execSync } from 'node:child_process';

export default function (config) {
  config.addPlugin(syntaxHighlight);
  config.addPlugin(rssPlugin);
  config.setLiquidOptions({
    strictFilters: false,
    dynamicPartials: false
  })

  config.addFilter('dateDisplay', dateDisplay);
  config.addFilter('htmlDateString', htmlDateString);
  config.addFilter('dateAndTime', dateAndTime);
  config.addFilter('dateISO', dateISO);
  config.addFilter('yearMonthFile', yearMonthFile);
  config.addFilter('commentsTree', commentsTree);
  config.addFilter('commentsCount', commentsCount);
  config.addFilter('getTags', getTags);
  config.addFilter('isCommentable', isCommentable);
  config.addFilter('postsByYear', postsByYear);
  config.addFilter('getYears', getYears);
  config.addFilter('postYear', postYear);
  config.addFilter('parseSongs', parseSongs);
  config.addFilter('postsWithSong', postsWithSong);
  config.addFilter('readingTime', readingTime);
  config.addFilter('translationOf', translationOf);

  // `t`: the interface text in the page's language (src/globals/i18n.js)
  config.addGlobalData('eleventyComputed.t', () => (data) => i18n[data.lang] || i18n.he);

  config.ignores.add('src/songs/README.md'); // Docs, not a page

  config.amendLibrary('md', (md) => md.use(imageFigures));

  config.addPassthroughCopy({
    "public": './',
    "favicon_io": './',
    "img": './img',
    "node_modules/cash-dom/dist/cash.min.js": "./assets/lib/cash.js",
    "node_modules/@fontsource-variable/heebo/files/heebo-hebrew-wght-normal.woff2": "./assets/fonts/heebo-hebrew-wght-normal.woff2",
    "node_modules/@fontsource-variable/heebo/files/heebo-latin-wght-normal.woff2": "./assets/fonts/heebo-latin-wght-normal.woff2",
    "CNAME": "./CNAME"
  });

  // Yaml
  config.addDataExtension("yaml", (contents) =>
    yamlLoad(contents)
  );
  // Yml
  config.addDataExtension("yml", (contents) =>
    yamlLoad(contents)
  );

  config.setBrowserSyncConfig({
    files: ['dist/**/*'],
    open: false,
  });

  config.setServerOptions({ middleware: [photoEditorMiddleware()] });

  config.setDataDeepMerge(true);

  // Draft posts are previewable with `npm run dev` but never published
  config.addPreprocessor('drafts', 'md', (data) => {
    if (data.status === 'draft' && process.env.NODE_ENV === 'production') {
      return false;
    }
  });

  config.addCollection('postsWithoutDrafts', (collection) =>
    [...collection.getFilteredByGlob('src/posts/**/*.md')].filter(
      (post) => !post.data.draft && post.data.status === 'publish'
    )
  );

  // English translations of posts (src/en/posts/), kept out of the Hebrew lists and feed.
  // Drafts are listed in `npm run dev` only: the 'drafts' preprocessor drops them from builds.
  config.addCollection('englishPosts', (collection) =>
    [...collection.getFilteredByGlob('src/en/posts/**/*.md')].filter((post) => !post.data.draft)
  );

  config.addCollection('postsAndPagesWithoutDrafts', (collection) =>
    [...collection.getFilteredByGlob(['src/{post,page}s/**/*.md', 'src/en/{post,page}s/**/*.md'])].filter(
      (post) => !post.data.draft && post.data.status === 'publish'
    )
  );

  // Not a passthrough copy: those can run before the maps' data has made the thumbnails
  config.on('eleventy.after', async ({ directories }) => {
    await fs.cp(THUMBS_DIR, path.join(directories.output, 'img/thumbs'), { recursive: true });
    await fs.rm(path.join(directories.output, 'img/README.md'), { force: true }); // Not for the site
    execSync('npx pagefind --site dist --glob \"**/*.html\"', { encoding: 'utf-8' })
  })

  return {
    pathPrefix: siteSettings.baseUrl,
    dir: {
      input: 'src',
      output: 'dist',
      includes: 'includes',
      layouts: 'includes/layouts',
      data: 'globals',
    },
  };
};
