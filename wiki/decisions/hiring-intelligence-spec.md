---
type: Decision
title: 채용 공고 변화 알림 MVP 개발 설계 명세서
description: 다른 개발자가 합성 공고로 시작할 수 있도록 Supabase 동기화와 권한, 변경 판정, 알림 API, 인수 테스트를 정의한 구현 초안
timestamp: '2026-12-14T19:00:00+09:00'
tags: [hiring, supabase, greenhouse, vercel, specification]
---

# 채용 공고 변화 알림 MVP 개발 설계 명세서

**v0.1 · 구현 전 초안** | [아이디어](../ideas/hiring-intelligence.md) · [경쟁사 조사](../research/hiring-competitors.md) · [수집 실측](../research/hiring-data-sources.md) · [4주 실험](../experiments/hiring-alert-pilot.md)

첫 데모에서 개발자가 관심 기업의 백엔드 공고를 구독한다. 다음 수집 때 최소 경력이 7년에서 5년으로 낮아지면 알림함에 한 건이 생긴다. 사용자는 바뀐 문장과 확인 시각을 보고 원문을 열거나 지원을 재검토했다고 기록할 수 있다. 수집을 반복해도 같은 알림은 늘지 않는다.

> **구현 전 확인 — 2026-12-14 방향 수정.** 이 문서는 수정 전 방향으로 쓰였다. 이후 사용자가 대상을 개발자와 PM/PO로 정하고, 알림의 중심을 공고 수정에서 관심 기업의 새 공고로 옮겼다. 같은 날 조사에서 직행이 이 핵심 기능을 이미 제공함을 확인했고, 사용자는 [버티컬 도메인의 선제형 에이전트](vertical-proactive-agent-search.md)로 탐색을 넓히기로 했다. 채용 알림 MVP를 만들지는 정해지지 않았다. [서비스 구상의 방향 수정](../ideas/hiring-intelligence.md)과 [유사 서비스 조사](../research/hiring-company-alert-services.md)를 먼저 읽고, 구현 여부와 범위를 사용자에게 확인한 뒤 M1을 시작한다.

## 1. 구현을 맡은 LLM에게

[진행 상황과 인수인계](hiring-intelligence-handoff.md)를 먼저 확인한다. 전용 Supabase 프로젝트는 생성했고 앱 구현은 시작 전이다. 아래 지침은 사용자가 개발 시작을 요청한 뒤 적용한다.

> 별도 앱 저장소에서 8절의 M1부터 순서대로 구현하라. 이 위키에는 앱 코드를 넣지 않는다. 각 단계에서 7절에 해당하는 테스트를 실행하고, 실패를 고친 뒤 다음 단계로 진행하라. 합성 데이터만으로 M1~M4를 완성할 수 있어야 한다. 최종 보고에는 변경 파일, 실제 실행한 명령과 결과, 데모 절차, 원격 작업 여부와 남은 제약을 담아라. 테스트를 실행하지 못했다면 원인과 미검증 범위를 명시하라.

**사용자 지정 사항**은 Supabase 운영 계정이다. 원격 작업 전 비공개 설정 `EXPECTED_SUPABASE_OWNER_EMAIL`과 대시보드의 실제 로그인 이메일을 대조한다. 원래 작업 공간에는 Git에서 제외한 `.context/hiring-intelligence.env`가 있다. 다른 환경에서는 소유자에게 동일한 값을 비공개로 전달받는다. 조직명이나 GitHub 닉네임만으로 판단하지 않는다.

- 원격 적용 시 대상 조직과 `EXPECTED_SUPABASE_PROJECT_REF`도 확인한다. 값이 없거나 다르면 로컬 작업만 계속한다. 임의로 기존 프로젝트를 재사용하거나 신규 생성·요금제 변경을 하지 않는다. 이 값들은 배포 대상 검사용이며 앱 사용자 인증과 분리한다.
- 아래 스택, 화면, 임계값, 일정은 첫 검증을 위한 기본 제안이다. 채용 공고 이용권, 상용 배포, 유료 상품, 고객군은 아직 확정되지 않았다.
- **필수 범위**는 이메일 로그인, 관심 기업과 키워드 설정, 공고별 변경 내역, 앱 내 알림, 행동 기록, 최근 7일 집계다. 알림함은 새로 열거나 새로고침할 때 최신 데이터를 읽는다. 외부 메일·카카오 발송, 이력서, AI 채점, 자동 지원, 결제는 후속 범위다.

