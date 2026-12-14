// Verifica a sintaxe do bundle embutido no index.html (script type="module").
// Rode antes de cada push: node teste-sintaxe.js
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const m = html.match(/<script type="module">([\s\S]*?)<\/script>/);
if (!m) {
  console.error("script type=module nao encontrado no index.html");
  process.exit(1);
}

const tmp = path.join(os.tmpdir(), "manual-dfe-bundle-check.mjs");
fs.writeFileSync(tmp, m[1]);
const r = spawnSync(process.execPath, ["--check", tmp], { encoding: "utf8" });
if (r.status !== 0) {
  console.error(r.stderr || "erro de sintaxe no bundle");
  process.exit(1);
}
console.log("OK: sintaxe do bundle valida (" + m[1].length + " chars)");
