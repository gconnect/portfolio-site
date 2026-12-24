import assert from "node:assert/strict";
import test from "node:test";
import { articleHref, getArticleNeighbors, shareArticle } from "../src/lib/blog-reading.ts";

const posts = [
    { id: "new", slug: "newest", title: "Newest" },
    { id: "middle", slug: "middle", title: "Middle" },
    { id: "old", title: "Oldest" },
];
const data = { title: "Middle", url: "https://example.test/blog/middle" };

test("neighbors respect the published API order and boundaries", () => {
    assert.deepEqual(getArticleNeighbors(posts, "newest"), { post: posts[0], previous: null, next: posts[1] });
    assert.deepEqual(getArticleNeighbors(posts, "middle"), { post: posts[1], previous: posts[0], next: posts[2] });
    assert.deepEqual(getArticleNeighbors(posts, "old"), { post: posts[2], previous: posts[1], next: null });
    assert.deepEqual(getArticleNeighbors([posts[0]], "new"), { post: posts[0], previous: null, next: null });
    assert.deepEqual(getArticleNeighbors(posts, "missing"), { post: null, previous: null, next: null });
    assert.deepEqual(getArticleNeighbors([], "missing"), { post: null, previous: null, next: null });
    assert.equal(articleHref(posts[0]), "/blog/newest");
    assert.equal(articleHref(posts[2]), "/blog/old");
    assert.equal(articleHref({ id: "with space" }), "/blog/with%20space");
});

test("native share uses title and URL without copying", async () => {
    let shared = null;
    const result = await shareArticle({
        share: async (value) => { shared = value; },
        clipboard: { writeText: async () => assert.fail("should not copy") },
    }, data);
    assert.equal(result, "shared");
    assert.deepEqual(shared, data);
});

test("closing a native share sheet does not copy", async () => {
    assert.equal(await shareArticle({
        share: async () => { throw new DOMException("cancelled", "AbortError"); },
        clipboard: { writeText: async () => assert.fail("should not copy") },
    }, data), "cancelled");
});

test("unsupported or failed native share copies the article URL", async () => {
    let copied = "";
    const clipboard = { writeText: async (value) => { copied = value; } };
    assert.equal(await shareArticle({ clipboard }, data), "copied");
    assert.equal(copied, data.url);
    assert.equal(await shareArticle({
        share: async () => { throw new Error("unsupported"); },
        clipboard,
    }, data), "copied");
});

test("missing or denied clipboard offers manual copying", async () => {
    assert.equal(await shareArticle({}, data), "manual");
    assert.equal(await shareArticle({
        clipboard: { writeText: async () => { throw new Error("denied"); } },
    }, data), "manual");
});
