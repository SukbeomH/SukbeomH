import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("RSS 장애 시 기존 글만 재사용하고, 기존 목록도 없으면 파일을 보존한다", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "profile-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const path of ["src", "config", "content", "package.json"]) {
    cpSync(new URL(`../${path}`, import.meta.url), join(cwd, path), { recursive: true });
  }
  writeFileSync(join(cwd, "offline.mjs"), `
    import timers from "node:timers/promises";
    import { syncBuiltinESMExports } from "node:module";
    timers.setTimeout = async () => {};
    syncBuiltinESMExports();
    globalThis.fetch = async () => { throw new TypeError("fetch failed", { cause: { code: "UND_ERR_CONNECT_TIMEOUT" } }); };
  `);
  const summary = join(cwd, "summary.md");
  const curl = (script) => writeFileSync(join(cwd, "curl"), "#!/bin/sh\n" + script, { mode: 0o755 });
  curl("exit 28");
  const env = { ...process.env, PATH: cwd, GITHUB_STEP_SUMMARY: summary };
  const run = (...args) => spawnSync(process.execPath, ["--import", "./offline.mjs", "src/cli.js", ...args],
    { cwd, env, encoding: "utf8" });
  const path = join(cwd, "README.md");
  const read = () => readFileSync(path, "utf8");
  const list = "- [\\[old\\] 글](https://example.org/2)\n- [글](https://example.org/1) <sub>2025-01-01</sub>";
  writeFileSync(path, `old intro\n\n## 📝 Blog\n\n${list}\n\n## old footer\n`);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr.match(/fetch [1-4]\/4 \d+ms UND_ERR_CONNECT_TIMEOUT/g)?.length, 4);
  assert.match(result.stderr, /curl 1\/1 \d+ms CURL_28/);
  const report = () => readFileSync(summary, "utf8");
  assert.match(report(), /기존 2개 유지/);
  assert.match(report(), /총 5회/);
  assert.match(report(), /UND_ERR_CONNECT_TIMEOUT/);
  assert.match(report(), /CURL_28/);
  assert.match(result.stderr, /Keeping previous blog list/);
  assert.ok(read().includes(`## 📝 Blog\n\n${list}\n\n<sub>`));
  assert.doesNotMatch(read(), /old intro|old footer/);
  assert.equal(run("--check").status, 0);
  assert.equal(run("--feed-file", "missing.xml").status, 1);
  writeFileSync(join(cwd, "empty.xml"), "<rss/>");
  assert.equal(run("--feed-file", "empty.xml").status, 1);
  assert.ok(read().includes(list));
  curl("printf '<rss/>\\n200'");
  assert.match(run().stderr, /EMPTY_FEED/);
  assert.ok(read().includes(list));
  const item = "<item><title>new</title><link>https://example.org/3</link></item>";
  curl(`printf '${item}\\n503'`);
  assert.match(run().stderr, /HTTP_503/);
  assert.ok(read().includes(list));
  curl(`printf '${item}\\n200'`);
  assert.equal(run().status, 0);
  assert.ok(read().includes("[new](https://example.org/3)"));
  assert.ok(!read().includes(list));
  assert.match(report(), /curl 성공/);
  curl("exit 28");
  assert.equal(run("--no-feed").status, 0);
  const withoutBlog = read();
  assert.doesNotMatch(withoutBlog, /## 📝 Blog/);
  assert.equal(run().status, 1);
  assert.equal(read(), withoutBlog);
  assert.match(report(), /README 생성 — ❌ 실패/);
});
