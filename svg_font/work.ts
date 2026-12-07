// funny fact, it works when not using pnp (plug and play) from mr yarn
// (this means using the node_modules directory inside of this workspace)
import type { Icon } from "ifont";
import ifont from "ifont";
import woff2 from "ttf2woff2";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { exit } from "node:process";
import SVGFixer from "oslllo-svg-fixer";

const SVG_DIR = "svg_font/content";
const OUTPUT_DIR = "svg_font/output";

type RawIcon = {
  name: string;
  svg: string;
  type: "filled" | "outline";
};

var icons: RawIcon[] = readdirSync(SVG_DIR)
  .filter((f) => f.endsWith(".svg"))
  .map((f) => ({
    name: f.replace(".svg", ""),
    svg: readFileSync(SVG_DIR + "/" + f)
      .toString()
      .replace('<path stroke="none" d="M0 0h24v24H0z" fill="none" />', ""), // OH GOD WHY IS THERE A FRICKING INVISIBLE OUTLINE!??!
    type: f.includes("_outline") ? "outline" : "filled",
  }));

const iconsOutline = icons.filter((f) => f.type == "outline");

const fontsLen = icons.length;
if (fontsLen < 1) {
  console.log("there's no svgs to make into a font!!");
  exit(1);
} else {
  console.log("there's " + fontsLen + " svgs to make into a font");
  console.log("-> outline: " + iconsOutline.length);
  console.log("-> filled: " + icons.filter((f) => f.type == "filled").length);
}

console.log("fixing svgs that are outlines...");
for (const outline of iconsOutline) {
  const idx = icons.findIndex(
    (v) => v.name == outline.name && v.type == "outline",
  );

  if (idx == -1 || icons[idx] == undefined) {
    console.log("somehow the outline svg is not really there!?");
    continue;
  }

  console.log("fixing '" + icons[idx].name + "'...");
  icons[idx].svg = await SVGFixer.fixString(icons[idx].svg);
  console.log("done fixing '" + icons[idx].name + "'");
  icons[idx].name = icons[idx].name.replace("_outline", "");
}

const rawFont = ifont({ icons: icons as Icon[] });
const font = woff2(rawFont);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_DIR + "/font.woff2", font);

console.log("done!");
