import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { existsSync } from "node:fs";
import { loadContent } from "../src/lib/load.js";
import { render, BANNER } from "../src/render.js";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const posts = [{ title: "[t] <x>", link: "https://example.com/1", date: "2026-01-01" }];

test("실제 content/ 로 렌더링: 모든 섹션이 나오고 구분선이 겹치지 않는다", () => {
  const md = render({ ...loadContent(ROOT), posts });
  assert.ok(md.startsWith(BANNER));
  for (const h of ["## ⭐ Selected Projects", "## 🛠 What I build", "## 💼 Career", "## 🎓 교육·수료", "## 🧪 Projects & Interests", "## 📝 Blog"]) assert.ok(md.includes(h), h);
  assert.ok(md.includes("[\\[t\\] &lt;x&gt;](https://example.com/1)"));
  assert.ok(!/---\n\n---/.test(md));
  assert.ok(md.endsWith("\n") && !md.endsWith("\n\n"));
});

test("대표 프로젝트는 소개와 기술 스택 사이에 한 번씩 표시된다", () => {
  const content = loadContent(ROOT);
  const md = render({ ...content, posts });
  const start = md.indexOf("## ⭐ Selected Projects");
  const end = md.indexOf("## 🛠 What I build");
  assert.ok(md.indexOf(`## ${content.profile.intro.greeting}`) < start);
  assert.ok(start < end);
  for (const project of content.projects.selected) {
    const link = `[**${project.name}**](${project.url})`;
    assert.ok(md.slice(start, end).includes(link), project.name);
    assert.equal(md.split(link).length - 1, 1, project.name);
  }
  for (const group of content.projects.featured) {
    for (const project of group.items) {
      assert.ok(md.slice(md.indexOf("## 🧪 Projects & Interests")).includes(`[**${project.name}**](${project.url})`), project.name);
    }
  }
});

test("교육·수료는 경력과 분리되고 펼쳐진 요약에서 PDF 9개로 이어진다", () => {
  const md = render({ ...loadContent(ROOT), posts });
  const careerStart = md.indexOf("## 💼 Career");
  const educationStart = md.indexOf("## 🎓 교육·수료");
  assert.ok(careerStart < educationStart);
  const career = md.slice(careerStart, educationStart);
  const education = md.slice(educationStart, md.indexOf("## 🧪 Projects & Interests"));
  assert.ok(!career.includes("<details>") && !career.includes("수료"));
  const visibleSummary = education.slice(0, education.indexOf("<details>"));
  assert.ok(visibleSummary.includes("OpenAI PartnerU") && visibleSummary.includes("9개 과정 수료"));
  const paths = [...education.matchAll(/\]\((assets\/certificates\/[^)]+\.pdf)\)/g)].map((m) => m[1]);
  assert.equal(paths.length, 9);
  assert.equal(new Set(paths).size, 9);
  for (const path of paths) assert.ok(existsSync(join(ROOT, decodeURIComponent(path))), path);
  assert.ok(education.indexOf("### 교육 이력") > education.indexOf("</details>"));
  assert.equal(md.split("(주) ACGR").length - 1, 1);
});

test("글이 없으면 블로그 섹션과 그 앞 구분선이 사라진다", () => {
  const md = render({ ...loadContent(ROOT), posts: [] });
  assert.ok(!md.includes("## 📝 Blog"));
  assert.ok(!md.trimEnd().endsWith("---"));
});

test("알 수 없는 섹션은 에러", () => {
  const c = loadContent(ROOT);
  assert.throws(() => render({ ...c, site: { ...c.site, sections: ["nope"] }, posts }), /Unknown section/);
});
