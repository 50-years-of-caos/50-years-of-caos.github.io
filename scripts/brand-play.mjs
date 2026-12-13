import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const dist = resolve(process.argv[2] ?? "dist");
const landing = readFileSync(resolve(dist, "index.html"), "utf8");
const playPath = resolve(dist, "play/index.html");
const play = readFileSync(playPath, "utf8");
const titleTag = /<title>([^<]+)<\/title>/i;
const title = landing.match(titleTag)?.[1];
if (!title) throw new Error("The landing page must have a title.");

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

const canvasLabel = /\saria-label=(["'])[^"']*\1/i;
const canvasTitle = title.replaceAll('"', "&quot;");
const titleScript = `<script data-landing-title>
    (() => {
      const title = document.querySelector("title");
      const gameTitle = title.textContent;
      // The exported engine can set the tab title from the project name at startup.
      new MutationObserver(() => {
        if (title.textContent !== gameTitle) title.textContent = gameTitle;
      }).observe(title, { childList: true, characterData: true, subtree: true });
    })();
  </script>`;
const brandedPlay = play
  .replace(titleTag, () => `<title>${title}</title>`)
  .replace(/<canvas\b[^>]*>/i, (canvas) => {
    const label = ` aria-label="${canvasTitle}"`;
    return canvasLabel.test(canvas)
      ? canvas.replace(canvasLabel, () => label)
      : canvas.slice(0, -1) + label + ">";
  })
  .replace(shareTag, "")
  .replace(/<script data-landing-title>[\s\S]*?<\/script>\s*/i, "")
  .replace(head, "  " + branding.join("\n  ") + "\n  " + titleScript + "\n</head>");

writeFileSync(playPath, brandedPlay);
