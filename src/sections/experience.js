const role = (r) => `- **${r.period}** · ${r.org} · ${r.title}${r.team ? ` (${r.team})` : ""}`;
const entry = (e) => `- **${e.period}** · ${e.text}`;

export function education({ experience }) {
  const { certifications, education } = experience;
  const count = certifications.courses.length;
  return [
    "## 🎓 교육·수료",
    `**${certifications.provider}** · ${count}개 과정 수료 · ${certifications.period}`,
    `<details>\n<summary>수료증 ${count}개 보기</summary>\n\n${certifications.courses.map(entry).join("\n")}\n\n</details>`,
    "### 교육 이력",
    education.map(entry).join("\n"),
  ].join("\n\n");
}

export default function experience({ experience, profile }) {
  const more = profile.contact.linkedin ? `<sub>상세 경력은 [LinkedIn](${profile.contact.linkedin})</sub>` : null;
  return [
    "## 💼 Career",
    experience.roles.map(role).join("\n"),
    more,
  ]
    .filter(Boolean)
    .join("\n\n");
}
