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
    globalThis.fetch = async () => { throw new Error("offline"); };
  `);
  const run = (...args) => spawnSync(process.execPath, ["--import", "./offline.mjs", "src/cli.js", ...args],
    { cwd, encoding: "utf8" });
  const path = join(cwd, "README.md");
  const read = () => readFileSync(path, "utf8");
  const list = "- [\\[old\\] 글](https://example.org/2)\n- [글](https://example.org/1) <sub>2025-01-01</sub>";
  writeFileSync(path, `old intro\n\n## 📝 Blog\n\n${list}\n\n## old footer\n`);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr.match(/RSS: offline/g)?.length, 4);
  assert.match(result.stderr, /Keeping previous blog list/);
  assert.ok(read().includes(`## 📝 Blog\n\n${list}\n\n<sub>`));
  assert.doesNotMatch(read(), /old intro|old footer/);
  assert.equal(run("--check").status, 0);
  assert.equal(run("--feed-file", "missing.xml").status, 1);
  assert.equal(run("--no-feed").status, 0);
  const withoutBlog = read();
  assert.doesNotMatch(withoutBlog, /## 📝 Blog/);
  assert.equal(run().status, 1);
  assert.equal(read(), withoutBlog);
});
