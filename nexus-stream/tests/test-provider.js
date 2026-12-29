const assert = require("node:assert/strict");
const { getStreams } = require("../providers/nexus-stream.js");

(async () => {
  const known = [
    ["10378", "Big Buck Bunny"],
    ["45745", "Sintel"],
    ["9761", "Elephants Dream"],
    ["133701", "Tears of Steel"]
  ];

  for (const [id, title] of known) {
    const streams = await getStreams(id, "movie", null, null);
    assert.equal(streams.length, 1, title + " should produce one stream");
    assert.ok(streams[0].title.includes(title));
    assert.match(streams[0].url, /^https:\/\//);
    assert.equal(streams[0].name, "NEXUS STREAM");
  }

  assert.deepEqual(await getStreams("10378", "tv", 1, 1), []);
  assert.deepEqual(await getStreams("999999999", "movie", null, null), []);
  assert.deepEqual(await getStreams(null, "movie", null, null), []);
  console.log("PASS: 4 mapped movie IDs, HTTPS URLs, TV rejection, and unknown-ID handling.");
})();