## 2. 실행 구조

| 구성 | 맡는 일 | 구현 위치 제안 |
|---|---|---|
| Next.js App Router + TypeScript | 로그인, 구독 설정, 알림함, 상세, 집계 화면과 사용자 API. Vercel 배포 후보 | `app/`, `app/api/` |
| Supabase Auth + PostgreSQL | 사용자 확인, 행 단위 접근 제어, 버전·이벤트·알림의 원자적 저장 | `supabase/migrations/`, `supabase/tests/database/` |
| Supabase Cron + Edge Function | 예정된 게시판을 선택하고 목록 및 필요한 상세만 읽어 DB 함수 호출 | `supabase/functions/sync-jobs/` |
| 공통 TypeScript 모듈 | 원천 응답 검증, 텍스트 정규화, 변경 분류, 가짜 시계와 합성 응답 | `supabase/functions/_shared/`, `tests/fixtures/` |

로컬에서는 `SOURCE_MODE=fixture`, `LIVE_COLLECTION=false`를 기본값으로 둔다. 합성 공급자와 Greenhouse 공급자는 같은 인터페이스를 쓴다. 시간과 HTTP 호출을 주입해 네트워크 없이 7절을 재생한다. 보드 전체를 구독자 수와 관계없이 한 번 수집하고, 저장 단계에서 해당 사용자에게 알림을 배분한다.

```ts
type Listed = {
  externalId: string
  title: string
  location: string | null
  url: string
  updatedAt: string | null
}
type Snapshot =
  | { status: 304 }
  | { status: 200, etag: string | null, total: number, jobs: Listed[] }
interface Provider {
  list(board: string, etag: string | null): Promise<Snapshot>
  detail(board: string, externalId: string): Promise<{
    externalId: string, updatedAt: string | null, plainText: string
  }>
}
```

