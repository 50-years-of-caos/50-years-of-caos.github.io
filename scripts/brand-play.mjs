import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const dist = resolve(process.argv[2] ?? "dist");
const landing = readFileSync(resolve(dist, "index.html"), "utf8");
const playPath = resolve(dist, "play/index.html");
const play = readFileSync(playPath, "utf8");

const shareTag = /<(?:meta\b[^>]*\b(?:property|name)=["'](?:og:|twitter:)[^"']+["'][^>]*|link\b[^>]*\brel=["'](?:icon|shortcut icon|apple-touch-icon|canonical)["'][^>]*)>/gi;
const canonical = landing.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
if (!canonical) throw new Error("The landing page must have a canonical URL.");
const playUrl = new URL("play/", canonical).href;
const branding = (landing.match(shareTag) ?? []).map((tag) => {
  if (/property="og:url"|rel="canonical"/i.test(tag)) {
    return tag.replace(/(?:content|href)="[^"]+"/i, (attribute) => attribute.replace(/"[^"]+"/, '"' + playUrl + '"'));
  }
  return tag.replace(/\bhref="([^"]+)"/i, (_, href) => 'href="' + new URL(href, canonical).pathname + '"');
});

const shareImage = landing.match(/<meta property="og:image" content="([^"]+)"/i)?.[1];
if (!shareImage || !branding.some((tag) => /rel="icon"/i.test(tag))) {
  throw new Error("The landing page must have a share image and favicon.");
}
branding.push('<meta name="twitter:image" content="' + shareImage + '" />');

const head = /<\/head>/i;
if (!head.test(play)) throw new Error("The browser export must contain an HTML head.");
writeFileSync(playPath, play.replace(shareTag, "").replace(head, "  " + branding.join("\n  ") + "\n</head>"));
