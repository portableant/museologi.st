const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { createResolvers } = require("../gatsby-node");

let resolver;
createResolvers({
  createResolvers(resolvers) {
    resolver = resolvers.MarkdownRemark.glbFiles.resolve;
  }
});

const source = glb => ({
  fileAbsolutePath: path.join(__dirname, "../content/photogrammetry/example.md"),
  frontmatter: { glb }
});

test("resolves relative and /glb/ model paths to sourced files", async () => {
  const file = { id: "model" };
  const context = {
    nodeModel: {
      async findOne({ type, query }) {
        assert.equal(type, "File");
        assert.deepEqual(query.filter, {
          sourceInstanceName: { eq: "glb" },
          relativePath: { eq: "nested/model.glb" }
        });
        return file;
      }
    }
  };

  const models = [
    { file: "../glb/nested/model.glb", title: "A", height: 10000 },
    { file: "/glb/nested/model.glb", title: "B" }
  ];
  assert.deepEqual(await resolver(source(models), {}, context), [file, file]);
});

test("leaves absent, remote and file-less entries untouched", async () => {
  assert.equal(await resolver(source(null), {}, {}), null);
  assert.equal(await resolver(source([]), {}, {}), null);
  assert.deepEqual(
    await resolver(source([
      { file: "https://example.org/model.glb" },
      { file: "/other/model.glb" },
      { title: "No file" }
    ]), {}, {}),
    [null, null, null]
  );
});

test("reports missing files and paths escaping the model directory", async () => {
  const context = { nodeModel: { findOne: async () => null } };
  await assert.rejects(
    resolver(source([{ file: "../glb/missing.glb" }]), {}, context),
    /GLB model not found/
  );
  await assert.rejects(
    resolver(source([{ file: "/glb/../other.glb" }]), {}, context),
    /must stay within content\/glb/
  );
});
