---
type: Meta
title: Idea Wiki 스키마
description: 아이디어 위키의 구조와 작성·갱신 규약
timestamp: '2026-12-09T08:30:11+09:00'
---

# Idea Wiki 스키마

## 1. 관할 범위

개인 서비스 아이디어, 시장과 사용자 문제 조사, 실험 결과, 제품 방향 결정을 관리한다. 사용자의 확정한 요구사항과 제안·가설·미결정을 구분한다. 새 정보가 들어오면 기존 문서를 먼저 찾아 중복 생성을 피한다.

## 2. 세 계층

| 계층 | 경로 | 규칙 |
|---|---|---|
| 원본 | `raw/` | 이용·보관 권한을 확인한 자료만 저장. 생성 후 원본 수정·삭제 금지 |
| 지식 | `wiki/` | 핵심 요약과 출처 링크. 원문 전체 복제 지양 |
| 규약 | `CLAUDE.md` | 위키 운영의 정본. 사용자 지시를 우선 |

## 3. 메타데이터

`index.md`, `log.md`를 제외한 모든 Markdown 문서는 `type`, `title`, `description`, `timestamp`를 가진 YAML frontmatter를 쓴다. `timestamp`는 ISO 8601 KST 수정 시각이다. `tags`는 소문자 영어를 권장한다.

타입은 `Idea`, `Research`, `Concept`, `Experiment`, `Decision`, `Raw Source`, `Meta`를 사용한다. 아이디어의 `status`는 `exploring`, `validating`, `building`, `paused`, `archived` 중 하나다. 상태는 사용자 의사 또는 확인 가능한 진행 상황에 따라 갱신한다.

아이디어 제목은 한국어로, 파일명은 영어 kebab-case로 쓴다. 새 문서는 [템플릿](templates/idea.md)을 참고한다.

## 4. 문서 배치

| 경로 | 타입과 용도 |
|---|---|
| `wiki/ideas/` | Idea — 아이디어 하나당 한 페이지 |
| `wiki/research/` | Research — 경쟁 서비스·시장·사용자·규제 조사 |
| `wiki/concepts/` | Concept — 재사용할 개념 |
| `wiki/experiments/` | Experiment — 가설·실험 방법·관찰·해석 |
| `wiki/decisions/` | Decision — 결정·대안·근거·재검토 조건 |
| `wiki/assets/<slug>/` | HTML·이미지 보조 자료 |
| `raw/` | Raw Source — 불변 원본 |
| `templates/` | Meta — 작성 양식 |

## 5. 링크와 출처

내부 링크는 파일 기준 상대 경로를 사용한다. `[[wikilink]]`와 `/wiki/`로 시작하는 루트 절대 링크는 사용하지 않는다. 주제 본문과 관련 조사·실험을 상호 연결한다.

사실에는 출처와 필요한 경우 확인일을 남긴다. 관찰·사용자 주장·추론을 구분한다. 사용자 구상과 법률·계약상 가능 여부를 혼동하지 않는다. 외부 정본은 링크하고, 인용이나 재사용은 허용 범위를 확인한다.

## 6. 카탈로그와 변경 기록

- 문서를 생성·이동·삭제할 때 같은 작업에서 `index.md`를 갱신한다.
- 카탈로그는 `* [제목](상대경로) - description` 형식으로 쓴다.
- 모든 의미 있는 쓰기 작업은 `log.md`에 한 엔트리로 남긴다. 최신 날짜를 위에 배치한다.
- 액션 표기는 `Creation`, `Update`, `Capture`, `Query`, `Refile`, `Structure`를 사용한다.
- 한 논리적 변경은 하나의 커밋으로 묶는다. 사용자의 저장·커밋·게시 요청 범위에서 실행한다.
- `index.md`, `log.md`의 union merge 이후 중복이나 날짜 순서를 확인한다.

## 7. 시각 자료와 빌드

HTML·이미지를 추가하거나 이동하면 `wiki/assets/README.md`도 갱신한다. HTML 장면을 PNG로 제공할 경우 `wiki/assets/snapshots.json`에 등록하고, 원본 변경 시 PNG를 재생성한 뒤 check를 통과시킨다.

```sh
node .github/scripts/eli5-snapshots.cjs render
node .github/scripts/eli5-snapshots.cjs check
```

Conductor에서 시각 자료를 제공할 때는 해당 출력 디렉터리만 loopback에서 서비스하고, 응답을 확인한 HTTP URL을 사용자에게 제공한다. 공개 배포는 별도 요청이 있을 때만 수행한다.

## 8. 개인정보와 공개 운영

2026년 12월 9일 사용자 요청에 따라 저장소와 GitHub Pages를 공개 운영한다. 커밋한 파일과 이력은 공개되므로 API 키, 계좌 인증정보, 불필요한 타인 개인정보, 회사 대외비를 저장하지 않는다. 도서·보고서·영상의 전체 원문은 사용 권한과 필요성을 확인하기 전 저장하지 않는다. 일반적인 제품 기획에 실제 잔고나 계좌번호를 포함하지 않는다.

## 9. 작성 원칙

한국어로 핵심을 먼저 설명한다. 아이디어는 문제·대상 사용자·핵심 기능·가설·검증 계획·미결정을 포함한다. 확인하지 않은 시장 규모나 성과를 사실로 작성하지 않는다. 원자료 관찰과 제품에 대한 해석을 구분하고, 확인되지 않은 제안을 사용자 결정으로 기록하지 않는다.
