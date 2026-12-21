---
type: Experiment
title: 자리봄 임시 작업 · 버스정류장 추가 후 이전 기본 지도 재노출
description: 신당역 재현 순서, 지도 패널과 이전 답변의 표시 로직, 회귀 테스트 및 수정 후 임시 문서 삭제 절차
timestamp: '2026-12-21T11:52:53+09:00'
tags: [jaribom, map, regression, handoff]
---

# 자리봄 임시 작업 · 버스정류장 추가 후 이전 기본 지도 재노출

**미해결 · 2026년 12월 21일 재현 완료.** 네이버 지도 패널에서 신당역에 버스정류장을 추가하면 첫 답변에 기본 지도와 ‘네이버 지도에서 보기’ 버튼이 다시 나타난다. 다음 작업자는 자리봄 앱에서 이 중복 표시를 수정하고 검증한 뒤 이 임시 문서를 삭제한다.

[자리봄 앱 저장소](https://github.com/yongjin5184/jaribom) · [기준 커밋 bef84ef](https://github.com/yongjin5184/jaribom/commit/bef84eff74d5d1ff4fe7ed084cb0a764e86d1c20) · [지도 이용 동의와 표시 기준](../research/commercial-district-transit-map.md#map-consent) · [개발 인수인계 24절](../decisions/commercial-district-chat-handoff.md#24)

## 재현과 관찰

1. [운영 화면](https://jaribom-two.vercel.app/)에서 네이버 지도 이용에 동의한 상태로 새 대화를 시작한다.
2. **“신당역 주변의 상권을 보여줘”**라고 입력한다. “신당역 중심으로 지도를 확대했어요.”라는 답변과 네이버 지도 패널이 열린다. 이때 첫 답변 안의 기본 지도와 버튼은 숨겨져 있다.
3. 첫 답변의 **‘버스정류장 추가’ 버튼**을 누른다. 첫 답변으로 스크롤해 지도와 버튼이 다시 보이는지 확인한다. 최신 답변만 보면 놓치기 쉽다.

사용자 첨부 화면과 같은 현상을 로컬에서 재현했다. 첫 질문의 Gemini 응답만 신당역 중심 이동 명령으로 고정하고 실제 네이버 지도를 사용했다. 두 번째 답변에서도 네이버 지도는 신당역을 중심으로 정류장 38곳을 표시했다. 당시 자료 기준 신당5동 안 9곳과 경계 밖 300m 이내 29곳이다. 자료가 갱신되면 수치는 달라질 수 있다. 문제는 **첫 답변의 미리보기가 다시 펼쳐지는 것**이다.

## 코드에서 확인한 원인

- [transit.js의 버튼 처리](https://github.com/yongjin5184/jaribom/blob/bef84eff74d5d1ff4fe7ed084cb0a764e86d1c20/src/chat/transit.js#L89-L107)가 기존 교통 상태에 버스 표시를 추가해 `showTransit`을 호출한다. [append](https://github.com/yongjin5184/jaribom/blob/bef84eff74d5d1ff4fe7ed084cb0a764e86d1c20/src/chat/session.js#L295-L310)가 새 대화 항목을 만든다.
- [map.js](https://github.com/yongjin5184/jaribom/blob/bef84eff74d5d1ff4fe7ed084cb0a764e86d1c20/src/chat/map.js#L459-L461)에서 `followMap`을 호출하면 [dock.js의 showDockTurn](https://github.com/yongjin5184/jaribom/blob/bef84eff74d5d1ff4fe7ed084cb0a764e86d1c20/src/chat/dock.js#L53-L68)이 이전 지도에서 `.docked`를 제거하고 새 지도에만 붙인다.
- [chat.css](https://github.com/yongjin5184/jaribom/blob/bef84eff74d5d1ff4fe7ed084cb0a764e86d1c20/src/chat/chat.css#L1397)는 `.geo.docked`와 바로 뒤의 `.openDock`만 숨긴다. 이전 답변이 이 조건에서 빠진다. 네이버 지도 인증과 동의는 정상 동작했다.

## 수정 목표와 회귀 검사

- [ ] 신당역 → 버스정류장 추가 → 숨기기 → 다시 추가를 반복해도 네이버 지도 패널은 하나만 유지되고 기존 답변의 기본 지도와 ‘네이버 지도에서 보기’가 튀어나오지 않는다. 역 중심과 확대 수준, 교통시설 표시 상태를 확인한다.
- [ ] 이전 답변의 문장, 집계와 선택 버튼은 남긴다. 패널 닫기, 대화 전환, 새로고침 후에는 기존 지도 결과를 다시 열 수 있어야 한다. 미동의·키 미설정·인증 실패 시에도 기본 지도를 쓸 수 있어야 한다.
- [ ] [tests/naver.cjs](https://github.com/yongjin5184/jaribom/blob/bef84eff74d5d1ff4fe7ed084cb0a764e86d1c20/tests/naver.cjs#L95-L132)에 재현 테스트를 추가한다. 기존 `#history .geo.docked:visible` 검사는 클래스가 제거된 첫 답변을 놓친다. **첫 답변을 먼저 지정**하고 두 번째 답변 후 그 안의 `.geo:visible`과 `.openDock:visible`이 각각 0개인지 확인한다. 같은 시점에 `#mapDock .withNaver .transitStop`이 표시되고 지도 생성 횟수가 늘지 않았는지도 확인한다.
- [ ] PC와 모바일에서 확인한다. 앱 저장소에서 `npm test` 후 `npm run build:vercel && node tests/naver.cjs && node tests/transit-release.cjs`를 실행한다. 배포용 빌드에 교통 자료가 포함된다.

**구현 제안** — 네이버 지도 패널이 활성화된 동안 대화 내 지도 표시를 패널 단위로 관리한다. 이전 상태로 돌아가는 ‘이 시점의 지도 보기’ 버튼은 선택 가능한 개선안이다. 대화 데이터 삭제나 동의 설정 변경은 필요 없다.

## 수정 후 이 문서 정리

1. 수정 커밋과 검증 결과를 [개발 인수인계 24절](../decisions/commercial-district-chat-handoff.md#24)에 남기고 해당 절의 ‘임시 작업’ 링크를 교체한다. 미해결이면 이 문서를 유지한다.
2. idea-wiki에서 `wiki/experiments/jaribom-map-preview-regression.md`와 `index.md`의 해당 항목만 삭제한다. `log.md`에 해결과 정리 내역을 추가한다. 기존 이력, 개발 인수인계 본문, 앱의 회귀 테스트와 사용자 대화는 보존한다.
3. `git grep -n 'jaribom-map-preview-regression' -- '*.md'`로 남은 링크가 없는지 확인하고 위키 빌드를 검증한다.
