const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createResolvers } = require("../gatsby-node");

let resolver;
createResolvers({
  createResolvers(resolvers) {
    resolver = resolvers.MarkdownRemark.glbUrls.resolve;
  }
});

const source = glb => ({
  fileAbsolutePath: path.join(__dirname, "../content/photogrammetry/example.md"),
  frontmatter: { glb }
});

test("resolves /glb/ model paths to static/glb permalink URLs", (t) => {
  const expectedPath = path.resolve(__dirname, "../static/glb/nested/model.glb");
  t.mock.method(fs, "existsSync", (filePath) => filePath === expectedPath);
  t.mock.method(fs, "statSync", () => ({ isFile: () => true }));

  const models = [
    { file: "/glb/nested/model.glb", title: "A", height: 10000 }
  ];
  assert.deepEqual(resolver(source(models)), ["/glb/nested/model.glb"]);
});

test("leaves absent, remote and non-/glb/ entries untouched", () => {
  assert.equal(resolver(source(null)), null);
  assert.equal(resolver(source([])), null);
  assert.deepEqual(
    resolver(source([
      { file: "https://example.org/model.glb" },
      { file: "/other/model.glb" },
      { title: "No file" }
    ])),
    [null, null, null]
  );
});

test("reports missing files, relative paths, and paths escaping static/glb", (t) => {
  t.mock.method(fs, "existsSync", () => false);

  assert.throws(
    () => resolver(source([{ file: "/glb/missing.glb" }])),
    /GLB model not found in static\/glb/
  );
  assert.throws(
    () => resolver(source([{ file: "../glb/nested/model.glb" }])),
    /must live in static\/glb and use a \/glb\/ path/
  );
  assert.throws(
    () => resolver(source([{ file: "/glb/../other.glb" }])),
    /must stay within static\/glb/
  );
});
