import { appendFileSync } from "node:fs";

export function writeSummary({ attempts, count, preserved, success }) {
  if (!process.env.GITHUB_STEP_SUMMARY || !attempts.length) return;
  const last = attempts.at(-1);
  const status = last.code === "OK" ? `✅ ${last.method} 성공` : "⚠️ 조회 실패";
  const list = preserved ? `기존 ${count}개 유지` : count ? `${count}개 조회 반영` : "기존 목록 없음";
  const lines = [
    "## README 갱신",
    "",
    `- README 생성 — ${success ? "✅ 성공" : "❌ 실패"}`,
    `- RSS — ${status} (총 ${attempts.length}회)`,
    `- 블로그 목록 — ${list}`,
    "",
    "| 순서 | 방식 | 소요 시간 | 결과 |",
    "| --- | --- | ---: | --- |",
    ...attempts.map(({ method, ms, code }, i) => `| ${i + 1} | ${method} | ${ms} ms | ${code} |`),
    "",
  ];
  try {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n"));
  } catch (err) {
    console.warn(`Cannot write job summary: ${err.code}`);
  }
}
