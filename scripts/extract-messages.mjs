// One-off: converts the T.nl / T.en dictionary in design/assets/site.js into
// messages/{nl,en}.json. Strings are copied verbatim; dotted keys become nested
// objects because next-intl uses "." as its namespace separator.
import fs from "node:fs";
const src = fs.readFileSync("design/assets/site.js", "utf8");
const body = src.slice(src.indexOf("const T = {") + "const T = ".length, src.indexOf("const header"));
const T = new Function(`return ${body.trim().replace(/;\s*$/, "")}`)();
for (const lang of ["nl", "en"]) {
  const out = {};
  for (const [key, value] of Object.entries(T[lang])) {
    const parts = key.split(".");
    let node = out;
    parts.slice(0, -1).forEach((p) => {
      if (typeof node[p] === "string") throw new Error(`Key clash at ${key}`);
      node = node[p] ??= {};
    });
    node[parts.at(-1)] = value;
  }
  fs.writeFileSync(`messages/${lang}.json`, JSON.stringify(out, null, 2) + "\n");
  console.log(lang, Object.keys(T[lang]).length, "keys");
}
