// One-off: copies the hero skyline SVG from design/index.html into a TSX component.
import fs from "node:fs";
const html = fs.readFileSync("design/index.html", "utf8");
const svg = html.match(/<svg class="skyline"[\s\S]*?<\/svg>/)[0];
let inner = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").trim();
inner = inner
  .replace(/stop-color=/g, "stopColor=").replace(/stop-opacity=/g, "stopOpacity=")
  .replace(/class="win mine"/g, "className={`win mine${lit ? \" lit\" : \"\"}`}")
  .replace(/class="glow"/g, "className={`glow${lit ? \" on\" : \"\"}`}")
  .replace(/class=/g, "className=")
  .replace(/\/>/g, " />").replace(/  \/>/g, " />");
const out = `// Generated from design/index.html by scripts/gen-skyline.mjs. Do not edit by hand.
/** Hero skyline. \`.mine\` gets \`.lit\` and \`.glow\` gets \`.on\` when the owner's window is lit. */
export function Skyline({ lit = false }: { lit?: boolean }) {
  return (
    <svg className="skyline" viewBox="0 0 1200 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
${inner.split("\n").map((l) => "      " + l).join("\n")}
    </svg>
  );
}
`;
fs.writeFileSync("components/Skyline.tsx", out);
console.log(inner.split("\n").length, "lines");
