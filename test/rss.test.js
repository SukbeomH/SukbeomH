import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseRss, isoDate, loadFeed } from "../src/lib/rss.js";

const xml = readFileSync(new URL("./fixtures/feed.xml", import.meta.url), "utf8");

test("parseRss: 이중 인코딩·CDATA를 풀고 링크 없는 항목은 버린다", () => {
  const items = parseRss(xml);
  assert.deepEqual(items, [
    { title: `[EKS] status.Phase: Invalid value: "Active": may only be 'Terminating'`, link: "https://example.tistory.com/3", date: "2025-05-07" },
    { title: "CDATA <제목> & 기호", link: "https://example.tistory.com/2", date: "2025-04-22" },
    { title: "날짜 없는 글", link: "https://example.tistory.com/1", date: null },
  ]);
});

test("isoDate: 피드 시간대 기준 날짜를 유지한다", () => {
  assert.equal(isoDate("Wed, 7 May 2025 00:30:00 +0900"), "2025-05-07");
  assert.equal(isoDate("Tue, 06 May 2025 23:30:00 -0500"), "2025-05-06");
  assert.equal(isoDate("garbage"), null);
});

test("loadFeed: 네트워크 오류, HTTP 오류, 빈 피드 후 마지막 재시도에서 복구한다", async (t) => {
  const delays = [];
  const codes = [];
  let attempts = 0;
  t.mock.method(globalThis, "fetch", async () => {
    attempts++;
    if (attempts === 1) throw new Error("fetch failed");
    if (attempts === 2) return new Response("", { status: 503 });
    if (attempts === 3) return new Response("<rss/>");
    return new Response(xml);
  });
  const posts = await loadFeed({
    url: "https://example.org/rss",
    wait: (ms) => delays.push(ms),
    onAttempt: ({ code }) => codes.push(code),
  });
  assert.deepEqual(codes, ["Error", "HTTP_503", "EMPTY_FEED", "OK"]);
  assert.deepEqual(delays, [1000, 2000, 4000]);
  assert.equal(attempts, 4);
  assert.deepEqual(posts, parseRss(xml));
});
