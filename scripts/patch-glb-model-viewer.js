const fs = require("fs");
const path = require("path");

const packageRoot = path.resolve(
  __dirname,
  "..",
  "node_modules/@micropasts/glb-model-viewer/dist"
);

if (!fs.existsSync(packageRoot)) {
  process.exit(0);
}

const unsafeAssignment =
  /\|\|\s*\(\s*([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\.dataset\.rendered\s*=\s*"true"\s*\)/g;

let patched = false;

for (const fileName of fs.readdirSync(packageRoot)) {
  if (!fileName.endsWith(".js")) continue;

  const filePath = path.join(packageRoot, fileName);
  const source = fs.readFileSync(filePath, "utf8");

  const patchedSource = source.replace(
    unsafeAssignment,
    (_match, ref) =>
      `||(${ref}!=null&&${ref}.dataset&&(${ref}.dataset.rendered="true"))`
  );

  if (patchedSource !== source) {
    fs.writeFileSync(filePath, patchedSource, "utf8");
    patched = true;
  }
}

if (!patched) {
  // The package may already contain a fix or a differently spaced build.
  // This leaves the site working without changing unrelated dependencies.
  process.exit(0);
}
