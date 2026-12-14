---
type: Research
title: 국내 IT 기업 채용 데이터 수집과 변경 감지
description: 6개 기업의 제공 방식과 이용 제약, Greenhouse 게시판 4곳의 실측값과 조건부 요청 설계
timestamp: '2026-12-14T17:14:59+09:00'
tags: [greenhouse, supabase, vercel, etag]
---

# 국내 IT 기업 채용 데이터 수집과 변경 감지

2026-12-14 [채용 변화 분석 서비스](../ideas/hiring-intelligence.md) 조사 기록. 당근과 당근페이를 합치면 공식 목록의 49건을 재현할 수 있었다. 토스는 공개 API와 실제 노출 목록이 달랐다. **공개 조회, 반복 수집, 장기 보관, 외부 AI 처리, 유료 재제공의 권한은 각각 확인해야 한다.** 이번 조사는 상업적 이용 허가를 확보한 결과가 아니다.

## 원천별 직접 확인

| 원천 | 관찰 | 설계에 미치는 영향 |
|---|---|---|
| [당근](https://careers.daangn.com/jobs/) | [당근 API](https://boards-api.greenhouse.io/v1/boards/daangn/jobs) 43건과 [당근페이 API](https://boards-api.greenhouse.io/v1/boards/daangnpay/jobs) 6건을 합쳐 [사이트맵](https://careers.daangn.com/sitemap-0.xml) 49개 ID와 일치 | 기업 그룹·법인·게시판을 분리한다. 첫 연동 후보 |
| [쿠팡](https://www.coupang.jobs/kr/jobs/) | [API](https://boards-api.greenhouse.io/v1/boards/coupang/jobs)와 [한국어 사이트맵](https://www.coupang.jobs/sitemap.xml) 공고 ID 669개 일치. 근무지에 South Korea가 포함된 건은 356개 | 언어와 근무 국가를 구분한다. 인재풀도 제외한다 |
| [토스](https://toss.im/career) | [API](https://boards-api.greenhouse.io/v1/boards/tosscareers/jobs) 572개, [사이트맵](https://toss.im/career/sitemap.xml) 470개 중 공통 469개. 추천용 항목과 본문이 사실상 빈 공고가 존재 | 양쪽 갱신 시차와 노출 범위를 점검한다. API로 확인할 수 없는 본문 변경은 미관측 처리 |
| [네이버](https://recruit.navercorp.com/rcrt/list.do) | HTML 목록과 상세 공고의 annoId 확인. [가입 안내](https://recruit.navercorp.com/mem/join.do)는 회원 이용 목적을 채용 절차로 한정 | 공개 피드·제휴 조건 확인 전 보류 |
| [카카오](https://careers.kakao.com/jobs) | JavaScript 목록. [회원 약관](https://careers.kakao.com/etc/agreement) 제7·10조는 상업적 이용과 무단 외부 공개 제한 | 별도 이용 허락 확인 전 보류 |
| [우아한형제들](https://career.woowahan.com/recruitment/) | JavaScript 목록. [배민커리어 약관](https://career.woowahan.com/policy/service) 제10조 제3항 제6호에 크롤링 금지 명시 | 명시적 허가 전 자동 수집 제외 |

수치는 특정 시점의 게시물 ID 집계다. 실제 고용 인원이나 전 기간 평균을 나타내지 않는다. 같은 날 별도 전송량 측정 때 쿠팡 목록은 671건이었다.

## 전송량 실측과 한계

[Greenhouse Job Board API](https://docs.greenhouse.io/job-board.html)의 기본 목록을 gzip으로 요청하고 응답의 ETag를 그대로 If-None-Match에 넣어 즉시 다시 요청했다. 네 곳 모두 최초 200, 재요청 304와 빈 본문을 확인했다. 아래 값은 목록 본문 바이트 수다.

| 게시판 | 공고 수 | JSON 원본 | gzip 전송량 |
|---|---:|---:|---:|
| daangnpay | 6 | 24,438 | 8,835 |
| daangn | 43 | 156,683 | 51,065 |
| tosscareers | 572 | 4,748,374 | 1,967,922 |
| coupang | 671 | 521,008 | 51,930 |
| 합계 | 1,292 | 5,450,503 | 2,079,752 |

토스는 원본 중 metadata가 약 4.49MB였다. 게시판 네 곳 모두 30분마다 30일 동안 같은 크기의 전체 목록을 받는다면 gzip 기준 약 3GB다. 게시판당 1,440회, 총 5,760회 요청이다. 헤더·재시도·상세 조회는 제외했다. 이는 원천에서 받는 양으로 Supabase의 청구 대상 전송량과 구별한다.

[조건부 요청](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-None-Match)은 다운로드를 줄여도 요청 수는 그대로다. 게시판 하나에서 공고 하나가 바뀌면 목록 전체를 다시 받을 수 있다. 공개 목록 문서에는 수정 시각 이후만 조회하는 옵션이 없다. 즉시 재요청 결과만으로 장기 304 비율을 예측할 수 없다.

## 동기화 설계 제안

1. **일정** — [Supabase Cron](https://supabase.com/docs/guides/functions/schedule-functions)이 조회 시각이 된 게시판을 선택한다. 초기 30분 간격은 허용량 안에서 시험한다. 변경 빈도와 허용 알림 지연에 따라 조절하고 실패 시 대기 시간을 늘린다.
2. **수집** — 게시판과 요청 옵션별로 ETag를 보관한다. 304면 마지막 정상 확인 시각만 갱신한다. 빈 목록으로 처리하지 않는다. 200이면 스키마·총수·급감을 점검한다. ETag가 없으면 ID와 해시를 비교한다.
3. **비교** — 게시판과 게시물 id를 복합 키로 쓴다. internal_job_id는 내부 직무 식별자다. 새 ID·누락·재등장을 구분하고 updated_at 또는 목록 필드가 바뀐 공고만 상세 조회한다. 정규화한 제목·근무지·본문 해시로 차이를 재확인한다. 허용 시 하루 한 번 별도 본문 검증을 시험한다.
4. **상태** — 첫 수집은 기준선으로만 쓴다. 정상 전체 조회에서 사라지면 누락 후보로 두고 재확인한다. 초기안은 정상 스냅샷 3회 누락 후 게시 종료 추정이다. 오류·부분 응답은 제외하고 304가 이어지면 별도 전체 확인을 예약한다. 같은 ID 재등장과 새 ID의 유사 공고는 구분한다.
5. **저장** — job_sources, collection_runs, job_postings, job_versions, job_events를 구분한다. 새 ETag와 공고·버전·이벤트 또는 후속 작업을 한 트랜잭션으로 저장한다. 실패 시 이전 ETag를 유지하고 재처리한다. 이벤트 키와 사용자별 발송 키로 중복을 막는다.
6. **분석** — [Queues](https://supabase.com/docs/guides/queues)에서 변경 건만 처리한다. 경력·필수/우대·지역·기한의 전후 근거를 검증한다. 공통 요약을 재사용하고 조건이 맞는 사용자에게만 보낸다. 원문 부족 시 추론을 보류한다.

## 운영 제약

- Vercel은 [스크래퍼를 허용하지 않는다](https://vercel.com/docs/limits/fair-use-guidelines). Next.js 화면과 조회 API를 맡기고 [Hobby의 개인·비상업적 사용 조건](https://vercel.com/legal/terms)을 확인한다. [Supabase AUP 2.3](https://supabase.com/aup)은 무단 수집 데이터 저장·처리도 제한한다. [robots.txt](https://www.rfc-editor.org/rfc/rfc9309.html)는 이용 허가서가 아니다.
- [Supabase 비용](https://supabase.com/pricing)과 [함수 제한](https://supabase.com/docs/guides/functions/limits)을 기준으로 Free DB 500MB, 월 함수 50만 회, 작업자 CPU 2초를 고려한다. 변경 버전만 보관하고 큰 응답은 CPU와 메모리를 측정한다. 사업 실험은 [Vercel Pro](https://vercel.com/pricing) 월 20달러부터, Supabase Pro 선택 시 월 25달러부터이며 모델·데이터·초과 사용료는 별도다. 조사 시점 기준이다.
- 외부 제공 전 [저작권법 제93조](https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1033063991)의 반복적·체계적 이용 관련 요건과 [직업안정법 제23조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1024682491)의 신고 대상 여부를 사업 형태별로 검토한다.

[4주 실험 계획](../experiments/hiring-alert-pilot.md)에서 운영 비용과 알림 정확도를 함께 확인한다.

[개발 설계 명세서](../decisions/hiring-intelligence-spec.md)에서 구현 순서와 인수 테스트를 확인할 수 있다.
