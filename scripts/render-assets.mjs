// Renders the app icon and launch screen PNGs from the SVGs in assets/ (they're kept as SVG in
// the repo). Apple rejects icons with transparency, so everything is flattened onto the background.
import sharp from "sharp";
import { join } from "node:path";

const dir = new URL("../assets", import.meta.url).pathname;
const bg = "#05060d";
const render = async (svg, png, size) => {
  await sharp(join(dir, svg), { density: 300 }).resize(size, size).flatten({ background: bg })
    .removeAlpha().png().toFile(join(dir, png));
  console.log(`${png} (${size}x${size})`);
};
await render("icon.svg", "icon-only.png", 1024);
await render("splash.svg", "splash.png", 2732);
await render("splash.svg", "splash-dark.png", 2732);