[Greenhouse Job Board API](https://docs.greenhouse.io/job-board.html)의 `GET /v1/boards/{board_token}/jobs`에서 `id`를 문자열로 변환한다. `title`, `location.name`, `absolute_url`, `updated_at`, `meta.total`을 매핑한다. 상세 경로는 목록 뒤에 `/{id}`를 붙인다. `internal_job_id`로 게시물을 합치지 않는다. `content`의 HTML 엔티티를 해제하고 안전한 파서로 텍스트만 추출한다. 입력 URL을 직접 요청하지 않고 호스트와 게시판 토큰은 서버의 허용 목록에서 고른다.

## 3. 저장 모델과 접근 권한

기본 키는 별도 표기가 없으면 UUID인 `id`다. 시각은 `timestamptz`로 저장하고 화면과 집계는 한국 시간으로 표시한다. 아래 `U`는 유일 제약, `→`는 외래 키다. 사용자 삭제 시 개인 설정·알림·행동 기록을 연쇄 삭제한다.

| 테이블 | 필수 열과 제약 |
|---|---|
| `public.companies` | `slug U, name, enabled, sync_state, last_checked_at`. 첫 실험에서는 같은 그룹의 게시판을 하나의 기업에 연결할 수 있다 |
| `private.job_sources` | `company_id → companies, provider, board, enabled, permission_until, permission_ref, retention_days, allowed_fields, allowed_hosts, etag, baseline_at, last_ok_at, last_count, next_poll_at, lease_until, lease_token, failures`. U(provider, board) |
| `private.collection_runs` | `source_id → job_sources, lease_token, started_at, finished_at, status, http_status, bytes, detail_count, item_count, error_code`. 상태는 running, applied, unchanged, rejected, failed, expired |
| `private.job_postings` | `source_id, external_id, state, missing_count, first_seen_at, last_seen_at, source_updated_at, list_hash, version_no, event_seq`. U(source_id, external_id) |
| `private.job_versions` | `posting_id → job_postings, version_no, content_hash, title, location, url, plain_text, min_years, observed_at`. U(posting_id, version_no) |
| `private.job_events` | `posting_id, event_seq, kind, from_version, to_version, changes jsonb, observed_at, run_id`. U(posting_id, event_seq). 버전 번호는 같은 공고의 버전을 참조 |
| `public.subscriptions` | `user_id → auth.users, company_id, keywords text[], kinds text[], enabled, effective_at`. U(user_id, company_id) |
| `public.notifications` | `user_id, event_id → job_events, company_id, payload jsonb, created_at, read_at`. U(user_id, event_id). 표시 가능한 필드만 복사 |
| `public.feedback` | `user_id, notification_id, action, created_at`. U(notification_id, action). (user_id, notification_id)는 notifications의 U(user_id, id)를 참조 |

보조 인덱스는 활성 원천의 `next_poll_at`, 게시물의 `(source_id,state)`, 활성 구독의 `company_id`, 알림의 `(user_id,created_at DESC,id DESC)`에 둔다. 최초 버전은 1, 이벤트 순번은 0부터 시작해 이벤트마다 1을 더한다. 동일한 문구로 돌아오는 A → B → A도 세 버전으로 보존한다.

- `private` 스키마는 Data API에 노출하지 않는다. 수집용 RPC는 `public`에 두고 실행 권한을 `PUBLIC`, `anon`, `authenticated`에서 회수해 `service_role`에만 부여한다. 권한 상승 함수는 `search_path`를 비우고 스키마를 명시한다.
- [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)를 공개 테이블 전체에 활성화한다. 비로그인 접근은 차단한다. 로그인 사용자는 활성 회사만 읽고 개인 행은 `auth.uid() = user_id`인 경우만 읽는다. 구독 생성·수정에는 `WITH CHECK`도 적용한다. `effective_at`과 소유자는 DB가 설정한다.
- 알림 생성은 작업자 전용이다. 사용자에게는 본인 알림의 읽음 시각 갱신만 허용한다. 피드백은 본인 알림에 대해서만 추가한다. 열 권한·CHECK·트리거로 직접 Data API 호출에도 같은 제약을 적용한다. 구독 해제는 다음 알림부터 중단하고 기존 기록을 유지한다.

## 4. 동기화와 장애 복구

### 한 번의 실행

1. 운영에서는 [Cron과 Vault](https://supabase.com/docs/guides/functions/schedule-functions)를 이용해 5분마다 작업자를 깨운다. `claim_source()`가 예정 시각이 지난 원천 한 곳을 `FOR UPDATE SKIP LOCKED`로 선택한다. 120초 임대 토큰과 running 실행 행을 같은 트랜잭션에서 만들고 즉시 잠금을 푼다. 이전 임대가 만료됐다면 해당 실행을 expired로 바꾼다. HTTP 요청 중에는 DB 잠금을 잡지 않는다.
2. 기본 조회 간격은 게시판당 30분이다. 첫 조회, 미확정 누락이 있는 경우, 요청 옵션 변경 시에는 ETag 없이 요청한다. 그 외에는 저장된 ETag를 `If-None-Match`에 그대로 넣는다. [조건부 요청](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-None-Match)은 게시판 단위다. 304를 받은 실행도 요청 수에 포함한다.
3. 304는 이전 기준선과 전송한 ETag가 있는 경우에만 unchanged로 기록한다. 게시물·누락 횟수·버전은 유지한다. 200은 스키마, 필수 필드, ID 중복, `jobs.length == meta.total`을 검증한다. 빈 목록이거나 직전 정상 목록 대비 30% 이상 감소하면 rejected로 격리한다. 반복 격리 시 운영자가 원천을 확인한다. 전체 마감은 자동 판정하지 않는다.
4. 기준선, 새 ID, 재등장, `updated_at` 변경, 목록 해시 변경에만 상세를 요청한다. 목록 해시는 제목·근무지·URL로 만든다. 갱신 시각이 없으면 상세를 다시 확인한다. 상세 ID·시각이 목록과 다르거나 필수 본문이 비면 해당 실행을 실패 처리한다. 이 방식은 목록에 신호가 없는 본문 수정은 놓칠 수 있다. 허용 범위 내 일별 상세 재검증은 후속 실험이다.
5. `apply_snapshot(run_id, lease_token, snapshot, details)` 하나로 원천 행을 잠그고 임대·권한·기존 실행 상태를 다시 확인한다. 이전 버전과 비교해 공고, 버전, 이벤트, 개인 알림을 저장한 뒤 ETag, 정상 확인 시각, 건수, 다음 실행 시각, 완료 상태를 함께 커밋한다. 200에 ETag가 없으면 이전 값을 지운다. 304도 같은 잠금과 토큰 검사를 사용한다.
6. 커밋 응답이 유실되면 같은 run_id의 완료 결과를 반환한다. 만료된 작업자의 늦은 쓰기는 거부한다. 실패한 트랜잭션은 전부 되돌리고 별도 `fail_run`이 유효한 임대에서만 오류 코드와 재시도 시각을 저장한다. 모든 종료 경로에서 본인 임대만 해제한다.

초기 규모에서는 전체 성공 시 한 번에 반영한다. 상세 요청은 동시 3개, 요청당 8초, 실행 전체 90초를 상한으로 제안한다. 429는 Retry-After를 지키고 시간 초과·5xx는 5분부터 최대 6시간까지 지수 백오프와 임의 지연을 적용한다. 401·403은 해당 원천을 중지한다. 큰 게시판이 반복해서 한도를 넘으면 활성화를 보류한다. 이후 실행별 임시 저장과 [Queues](https://supabase.com/docs/guides/queues)를 도입해 상세 수집을 나누고 전체 완결 후에만 반영한다.

### 상태 전이

| 이전 상태와 관찰 | 다음 상태 | 이벤트와 알림 |
|---|---|---|
| 첫 정상 목록 | active, 누락 0 | 버전 1만 생성. 기준선에 대한 알림 없음 |
| 기준선 이후 처음 본 ID | active | `opened`. 이전 버전은 null |
| active 또는 missing에서 같은 ID 확인 | active, 누락 0 | 실질 변경만 `changed`. 누락 복구 자체는 조용히 처리 |
| active 또는 missing에서 정상 전체 목록에 1~2회 누락 | missing | 횟수만 증가. 누락 중에는 다음 조회도 전체 목록 요청 |
| 3번째 정상 누락 | delisted | `delisted` 한 번. 마지막 버전을 이전 값으로 사용하고 새 버전은 null. 화면 문구는 ‘게시 종료 추정’ |
| delisted 상태로 계속 누락 | delisted | 추가 이벤트 없음 |
| delisted ID 재등장 | active, 누락 0 | `reopened` 한 번. 내용도 달라지면 같은 이벤트에 포함한다. 새 ID는 별도 공고로 유지 |

### 변경과 구독 판정

- 텍스트는 Unicode NFC, 줄바꿈 통일, 행별 공백 축소, 양끝 공백 제거 후 비교한다. 정해진 순서의 `[title,location,url,plainText]`를 JSON 직렬화해 SHA-256으로 해시한다. 시각·조회수·메타데이터는 제외한다. 해시가 달라지면 버전을 추가한다.
- 1차 판정은 규칙 기반이다. ‘경력 N년 이상’ 패턴의 단일 정수만 최소 연수로 인정한다. 복수 후보나 범위가 있으면 미확인으로 둔다. 제목·근무지의 값 변화와 양쪽에서 확정된 최소 연수 변화만 중요 수정으로 알린다. 기타 본문·URL만 달라지면 버전만 저장한다. 필수·우대 이동, 기술 수요 추출, 유사 재게시 매칭은 후속 평가 대상이다.
- 구독 설정이 실제로 바뀌면 DB 시각으로 effective_at을 갱신한다. 활성 구독 중 `effective_at <= run.started_at`이고 기업·종류가 일치해야 한다. 키워드는 앞뒤 공백과 대소문자를 정규화한 부분 문자열 OR 조건이다. 빈 배열은 전체다. 신규·재등장은 현재 버전, 종료는 직전 버전, 수정은 두 버전 중 하나의 제목 또는 본문에서 일치하면 된다. 여러 단어가 맞아도 사용자별 한 건이다.
- `changes`에 바뀐 필드, 이전·이후 값과 근거 문장을 저장한다. 표시 가능한 근거는 한쪽당 최대 120자다. 허용 범위를 벗어나면 원문 인용을 생략한다. 원문 링크는 검증된 HTTPS 도메인만 표시한다. 모델이 없어도 동작해야 하며 공고 텍스트는 실행 지시로 취급하지 않는다.

## 5. 화면과 HTTP 계약

`/login`에서 이메일 일회용 링크로 로그인한다. `/watchlist`에서 기업과 조건을 설정하고 `/inbox`에서 미확인 알림 및 최근 7일 변화를 확인한다. `/inbox/[id]`에서 변경 전후, 근거, 원문, 관측 시각과 행동 버튼을 보여준다. 모바일에서는 이전·이후를 세로로 배치한다. 구독이 없으면 기업 선택으로 안내하고 기준선 수집 중, 변경 없음, 동기화 지연을 구분한다.

모든 경로는 `/api` 아래에 있다. 서버가 검증한 로그인 세션으로 사용자 ID를 정한다. 브라우저가 보낸 사용자 ID는 거부한다. 같은 사용자 세션으로 DB를 호출하고 개인 응답은 `Cache-Control: private, no-store`로 반환한다. 쿠키 기반 변경 요청은 Origin을 확인한다.

| 메서드와 경로 | 계약 |
|---|---|
| `GET /companies` | 활성 기업별 `id, name, syncState, lastCheckedAt`. 내부 원천 정보는 제외하고 작업자가 기업별 요약을 companies에 갱신한다 |
| `GET /subscriptions` | 본인의 기업별 구독 설정 목록 |
| `PUT /subscriptions/{companyId}` | `keywords`는 중복 제거 후 최대 10개, 각 1~40자. `kinds`는 이벤트 4종 중 하나 이상. `enabled`는 불리언. 같은 설정을 다시 보내면 effective_at 유지. 비활성화도 이 경로 사용 |
| `GET /notifications?cursor=...&limit=20&unread=true` | `{items,nextCursor}`. 기본은 읽음 포함, 최대 50건. (created_at,id) 내림차순으로 다음 페이지 조회 |
| `GET /notifications/{id}` | 본인에게 저장된 상세 한 건. 읽음 상태 변경 없음 |
| `PUT /notifications/{id}/read` | 최초 읽음 시각만 기록. 반복 호출도 204 |
| `PUT /notifications/{id}/feedback/{action}` | `opened_source`, `reconsidered`, `irrelevant` 중 하나를 기록. 재시도도 204 |
| `GET /summary` | 오늘 포함 최근 7개 KST 날짜의 개인 알림을 기업·종류별로 집계. 게시물 수, 실제 채용 인원과 구별 |

`syncState`는 활성 원천이 없거나 초기화 전이면 `pending`, 초기화된 원천의 마지막 정상 확인이 두 주기 넘게 늦으면 `delayed`, 그 외에는 `ok`로 둔다. 지연을 우선한다. `lastCheckedAt`은 모든 활성 원천의 마지막 정상 확인 시각 중 최솟값이며 미초기화가 있으면 null이다. 주기 작업에서 지연 상태도 갱신한다.

오류 본문은 `{"code":"INVALID_INPUT","requestId":"..." }` 형태로 통일한다. 입력 오류는 400, 세션 없음은 401, 타인 소유 또는 부재는 404, 일시 오류는 503이다. DB 오류나 키를 그대로 내보내지 않는다.

**상세 응답 예시**는 합성 공고이며 ID는 지면상 축약했다.

```json
{
  "id": "n1",
  "company": "예시테크",
  "title": "백엔드 개발자",
  "kind": "changed",
  "observedAt": "2026-12-14T01:00:00Z",
  "createdAt": "2026-12-14T01:00:02Z",
  "readAt": null,
  "sourceUrl": "https://example.org/jobs/101",
  "changes": [
    {
      "field": "min_years",
      "before": 7,
      "after": 5,
      "beforeEvidence": "경력 7년 이상",
      "afterEvidence": "경력 5년 이상"
    }
  ]
}
```

## 6. 환경과 운영 경계

- 웹 환경에는 `NEXT_PUBLIC_SUPABASE_URL`과 `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`만 전달한다. [API 키 구분](https://supabase.com/docs/guides/getting-started/api-keys)에 따라 비밀 키, DB 연결 문자열, 운영 계정 검사용 값은 브라우저 번들과 공개 예시 파일에 넣지 않는다. 인증 리디렉션은 등록된 앱 주소만 허용한다.
- 운영 수집 함수는 [서비스 간 인증](https://supabase.com/docs/guides/functions/auth)을 적용한다. 예를 들어 `sync-jobs`에 한해 `verify_jwt = false`와 `withSupabase({ auth: 'secret:automations' })`를 함께 적용하고 Vault의 해당 키를 `apikey` 헤더로 전달한다. 검증 없이 공개하지 않는다. 수동 실행도 같은 인증을 요구한다.
- 실데이터는 `SOURCE_MODE=greenhouse`, `LIVE_COLLECTION=true`, 원천별 활성화, 유효한 허용 기간과 사용 범위가 모두 확인될 때만 조회한다. `job_sources`에 이용 근거 참조, 보관 기한, 허용된 표시 항목과 링크 도메인을 둔다. 반복 수집·본문 보관·변경 표시가 허용된 원천부터 연결한다. 기간 만료 시 수집과 표시를 중단하고 만료 데이터와 알림 사본을 정리한다. 첫 검토 후보는 당근·당근페이다. [원천별 제약](../research/hiring-data-sources.md)을 다시 확인한다.
- 로그는 실행 ID, 결과, 지연, 원천별 요청 수·응답량, 상세 조회 수와 오류 코드만 남긴다. 측정할 수 없는 전송량은 null로 둔다. 압축 해제 후 크기와 실제 전송량을 구분한다. 304 비율은 304 건수를 정상 목록 응답 200과 304의 합으로 나눈다. 분모가 0이면 미측정이다.
- 연속 실패 3회 또는 두 주기 초과 지연을 운영 점검 대상으로 표시한다. 장애 시 Cron과 원천을 비활성화하고 마지막 정상 상태를 유지한다. 복구 시 무조건 전체 확인 한 번으로 시작한다. 신규 이벤트를 임의 재발송하지 않는다. 마이그레이션은 추가 위주로 나누고 이전 앱으로 되돌릴 수 있도록 삭제 작업을 분리한다.

## 7. 합성 데이터와 인수 테스트

고정 시계의 시작은 2026년 12월 14일 09시 KST다. 예시테크 한 곳에 사용자 A는 `백엔드`, `개발자` 두 키워드와 모든 이벤트를 구독한다. B는 `디자이너`만 구독한다. 공고 101의 제목은 ‘백엔드 개발자’, 근무지는 서울, 본문은 ‘경력 7년 이상’이다. 102~104는 아무 키워드와도 일치하지 않는 고정 공고다. 각 행은 앞 행의 결과를 이어받는다. 200 응답의 total은 목록 길이와 같고 변경 시 updated_at도 갱신된다.

| 시각 | 모의 응답과 자극 | 기대 결과 |
|---|---|---|
| 09시 | 200, E1, 101~104 | 게시물 4, 버전 4, 이벤트 0, 알림 0 |
| 09시 30분 | If-None-Match E1에 304 | 상세 조회 0, 누락 0, 마지막 정상 시각만 전진 |
| 10시 | 200, E2, 101의 경력만 5년으로 하향 | 상세 조회 1, 101의 버전 2, changed 1, A 1건, B 0건 |
| 10시 30분 | 200, E3, 101만 빠짐 | 25% 감소, missing 1, 추가 알림 없음 |
| 11시 | 200, total 3이지만 실제 2건 | rejected, E3와 누락 1 유지 |
| 11시 30분 | 조건 없는 200, 102~104 | missing 2, 추가 알림 없음 |
| 12시 | 조건 없는 200, 102~104 | delisted 1, A 누적 2건 |
| 12시 30분 | 200, E4, 같은 내용의 101 복귀 | reopened 1, 101의 버전 2 유지, A 누적 3건 |
| 13시 | 200, E5, ‘백엔드 개발자’ 105 추가 | opened 1, 전체 게시물 5, 버전 6, 이벤트 4, A 누적 4건, B 0건 |

추가로 다음 테스트를 서로 독립적으로 실행한다.

1. **저장 일관성** — 동일 실행 두 번, 다른 작업자의 만료된 임대, 버전 저장 후 강제 예외, 커밋 후 응답 유실을 재현한다. 재시도 후 정상 실행 한 번과 결과가 같다.
2. **실패 격리** — 빈 목록, 50% 급감, 중복 ID, 429, 5xx, 타임아웃, 상세 본문 공백, 기준선 없는 304에서 기존 데이터와 ETag가 보존된다. ETag 없는 정상 200은 해시 비교로 처리한다.
3. **신호 품질** — 공백만 바뀌면 버전도 늘지 않는다. 알 수 없는 연수는 완화로 표시하지 않는다. A → B → A 복귀, 누락 2회 후 정상 복구, 변경과 재등장 동시 발생도 검증한다.
4. **권한** — B가 A의 알림 ID로 조회·읽음·피드백을 요청하면 모두 404다. DB 직접 접근으로도 타인 행, 내부 RPC, 알림 본문 수정, 소유자 변경이 차단된다. 공개 키로 수집 함수를 호출할 수 없다.
5. **사용자 흐름** — 구독 전 이벤트의 소급 발송 없음, 해제 후 발송 없음, 중복 키워드 한 건, 읽음·피드백 재시도 한 건, 같은 시각의 페이지 경계와 KST 자정 집계를 확인한다. 375px 화면에서 변경 전후와 원문 버튼이 가려지지 않는다.

## 8. 구현 순서와 완료 조건

| 단계 | 산출물 | 통과 조건 |
|---|---|---|
| M1 데이터와 권한 | 마이그레이션, 로컬 사용자 2명, 합성 게시판, RLS 및 RPC 테스트 | 빈 로컬 DB에서 재현되고 사용자 간 접근이 차단된다 |
| M2 수집과 판정 | 공급자 2종, 스케줄러 진입점, 원자적 반영, 합성 시계 | 7절 순서표와 장애 테스트가 외부 API 호출 없이 통과한다 |
| M3 화면과 API | 로그인, 구독, 알림 목록·상세, 읽음, 원문, 피드백, 요약 | 사용자 A와 B의 다른 결과를 모바일·데스크톱에서 확인한다 |
| M4 인수와 전달 | 자동화 테스트, 스크립트, 환경 변수 예시, README, 운영·복구 절차 | 깨끗한 환경에서 아래 명령이 통과하고 데모를 반복할 수 있다 |
| M5 원격 파일럿 | 계정과 프로젝트, 원천 허용 범위, 비용·배포 조건 확인 후 제한 실행 | [4주 실험](../experiments/hiring-alert-pilot.md)의 실제 관측치와 합성 결과를 분리해 기록한다 |

다음은 **구현할 앱 저장소에서 제공할 명령 계약**이다. 이 문서 작성 시점에는 실행 전이다. Docker 호환 런타임과 Node.js, pnpm을 준비하고 [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started)를 개발 의존성에 고정한다. 최초 구현자가 잠금 파일과 아래 스크립트를 제공한다. 초기화는 폐기 가능한 로컬 DB에만 실행한다.

```sh
pnpm install --frozen-lockfile
pnpm exec supabase start
pnpm exec supabase db reset --local
pnpm exec supabase test db
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
pnpm demo:fixture
```

`pnpm test`는 공급자 계약·변경 판정·트랜잭션 재시도를 다룬다. [DB 테스트](https://supabase.com/docs/guides/local-development/testing/overview)는 pgTAP으로 권한과 제약을 점검한다. `test:e2e`는 웹 서버와 테스트용 의존성을 기동하고 브라우저로 사용자 흐름을 검증한다. `demo:fixture`는 로컬 주소를 확인하고 데모 데이터만 초기화한 뒤 순서표를 재생한다. 앱 주소와 로컬 로그인 방법, 기대 건수를 출력한다. 의존성 설치와 컨테이너 준비를 마치면 운영 키와 외부 API 없이 데모가 동작한다.

**완료 보고에서 구분할 것** — M1~M4 로컬 인수 성공, M5 실데이터 이용 허가, 원격 배포 성공은 각각 별도로 기록한다. 현재 문서는 구현의 출발점이며 측정된 API 응답과 사업 가설은 상단의 근거 문서에서 관리한다.
