# Maintaining

GitHub 프로필 README(`README.md`)는 **생성물**입니다. 직접 고치지 말고 아래 파일을 수정하세요.

## 구조

```
content/            사람이 편집하는 내용 (JSON)
  profile.json        이름·역할·소개·현재 관심사·연락처
  stack.json          What I build 업무 경험(capabilities), 별도 개발 경험(additional), 기술 스택 배지 그룹
  experience.json     경력(roles), 수료증(certifications), 교육 이력(education). 업무 내용은 싣지 않는다
  projects.json       대표 프로젝트(selected), 기타 공개 프로젝트(featured), 비공개 작업(private), interests
config/site.json    섹션 순서("---" = 구분선): header → intro → selectedProjects → stack → experience → education → projects → blog, 블로그 RSS, 배너 스타일
src/
  cli.js              진입점 (build / --dry-run / --check / --feed-file / --no-feed)
  render.js           섹션 조립
  sections/*.js       섹션별 순수 함수 (ctx) => markdown
  lib/                rss 파서, URL 빌더, 이스케이프, content 로더
test/               node:test (외부 의존성 없음)
```

## 명령

| 명령 | 설명 |
| --- | --- |
| `npm test` | 단위·렌더 테스트 |
| `npm run preview` | 네트워크로 피드를 받아 stdout에 미리보기 |
| `node src/cli.js --dry-run --no-feed` | 오프라인 미리보기 |
| `npm run build` | `README.md` 갱신 |
| `npm run check` | README가 최신인지 확인 (다르면 exit 1) |

## 자동화

`.github/workflows/update-readme.yml` 이 매일 06:00 KST, 그리고 `content/`·`config/`·`src/` 변경 push 시
테스트 → 빌드 → 변경분 커밋을 수행합니다.

- Node.js로 RSS 조회가 실패하면 1초, 2초, 4초를 기다린 뒤 각각 재시도합니다.
- 네 번 모두 실패하면 시스템의 `curl`로 HTTPS 조회를 한 번 더 시도합니다. 연결 제한은 20초, 전체 제한은 30초입니다.
- `curl`이 없거나 유효한 글을 받지 못하면 기존 블로그 목록을 유지하고 다른 섹션을 갱신합니다. 기존 목록도 없으면 파일을 덮어쓰지 않고 실패합니다. 명시적으로 지정한 `--feed-file`에 유효한 글이 없으면 즉시 실패합니다.
- 빌드 로그에는 호스트, 요청 방식, 시도 번호, 소요 시간과 결과 코드를 기록합니다. GitHub Actions 실행 요약에서 요청별 결과와 기존 목록 유지 여부를 확인할 수 있습니다. `CURL_28`은 curl 시간 초과, `EMPTY_FEED`는 유효한 글이 없는 응답입니다.

## 섹션 추가

`experience`는 경력과 LinkedIn 링크를, `education`은 수료 요약·PDF 링크·교육 이력을 표시합니다.
`selectedProjects`는 소개 바로 뒤에 대표 프로젝트를 표시하고, `projects`는 나머지 작업을 표시합니다.

1. `src/sections/<name>.js` 에 `export default (ctx) => string` 작성 (빈 문자열이면 생략)
2. `src/sections/index.js` 레지스트리에 등록
3. `config/site.json` 의 `sections` 에 추가
