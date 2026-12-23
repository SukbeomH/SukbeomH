import { escapeLinkText } from "../lib/escape.js";

const heading = "## 📝 Blog";

export function previousBlogList(markdown) {
  const lines = markdown.split(/\r?\n/);
  const start = lines.indexOf(heading);
  if (start < 0) return "";
  const list = [];
  for (const line of lines.slice(start + 1)) {
    if (!line && !list.length) continue;
    if (!line.startsWith("- [")) break;
    list.push(line);
  }
  return list.join("\n");
}

export default function blog({ site, posts, previousList }) {
  const list = previousList || posts
    .slice(0, site.blog.maxPosts)
    .map((p) => `- [${escapeLinkText(p.title)}](${p.link})${p.date ? ` <sub>${p.date}</sub>` : ""}`)
    .join("\n");
  if (!list) return "";
  return `${heading}\n\n${list}\n\n<sub>[더 보기 →](${site.blog.home})</sub>`;
}
