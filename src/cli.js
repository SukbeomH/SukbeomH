import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { parseArgs } from "node:util";

import { loadContent } from "./lib/load.js";
import { loadFeed } from "./lib/rss.js";
import { previousBlogList } from "./sections/blog.js";
import { writeSummary } from "./lib/summary.js";
import { render } from "./render.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const README = join(ROOT, "README.md");

const { values: opts } = parseArgs({
  options: {
    "dry-run": { type: "boolean", default: false }, // stdout으로 출력만
    check: { type: "boolean", default: false }, // README가 최신이 아니면 exit 1
    "feed-file": { type: "string" }, // 네트워크 대신 로컬 RSS 파일
    "no-feed": { type: "boolean", default: false }, // 블로그 섹션 생략
  },
});

const report = { attempts: [], count: 0, preserved: false, success: false };

async function main() {
  const content = loadContent(ROOT);
  const current = existsSync(README) ? readFileSync(README, "utf8") : "";
  let posts = [];
  let previousList = "";
  if (!opts["no-feed"]) {
    const file = opts["feed-file"];
    try {
      posts = await loadFeed({
        url: content.site.blog.rss, file,
        onAttempt: (attempt) => report.attempts.push(attempt),
      });
      report.count = Math.min(posts.length, content.site.blog.maxPosts);
    } catch (err) {
      if (file) throw err;
      previousList = previousBlogList(current);
      if (!previousList) throw new Error(`RSS: ${err.message}. No previous blog list to keep.`);
      report.preserved = true;
      report.count = previousList.split("\n").length;
      console.warn(`RSS: ${err.message}. Keeping previous blog list.`);
    }
  }

  const readme = render({ ...content, posts, previousList });

  if (opts["dry-run"]) return void process.stdout.write(readme);

  if (opts.check) {
    if (current !== readme) {
      console.error("README.md is out of date. Run `npm run build`.");
      process.exitCode = 1;
    } else console.log("README.md is up to date.");
    return;
  }

  if (current === readme) return void console.log("README.md unchanged.");
  writeFileSync(README, readme, "utf8");
  const summary = previousList ? "blog list preserved" : `${report.count} posts`;
  console.log(`README.md written (${summary}).`);
}

try {
  await main();
  report.success = true;
} catch (err) {
  console.error(err.message ?? err);
  process.exitCode = 1;
} finally {
  if (!opts["dry-run"] && !opts.check) writeSummary(report);
}
