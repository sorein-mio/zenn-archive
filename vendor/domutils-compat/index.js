/**
 * cheerio 1.2 / css-select 5 / cheerio-select 2 still read isTag and related
 * helpers from `domutils`. Those re-exports were removed in domutils 4, while
 * the security fixes landed only in 4.1.0+. Re-export the patched package and
 * restore the helpers from domhandler until cheerio publishes a compatible release.
 */
export * from "domutils-v4";
export {
  hasChildren,
  isCDATA,
  isComment,
  isDocument,
  isTag,
  isText,
} from "domhandler";
