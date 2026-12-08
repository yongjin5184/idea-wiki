---
type: Meta
title: Idea Wiki
description: 서비스 아이디어와 조사·실험·결정을 기록하는 개인 지식 위키
timestamp: '2026-12-09T08:30:11+09:00'
---

# Idea Wiki

관심과 불편에서 출발한 서비스 아이디어를 조사하고 검증하는 개인 위키입니다. 아이디어의 원래 의도, 확인된 사실, 아직 검증하지 않은 가설을 구분해 기록합니다.

## 어디서 시작할까

| 목적 | 시작 페이지 |
|---|---|
| 전체 주제 찾기 | [카탈로그](index.md) |
| 첫 아이디어 읽기 | [자산 통합과 투자 학습 앱 구상](wiki/ideas/investment-dashboard.md) |
| 새 아이디어 기록하기 | [아이디어 템플릿](templates/idea.md) |
| 관리 규칙 확인하기 | [위키 규약](CLAUDE.md) |
| 변경 사항 확인하기 | [변경 기록](log.md) |
| 그림과 첨부 찾기 | [시각 자료](wiki/assets/README.md) |

## 저장소 구조

| 경로 | 내용 |
|---|---|
| `wiki/ideas/` | 아이디어별 목표·범위·가설·다음 행동 |
| `wiki/research/` | 시장·경쟁 서비스·사용자 요구·규제 조사 |
| `wiki/concepts/` | 아이디어 사이에서 재사용할 개념 |
| `wiki/experiments/` | 검증 계획과 관찰 결과 |
| `wiki/decisions/` | 선택한 방향과 근거 |
| `wiki/assets/` | HTML·이미지와 첨부 목록 |
| `raw/` | 저장이 허용된 원본 스냅샷 |
| `templates/` | 새 문서를 작성할 때 사용할 양식 |

## 읽고 갱신하는 방법

`interview-wiki`의 README → 카탈로그 → 주제별 본문 구조, 문서 메타데이터, 변경 기록, 상대 링크 규칙을 이어받았습니다. 면접 자료와 회사별 기록은 포함하지 않습니다. `timestamp`는 문서 수정 시각이며 자료의 사실 확인 시점과 구분합니다.

2026년 12월 9일 사용자 요청에 따라 공개 저장소와 GitHub Pages로 운영합니다.

- [웹에서 위키 보기](https://yongjin5184.github.io/idea-wiki/)
- [투자 앱 사업계획서](https://yongjin5184.github.io/idea-wiki/wiki/decisions/investment-app-business-plan.html)
- [1단계 화면 시안](https://yongjin5184.github.io/idea-wiki/wiki/assets/investment-app-screens/index.html)

`main`에 푸시하면 `Deploy Idea Wiki` 작업이 정적 HTML을 빌드하고 배포합니다. GitHub Actions에서 수동 실행할 수도 있습니다. 배포 완료 후 위 URL에 변경 내용이 반영되며 로컬 서버는 필요하지 않습니다.

로컬 빌드에는 Python 3.12 이상과 `markdown`, `pyyaml`이 필요합니다.

```sh
python -m pip install markdown pyyaml
python .github/scripts/build_site.py --base /idea-wiki --out _site
node .github/scripts/eli5-snapshots.cjs check
```
