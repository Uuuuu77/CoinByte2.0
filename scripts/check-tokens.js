const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const frontendSrc = path.join(root, "frontend/src");
const variablesPath = path.join(frontendSrc, "styles/variables.css");
const tokensPath = path.join(root, "docs/design/tokens.json");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(entryPath) : [entryPath];
  });
}

function readRootDeclarations(css) {
  const block = /:root\s*\{([^}]*)\}/.exec(css);
  if (!block) throw new Error(":root block missing in variables.css");
  const declarations = {};
  for (const match of block[1].matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
    declarations[match[1]] = match[2].trim();
  }
  return declarations;
}

const defined = readRootDeclarations(fs.readFileSync(variablesPath, "utf8"));
const tokens = JSON.parse(fs.readFileSync(tokensPath, "utf8"));
const known = new Set(tokens.knownUndefined);
const failures = [];

for (const [name, value] of Object.entries(tokens.colors)) {
  if (defined[name] !== value) {
    failures.push(
      `--${name}: tokens.json has ${value}, variables.css has ${defined[name] ?? "nothing"}`,
    );
  }
}
for (const name of Object.keys(defined)) {
  if (!(name in tokens.colors))
    failures.push(`--${name} is in variables.css but not in tokens.json`);
}

const sourceFiles = walk(frontendSrc).filter(
  (file) => /\.(css|jsx)$/.test(file) && file !== variablesPath,
);
const usedBy = new Map();
let hardcodedHexCount = 0;
for (const file of sourceFiles) {
  const source = fs.readFileSync(file, "utf8");
  for (const match of source.matchAll(/var\(--([\w-]+)/g)) {
    if (!usedBy.has(match[1])) usedBy.set(match[1], path.relative(root, file));
  }
  if (file.endsWith(".css")) {
    hardcodedHexCount += (source.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).length;
  }
}

for (const [name, file] of usedBy) {
  if (!(name in defined) && !known.has(name)) {
    failures.push(
      `--${name} is used in ${file} but not defined (add it to knownUndefined only if intentional)`,
    );
  }
}
for (const name of known) {
  if (name in defined)
    failures.push(`--${name} is now defined; remove it from knownUndefined`);
  else if (!usedBy.has(name))
    failures.push(
      `--${name} is in knownUndefined but no source uses it; remove it`,
    );
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}

console.log(
  `PASS design tokens: ${Object.keys(tokens.colors).length} colors match, ${known.size} known undefined variables`,
);
console.log(
  `INFO hardcoded hex values in CSS outside variables.css: ${hardcodedHexCount}`,
);
