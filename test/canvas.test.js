const ampify = require("../");

describe("canvas", () => {
  test("does not render canvas element", async () => {
    const processed = await ampify('<canvas id="head-shot-canvas" width="160" height="160"></canvas>', {});
    expect(processed).toEqual(expect.not.stringContaining("<canvas"));
  });
});
