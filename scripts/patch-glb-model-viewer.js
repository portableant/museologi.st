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

const unsafeExpression =
  /\(\s*u\s*=\s*it\.current\s*\)\s*!=\s*null\s*&&\s*u\.dataset\.rendered\s*\|\|\s*\(\s*it\.current\.dataset\.rendered\s*=\s*"true"\s*\)/;
const safeExpression =
  "(u=it.current)!=null&&u.dataset&&(u.dataset.rendered||(u.dataset.rendered=\"true\"))";

let patched = false;

for (const fileName of fs.readdirSync(packageRoot)) {
  if (!fileName.endsWith(".js")) continue;

  const filePath = path.join(packageRoot, fileName);
  const source = fs.readFileSync(filePath, "utf8");

  if (unsafeExpression.test(source)) {
    fs.writeFileSync(
      filePath,
      source.replace(unsafeExpression, safeExpression),
      "utf8"
    );
    patched = true;
  }
}

if (!patched) {
  // The package may already contain a fix or a differently spaced build.
  // This leaves the site working without changing unrelated dependencies.
  process.exit(0);
}
