<!-- 자동 생성 파일입니다. 직접 수정하지 말고 content/ 를 고친 뒤 `npm run build` 하세요. -->

![SukbeomH](https://capsule-render.vercel.app/api?type=rounded&height=150&color=timeGradient&text=SukbeomH&section=header&reversal=false&desc=Cloud%20%C2%B7%20Platform%20%C2%B7%20AI%20%C2%B7%20Agent%20Engineer&fontAlignY=45&descAlignY=80&descSize=20)

## 안녕하세요, 홍석범입니다 👋

**SK AX**에서 Kubernetes 기반 AI 플랫폼과 서비스를 개발합니다. GPU 할당을 제어하는 도구와 LLM 게이트웨이를 구축했고, 지금은 **AI 에이전트 평가 데이터**를 관리하고 배포 전 검증을 자동화합니다.

개인 프로젝트로는 코딩 에이전트에 작업을 나눠 맡기는 도구와, 여러 커밋에 흩어진 문제 해결 과정을 추적하는 도구를 만듭니다.

📫 [Email](mailto:brent93.dev@gmail.com) · [LinkedIn](https://www.linkedin.com/in/sukbeomh) · [Blog](https://veritasgarage.tistory.com)

## ⭐ Selected Projects

- [**Acta-Ergo-Sum**](https://github.com/SukbeomH/Acta-Ergo-Sum) — GitHub 커밋과 PR을 연결해 하나의 문제를 어떻게 해결했는지 추적하는 CLI입니다. Codex가 초안에 인용한 근거를 실제 변경과 대조하고, PR과 테스트 기록을 바탕으로 [검토할 사례의 우선순위](https://github.com/SukbeomH/Acta-Ergo-Sum/commit/5fce974d1aa47549adf76e8a86460ee38a5b3f49)를 제안합니다. <sub>`Python` `SQLite` `Codex`</sub>
- [**HExoskeleton**](https://github.com/SukbeomH/HExoskeleton) — 하나의 Claude Code 세션에서 주제별 작업을 분배하고 Codex의 승인 요청을 처리하는 플러그인입니다. 세션 재개가 거절되면 [요청을 보관했다가 다음 실행에 전달합니다](https://github.com/SukbeomH/HExoskeleton/pull/203). <sub>`Python` `Bash` `Claude Code` `Codex`</sub>
- [**RAG-Bench**](https://github.com/SukbeomH/RAG-Bench) — 한국어 PDF 파서를 비교하고 RAG 검색 전략 60개 조합을 평가하는 도구입니다. 파싱과 정규화를 분리해 서식 규칙이 바뀌어도 [기존 파싱 결과를 재평가](https://github.com/SukbeomH/RAG-Bench/commit/cb0e9d9b7fdebd74e5a7fad03ca74a1ea6b45c7e)할 수 있습니다. <sub>`LangGraph` `RAGAS` `Kubernetes`</sub>
- [**kakao-cli**](https://github.com/SukbeomH/kakao-cli) — 가상 머신에서 Android 카카오톡을 제어하는 CLI와 웹 콘솔입니다. VPN 경로의 MTU 차이에 맞춰 TCP 세그먼트 크기를 조정했습니다. [테스트 VM에서 7~12초 후 시간 초과가 나던 HTTPS 요청이 약 0.6초 만에 응답했습니다](https://github.com/SukbeomH/kakao-cli/pull/5). <sub>`Python` `ADB` `Linux` `Tailscale`</sub>

---

## 🛠 What I build

### 업무 경험

- **Kubernetes 플랫폼** — 워크로드 생성 요청이 들어올 때 GPU 할당량을 검사하는 Admission Webhook을 Go로 개발했습니다. Helm 배포 설정과 통합 테스트를 구성하고, LiteLLM 게이트웨이를 운영 환경에 배포했습니다.
- **다국어 문서 검색** — 검색어와 문서의 언어가 다를 때만 LLM으로 검색어를 번역하도록 구현했습니다. 번역 요청이 실패하거나 결과가 비어 있으면 원래 검색어로 검색을 이어갑니다.
- **검색 품질 평가** — LLM이 판정한 문서 관련성을 바탕으로 MRR, NDCG@K, Precision@K를 계산하고 조회하는 API와 CLI를 개발했습니다. 검토자가 개별 판정에 등급과 의견을 남길 수 있게 했습니다.
- **AI 에이전트 평가** — 평가 데이터를 기준일에 따라 분리하고 제외 대상 자료가 평가에 섞이지 않도록 검사했습니다. 검토자가 각 항목을 확인하고 승인하는 절차도 구현했습니다.
- **배포 검증** — Playwright 테스트를 오프라인에서 실행할 수 있도록 구성하고, PR에 명시한 동작을 배포 전에 확인하는 절차를 자동화했습니다.

### 별도 개발 경험

- **병렬 작업 실패 처리** — 작업이 실패하면 대기 중인 작업을 취소하고 실행 중인 작업이 끝난 뒤 호출자에게 예외를 전달하도록 구현했습니다. 대기 작업 취소와 워커 비정상 종료를 다루는 테스트를 추가했습니다.
- **AI 평가 근거 검증** — 인용문이 원문과 정확히 일치하는지 검사하고, 평가 모델이 인용 전후의 맥락까지 확인할 수 있도록 입력 범위를 넓혔습니다.

### ⚡ Primary

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Go](https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Helm](https://img.shields.io/badge/Helm-0F1689?style=for-the-badge&logo=helm&logoColor=white)

### 🤖 AI / Data

![LangGraph](https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langgraph&logoColor=white)
![Qdrant](https://img.shields.io/badge/Qdrant-DC244C?style=for-the-badge&logo=qdrant&logoColor=white)
![OpenSearch](https://img.shields.io/badge/OpenSearch-005EB8?style=for-the-badge&logo=opensearch&logoColor=white)
![LiteLLM](https://img.shields.io/badge/LiteLLM-6366F1?style=for-the-badge&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

---

## 💼 Career

- **2025.01 ~ 현재** · SK AX · 클라우드 플랫폼 · AI 서비스 개발
- **2022.07 ~ 2023.12** · (주) ACGR · Backend Developer

<sub>상세 경력은 [LinkedIn](https://www.linkedin.com/in/sukbeomh)</sub>

---

## 🎓 교육·수료

**OpenAI PartnerU** · 9개 과정 수료 · 2026.11

<details>
<summary>수료증 9개 보기</summary>

- **2026.11.05** · [OpenAI Cyber Deployment Practitioner](assets/certificates/OpenAI%20Cyber%20Deployment%20Practitioner.pdf) 수료
- **2026.11.04** · [OpenAI Foundational Knowledge](assets/certificates/OpenAI%20Foundational%20Knowledge.pdf) 수료
- **2026.11.04** · [OpenAI Technical Practitioner](assets/certificates/OpenAI%20Technical%20Practitioner.pdf) 수료
- **2026.11.04** · [OpenAI Consultative Solutions Practitioner](assets/certificates/OpenAI%20Consultative%20Solutions%20Practitioner.pdf) 수료
- **2026.11.04** · [ChatGPT Solutions Practitioner](assets/certificates/ChatGPT%20Solutions%20Practitioner.pdf) 수료
- **2026.11.04** · [ChatGPT Deployment Practitioner](assets/certificates/ChatGPT%20Deployment%20Practitioner.pdf) 수료
- **2026.11.04** · [Codex Solutions Practitioner](assets/certificates/Codex%20Solutions%20Practitioner.pdf) 수료
- **2026.11.04** · [API Deployment Practitioner](assets/certificates/API%20Deployment%20Practitioner.pdf) 수료
- **2026.11.04** · [OpenAI Cyber Solutions Practitioner](assets/certificates/OpenAI%20Cyber%20Solutions%20Practitioner.pdf) 수료

</details>

### 교육 이력

- **2024** · 우리FIS 아카데미 AI 엔지니어링 3기 수료 — 최종 프로젝트 **우대리**(RAG 대직원 챗봇, Django·OpenSearch·Airflow) 최종 우승
- **2022.03 ~ 2022.07** · 코드캠프 백엔드 과정 수료 → 온클(Onkul) 기업협업
- **2021.04 ~ 2021.12** · 언리얼 XR 개발자 과정 수료 (과기정통부 메디치센터)
- **2014.03 ~ 2020.08** · 중앙대학교 심리학과 졸업

---

## 🧪 Projects & Interests

### 🤖 AI · Agents — 분석과 지식 수집 도구

- [**bok-economic-analyst**](https://github.com/SukbeomH/bok-economic-analyst) — PDF RAG·웹 검색·KOSIS 통계를 결합한 멀티 에이전트 경제 분석 도구. 근거와 출처를 수집하고 분석 결과를 차트로 시각화합니다. <sub>`LangGraph` `FAISS` `Streamlit`</sub>
- [**chat-ui**](https://github.com/SukbeomH/chat-ui) <sub>fork of [huggingface/chat-ui](https://github.com/huggingface/chat-ui)</sub> — HuggingChat 기반 한국어 채팅 UI. 보안 프록시 검증, 멀티모달 첨부, 대화·디버그 데이터 내보내기를 확장했습니다. <sub>`SvelteKit` `TypeScript`</sub>

### 🖨️ Hardware · Firmware — 손에 잡히는 하드웨어

- [**klipperized-LLL-plus-buffer**](https://github.com/SukbeomH/klipperized-LLL-plus-buffer) — Mellow/Fly LLL Plus 필라멘트 버퍼를 Klipper에서 구동하는 플러그인. 압출기 동기화와 홀센서 피드백으로 버퍼 위치를 제어합니다. <sub>`Klipper` `Python` `STM32`</sub>
- [**bdwidth**](https://github.com/SukbeomH/bdwidth) <sub>fork of [markniu/bdwidth](https://github.com/markniu/bdwidth)</sub> — 필라멘트 폭·이동 센서의 Klipper 연동 포크. USB 데이터 검증과 이상치 필터링을 강화하고 센서 진단 기능을 추가했습니다. <sub>`Klipper` `Python`</sub>
- [**CxChanger**](https://github.com/SukbeomH/CxChanger) <sub>fork of [cx330-TXY/CxChanger](https://github.com/cx330-TXY/CxChanger)</sub> — 저비용 예열식 다중 핫엔드 툴체인저 프로젝트. 문서와 Klipper 설정을 번역하고 한·영 용어를 정리했습니다. <sub>`Klipper` `OrcaSlicer`</sub>

### 🔒 Private work — 이름 없이 분야만

- **📈 자동매매 · 퀀트** — 자동매매 시스템에서 주문 결과를 확인할 수 없을 때 후속 주문을 차단합니다.
- **🧠 에이전트 인프라** — 여러 코딩 에이전트의 작업 지침과 스킬을 동기화하고 구현과 리뷰를 분리합니다.
- **🏠 홈랩 · 자동화** — Proxmox 홈랩의 상태 점검·자원 관리·원격 접근을 자동화하고 Home Assistant를 연동합니다.

---

## 📝 Blog

- [\[EKS\] status.Phase: Invalid value: "Active": may only be 'Terminating' if `deletionTimestamp` is not empty](https://veritasgarage.tistory.com/286) <sub>2025-05-07</sub>
- [\[K8s\] 기계는 죽지 않는다, 다만 다시 뜰 뿐](https://veritasgarage.tistory.com/285) <sub>2025-04-22</sub>
- [\[K8s\] 개요, 키워드, 총정리](https://veritasgarage.tistory.com/284) <sub>2025-04-22</sub>
- [RSS 피드를 사용하여 Github 프론트 페이지 자동 업데이트](https://veritasgarage.tistory.com/283) <sub>2024-10-17</sub>
- [\[ML\] 통계 기초 :: 추론 통계](https://veritasgarage.tistory.com/282) <sub>2024-09-09</sub>

<sub>[더 보기 →](https://veritasgarage.tistory.com)</sub>
