import test from "node:test";
import assert from "node:assert/strict";
import app, { createApp } from "../server.js";

test("exports the Express app for Vercel", () => {
  assert.equal(typeof app, "function");
});

async function withServer(handler) {
  const server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  try {
    await handler(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("serves the site, attached portrait, and client assets", async () => {
  await withServer(async (base) => {
    const page = await fetch(base);
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.match(html, /LAUNCH FIREWORKS 🎆/);
    assert.match(html, /images\/newyear\.png/);
    assert.match(html, /id="days"/);
    assert.match(html, /id="greeting-card"/);
    assert.match(html, /id="share-whatsapp"/);
    assert.deepEqual([...html.matchAll(/<form\b[^>]*id="([^"]+)"/g)].map((match) => match[1]), ["wish-form"]);
    const sectionIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
    for (const [, target] of html.matchAll(/\bhref="#([^"]+)"/g)) {
      assert.ok(sectionIds.has(target), `Missing navigation target: ${target}`);
    }
    assert.equal((await fetch(`${base}/images/newyear.png`)).status, 200);
    assert.equal((await fetch(`${base}/images/profile.png`)).status, 200);
    assert.equal((await fetch(`${base}/app.js`)).status, 200);
    assert.equal((await fetch(`${base}/styles.css`)).status, 200);
  });
});

test("does not expose the removed email submission endpoint", async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/messages`, { method: "POST" });
    assert.equal(response.status, 404);
  });
});
