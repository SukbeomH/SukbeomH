import { badgeUrl } from "../lib/urls.js";

export default function stack({ stack }) {
  const list = (items) => items.map((c) => `- **${c.title}** — ${c.text}`).join("\n");
  const additional = stack.additional?.length ? ["### 별도 개발 경험", list(stack.additional)] : [];
  const groups = stack.groups.map((g) =>
    [`### ${g.title}`, g.badges.map((b) => `![${b.label}](${badgeUrl(b)})`).join("\n")].join("\n\n"),
  );
  return ["## 🛠 What I build", "### 업무 경험", list(stack.capabilities ?? []), ...additional, ...groups].filter(Boolean).join("\n\n");
}
