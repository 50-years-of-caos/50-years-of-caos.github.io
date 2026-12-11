import { readFile, writeFile } from "node:fs/promises";

const landing = await readFile("dist/index.html", "utf8");
const releaseAt = Date.parse(landing.match(/<time[^>]*id="release-date"[^>]*datetime="([^"]+)"/)?.[1]);
if (!Number.isFinite(releaseAt)) throw new Error("Missing release date in the landing page.");

const playPage = "dist/play/index.html";
const loader = await readFile(playPage, "utf8");
const startup = "    if (location.protocol === 'file:') {";
if (loader.split(startup).length !== 2) throw new Error("Unexpected browser game loader.");

await writeFile(playPage, loader.replace(startup, `    if (Date.now() < ${releaseAt}) {
      location.replace('/#title');
    } else if (location.protocol === 'file:') {`));
