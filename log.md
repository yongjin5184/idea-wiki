# 연대기

## 2026-12-23

* **Creation** — 사용자 요청으로 [자리봄 모델 비교 실험을 다른 모델로 되풀이하는 방법](wiki/experiments/jaribom-agent-loop-method.md)을 기록했다. Claude를 구독 로그인의 터미널 실행으로 잰 절차(명령, 지시문에 붙인 글, 대화를 보내는 모양, 답의 형식, 실행 횟수, “결과를 읽은 뒤 다음 조회를 고름”을 세는 규칙)와, ChatGPT 구독의 Codex 명령줄로 `gpt-6.2-sol`을 같은 방식으로 잴 때 같게 둘 것, 도움말에서 확인한 옵션, 확인하지 못한 것을 적었다. GPT로는 아직 돌리지 않았다. [실험 문서](wiki/experiments/jaribom-agent-loop.md)에서 연결했다.
* **Update** — [단계별 조회 구조와 모델 비교 실험](wiki/experiments/jaribom-agent-loop.md)에 Claude Sonnet 5.5와 Opus 5.5의 결과를 더했다. 사용자 요청으로 구독 로그인의 터미널 실행을 모델처럼 부르는 실험 전용 연결을 만들어 쟀다(앱 `72b40f1`, 운영 코드는 그대로). 11문항은 두 모델 모두 72점 중 70점이고 답의 질은 좋았지만, 대개 첫 차례에 조회를 한꺼번에 요청하고 바로 답했다. 결과를 읽은 뒤 다음 조회를 고른 것은 Sonnet이 안내가 있을 때 4번 중 2번, Opus는 7번 중 0번이었다. 지금의 짝 문항은 묶음 조회 하나로 답할 수 있어 구조의 이점을 가르지 못한다고 보고 남은 결정과 다음 일을 고쳤다.
* **Update** — 사용자 지시로 자리봄 앱의 커밋 여덟 개를 운영에 배포했다(앱 `4883aa1`~`2f42ab0`). 답변 글이 이어서 써지는 화면 변경과 단계별 조회 구조가 들어갔고, 단계별 분석은 켜는 설정이 없어 꺼져 있다. 올리기 전 전체 테스트·배포용 빌드·조건 추출 평가를 통과했고 올린 뒤 배포 상태와 자동 테스트 성공, 운영 화면 반영을 확인했다. [실험 문서](wiki/experiments/jaribom-agent-loop.md), [인수인계](wiki/decisions/commercial-district-chat-handoff.md) 30절, [제품 구상](wiki/ideas/startup-site-watch.md)의 “미배포” 표기를 고쳤다.
* **Creation** — [자리봄 단계별 조회 구조와 모델 비교 실험](wiki/experiments/jaribom-agent-loop.md)과 [초기 스타트업의 LLM 토큰 비용 대응 조사](wiki/research/llm-cost-for-startups.md)를 기록했다. 모델이 조회 결과를 읽고 다음 조회를 정하는 구조를 앱의 분석 질문 경로에 연결했고(앱 작업 브랜치의 커밋 여덟 개, 운영 미배포, 설정이 없으면 꺼짐), 무료 Gemini의 가벼운 모델은 대부분 조회 한 번으로 답해 구조의 이점은 확인하지 못했다. 토큰 실측으로 질문 1,000건이 가장 싼 모델 0.9~2.1달러, 중간급 18.5~42달러로 추산됐다. 조사에서는 서버에 모델을 직접 올리는 방식이 자리봄의 사용량에 맞지 않는다고 봤다. 배포 여부, 유료 모델 비교, 크레딧 신청은 사용자가 아직 정하지 않았다. [인수인계](wiki/decisions/commercial-district-chat-handoff.md)에 30절을 더하고 [제품 구상](wiki/ideas/startup-site-watch.md)의 관련 문서에 연결했다.
* **Update** — 사용자 지시로 월세 답의 서울시 상권분석서비스 챗봇 안내를 빼는 변경(J-116)을 운영에 배포했다(앱 `aa3c51f`, 보류돼 있던 `d6a3b83`과 같은 변경). [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 J-116을 배포됨으로 바꾸고 [결정 기록](wiki/decisions/jaribom-open-decisions.md), [제품 구상](wiki/ideas/startup-site-watch.md) 현황, [인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 고쳤다.
* **Update** — [첫 사용자 테스트 19회차](wiki/experiments/jaribom-first-user/20261223-1223-test-1.md)에 승인 기록, 새 기능 판단, 이번 바퀴 결과를 적었다. 승인자(GPT)가 여덟 항목을 모두 승인했고 J-137은 첫 판정이 추천과 달라 한 번 논의해 합의했다(인용 문장 대조 통과). J-138, J-139, J-137, J-140, J-136, J-141을 고치고 두세 동의 카페와 제과점을 한 표로 답하는 기능(J-131)을 구현해 배포했다(앱 `a671e44`~`58d3c19`). 월세·권리금 웹 답을 서버 틀로 답하는 방향(J-123)은 승인됐고 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 다음 바퀴 우선으로 적었다. [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [첫 사용자 테스트 19회차](wiki/experiments/jaribom-first-user/20261223-1223-test-1.md)를 기록했다. 18회차에 배포한 J-134, J-135, J-128, J-131(지도 범위)이 모두 확인됐다. 새 문제 J-138~J-143을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더하고 J-136, J-137, J-129, J-130, J-132, J-032, J-091, J-116의 재현을 적었다. 무엇을 고칠지는 승인자(GPT)의 판정을 받은 뒤 이 문서에 이어 적는다.
* **Update** — 사용자가 자리봄 개선 루프의 한 바퀴 버그 수정 상한을 3개에서 6개로 올렸다. 새로 나오는 문제(처음부터 써 보는 실행 한 번에 4~8건)가 고치는 양보다 많아서다. 새 기능 상한(1개)과 테스터 질문 상한(15개)은 그대로다. [루프 설명](wiki/experiments/jaribom-first-user/README.md), [인수인계](wiki/decisions/commercial-district-chat-handoff.md), [결정 기록](wiki/decisions/jaribom-open-decisions.md)에 적었다.
* **Update** — [첫 사용자 테스트 18회차](wiki/experiments/jaribom-first-user/20261223-1123-test-1.md)에 승인 기록, 새 기능 판단, 이번 바퀴 결과를 적었다. 승인자(GPT)가 네 항목을 모두 추천과 같은 선택지로 승인했다(인용 문장 대조 통과). J-134, J-135, J-128을 고치고 한 동의 지도에 카페와 빵/도넛을 함께 찍는 기능(J-131)을 구현해 배포했다(앱 `78ed415`~`c1e82e2`). [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 네 건을 배포됨으로 바꾸고 [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 고쳤다.
* **Creation** — [첫 사용자 테스트 18회차](wiki/experiments/jaribom-first-user/20261223-1123-test-1.md)를 기록했다. 17회차에 배포한 J-127, J-126, J-125, J-133이 모두 확인됐다. 새 문제 J-134~J-137을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더하고 J-128, J-129, J-131, J-132, J-032, J-091의 재현을 적었다. 무엇을 고칠지는 승인자(GPT)의 판정을 받은 뒤 이 문서에 이어 적는다.
* **Update** — [첫 사용자 테스트 17회차](wiki/experiments/jaribom-first-user/20261223-1033-test-1.md)에 승인 기록, 새 기능 판단, 이번 바퀴 결과를 적었다. 승인자(GPT)가 다섯 항목을 모두 추천과 같은 선택지로 승인했다(인용 문장 대조 통과). J-133, J-125, J-126을 고치고 숫자로 적은 점포 수 조건(J-127)을 구현해 배포했다(앱 `f4474d8`~`165ed6a`). J-128은 승인된 방향을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 다음 바퀴 우선으로 적었다. [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [첫 사용자 테스트 17회차](wiki/experiments/jaribom-first-user/20261223-1033-test-1.md)를 기록했다. 세 동 답사 결정까지 갔고 J-119가 확인됐다. 새 문제 J-127~J-133을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더하고 J-123, J-126, J-109의 재현을 적었다. 무엇을 고칠지는 아직 정하지 않았고 승인자(GPT)의 판정을 받은 뒤 이 문서에 이어 적는다.
* **Update** — 사용자가 자리봄 개선 루프의 승인을 GPT에게 맡겼다. [루프 설명](wiki/experiments/jaribom-first-user/README.md)의 한 바퀴 순서에 승인 단계와 의견이 갈릴 때의 논의, 사람에게만 올릴 일, `사람 결정` 상태를 적었다. [제품 구상](wiki/ideas/startup-site-watch.md)의 "사용자가 정한 방향"에는 사용자가 말한 "지금의 규모"(자영업자 100만 명이 아니라 자리를 찾는 사장님 100명이 만족하는 것에 더 중점)를 더했다. 새 절차로 루프를 돌린 기록은 아직 없다.
* **Update** — 서울시 상권분석서비스 챗봇 안내를 추천대로 빼기로 한 사용자 결정을 [결정 기록](wiki/decisions/jaribom-open-decisions.md)에 적고 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 J-116을 고치는 중으로 바꿨다. 변경은 작업 브랜치의 커밋(앱 `d6a3b83`)으로만 있고, 사용자 지시로 운영 배포는 하지 않았다.
* **Creation** — [남은 문제 4건의 재확인](wiki/experiments/jaribom-first-user/20261223-0849-test-1.md)을 기록했다. J-120, J-121, J-102가 확인됐고, J-118은 일부만 확인돼 열림으로 돌렸으며, J-119의 안내와 버튼은 그 상황이 나오지 않아 배포됨으로 남았다. 서울시 챗봇은 다시 답하지 않아(J-116) 챗봇 안내를 뺄 조건이 됐고 그 변경은 사용자 확인을 기다린다([결정 기록](wiki/decisions/jaribom-open-decisions.md)). 새 문제 J-122~J-126을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더했다.
* **Creation** — [자리봄 재확인 뒤 남은 문제 4건 수정](wiki/experiments/jaribom-first-user/20261223-0846-remaining-fixes.md)을 기록했다. 사용자가 J-119를 추천대로 하고 네 건(J-118, J-119, J-120, J-121)을 고쳐 배포하기로 해 네 커밋으로 배포했다(앱 `181ef21`~`664241f`). J-119의 결정은 [결정 기록](wiki/decisions/jaribom-open-decisions.md)에 적었고, [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 네 건을 배포됨으로 바꿨다. 배포 뒤 테스터 재확인은 아직 하지 않았다. [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md)의 요약 표도 고쳤다.
* **Creation** — [자리봄 재확인에서 나온 문제 5건 수정](wiki/experiments/jaribom-first-user/20261223-0730-recheck-fixes.md)과 재확인 두 번([1](wiki/experiments/jaribom-first-user/20261223-0757-test-1.md), [2](wiki/experiments/jaribom-first-user/20261223-0814-test-1.md))을 기록했다. 사용자가 새 문제 5건(J-112, J-113, J-114, J-115, J-117)도 고치기로 해 배포했고(앱 `432c853`~`31842dd`, 이어서 `e5266d6`) 5건이 모두 확인됐으며 지난번에 확인하지 못한 J-053도 확인됐다. J-102는 배포됨으로 남았다. 새 문제 J-118~J-121을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더하고 [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 고쳤다.
* **Update** — 서울시 상권분석서비스 챗봇이 답하지 않는 동안의 월세 안내를 추천대로 두기로 한 사용자 결정을 [결정 기록](wiki/decisions/jaribom-open-decisions.md)에 적고 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 J-116에 다음 재확인에서 볼 것을 적었다. 챗봇 서버의 인증서는 2026-12-19에 만료됐고 2026-12-23 06:47 KST에도 만료 상태였다.
* **Creation** — [자리봄 열린 문제 12건 수정](wiki/experiments/jaribom-first-user/20261223-0530-open-fixes.md)과 재확인 두 번([1](wiki/experiments/jaribom-first-user/20261223-0558-test-1.md), [2](wiki/experiments/jaribom-first-user/20261223-0619-test-1.md))을 기록했다. 사용자가 남은 열린 문제도 추천대로 진행하기로 해 12건을 고쳐 배포했고(앱 `f22bea8`~`10c7872`, 이어서 `6700eb4`, `e617eca`, `1d5f24f`) 10건이 확인됐으며 J-053과 J-102는 배포됨으로 두었다. 월세 자료의 다음 단계는 서울시 상권분석서비스로 연결하는 쪽으로 정해져 [결정 기록](wiki/decisions/jaribom-open-decisions.md)과 [상권분석 데이터 출처](wiki/research/commercial-district-data-sources.md)에 적었다. 그 서비스의 챗봇이 지금 답하지 않는 것(J-116)을 포함해 새 문제 J-112~J-117을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더하고 [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 고쳤다.
* **Creation** — [자리봄 첫 사용자 테스트의 결정 필요 항목 처리](wiki/decisions/jaribom-open-decisions.md)를 기록했다. 사용자가 2026-12-22에 결정 필요 항목을 추천안대로 진행하기로 해, 경쟁 조건 질문(J-063), 월세로 자리를 구할 수 있는지(J-091), 다른 구를 섞는 후보 비교(J-089, J-043), 시간대 표 문구(J-090)를 고쳐 배포했고(앱 `3ae4bd1`, `b9ef757`, `383e657`, `2da1e91`) [재확인](wiki/experiments/jaribom-first-user/20261222-2323-test-1.md)에서 모두 확인됐다. 답사 일정표는 만들지 않기로 해 J-060과 J-090을 보류로 옮겼다. [상권분석 데이터 출처](wiki/research/commercial-district-data-sources.md)에 무료 공공 임대료 자료가 행정동과 맞지 않는다는 조사 결과를 더했고 자료는 새로 싣지 않았다. 새 문제 J-108~J-111을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더하고 [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 고쳤다.

## 2026-12-22

* **Creation** — [자리봄 후속 수정](wiki/experiments/jaribom-first-user/20261222-2130-followup.md)과 재확인 다섯 번을 기록했다([1](wiki/experiments/jaribom-first-user/20261222-2137-test-1.md), [2](wiki/experiments/jaribom-first-user/20261222-2159-test-1.md), [3](wiki/experiments/jaribom-first-user/20261222-2218-test-1.md), [4](wiki/experiments/jaribom-first-user/20261222-2238-test-1.md), [5](wiki/experiments/jaribom-first-user/20261222-2305-test-1.md)). 일괄 수정 재확인에서 다시 열린 5건과 새 문제 9건을 사용자 요청으로 개선 루프 밖에서 고쳐 다섯 번에 나눠 배포했다(앱 `0122ab1`, `4f6d982`, `128d99a`, `848b0c3`, `c276ce7`). 13건이 확인됐고 J-036은 상가 시세 숫자를 주지 못해 열어 두었다. 재확인에서 나온 J-101~J-107을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더했고(J-103은 고쳐 확인), [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 고쳤다.
* **Creation** — [일괄 수정](wiki/experiments/jaribom-first-user/20261222-2016-sweep.md) 배포 뒤 영역별 재확인 네 번을 기록했다([순위 카드](wiki/experiments/jaribom-first-user/20261222-2018-test-1.md), [분석·답사 순서](wiki/experiments/jaribom-first-user/20261222-2028-test-1.md), [지도](wiki/experiments/jaribom-first-user/20261222-2039-test-1.md), [월세·후보 비교](wiki/experiments/jaribom-first-user/20261222-2052-test-1.md)). 고친 34건 가운데 29건이 확인됐고 2건은 배포됨으로 두었으며 J-013·J-036·J-069는 다시 열었다. 16회차의 J-040·J-081·J-082·J-088은 확인됐고 J-087은 다른 증상으로 다시 열었다. 새 문제 9건(J-092~J-100)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 더했다. 새 문제와 다시 열린 문제는 아직 고치지 않았다.
* **Creation** — [자리봄 열린 문제 일괄 수정](wiki/experiments/jaribom-first-user/20261222-2016-sweep.md)을 기록했다. 열린 문제 42건 가운데 결정이 필요 없는 36건을 개선 루프 밖에서 다뤄 34건을 고쳐 배포하고(앱 커밋 ec41a29~613d10d, 19개) 2건(J-050, J-078)은 고칠 것이 없음을 확인했다. [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 상태를 배포됨으로 바꾸고 [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 고쳤다. 재확인은 영역별로 나눠 돌린다.
* **Update** — [16회차 결과](wiki/experiments/jaribom-first-user/20261222-1745-test-1.md)에 볼 구와 뺄 동을 함께 적은 질문의 지역 보정(J-087), 어미 “~는지도”를 지도 요청으로 읽지 않는 수정(J-088), 본문의 월 환산 오기 보호(J-081)와 새 기능 후보 정리 표(J-040, 직선거리로 J-082 포함)의 배포 결과, 다음 바퀴에 대한 추천을 기록했다(앱 커밋 8597e95·dbf4b0f·5101198·e2a5987). [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md)의 요약 표, [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 16회차](wiki/experiments/jaribom-first-user/20261222-1745-test-1.md)를 기록했다. J-085·J-080은 해결됐고 J-081은 본문이 분기 매출을 월 환산이라 말해 일부 해결이다. 새 문제 5건(J-087~J-091)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가했다. 성동구 제외 오독(J-087), 월 환산 오기(J-081), 어미 “~는지도”를 지도로 읽는 문제(J-088)를 고칠 문제로, 후보 두세 곳을 한 표로 모으는 정리 표(J-040, 직선거리로 J-082 포함)를 새 기능으로 골랐다.
* **Update** — [15회차 결과](wiki/experiments/jaribom-first-user/20261222-1701-test-1.md)에 세 동 표의 미확인 문구(J-085), 월세를 적은 질문의 분석 경로와 월 환산 대비 배수(J-081, J-069의 예산 질문)와 새 기능 점심·오후·저녁 시간대 비교 표(J-080)의 배포 결과, 다음 바퀴에 대한 추천을 기록했다(앱 커밋 182c85a·42300ca·3eb7322·6ebac62). [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md)의 요약 표, [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 15회차](wiki/experiments/jaribom-first-user/20261222-1701-test-1.md)를 기록했다. J-075·J-074·J-070·J-073은 해결됐다. 새 문제 7건(J-080~J-086)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가했다. 월세를 적은 질문(J-081, J-069)과 세 동 표의 미확인 문구(J-085)를 고칠 문제로, 점심·오후·저녁 생활인구를 한 표로 답하는 시간대 비교(J-080)를 새 기능으로 골랐다.
* **Update** — [14회차 결과](wiki/experiments/jaribom-first-user/20261222-1445-test-1.md)에 차이가 작은 두 동의 답사 순서 안내(J-073), 질문에 적은 업종을 쓰는 체크리스트(J-070), 구 이름을 적은 순위의 지역 보정(J-075)과 새 기능 두세 동의 점포·매출·개업·폐업 표(J-074)의 배포 결과를 기록했다(앱 커밋 57d5aae·5ce9f7c·bf08517·241bb9e). [제품 구상](wiki/ideas/startup-site-watch.md)의 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md)의 요약 표, [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 14회차](wiki/experiments/jaribom-first-user/20261222-1445-test-1.md)를 기록했다. J-064·J-010·J-059·J-065는 해결됐다. 새 문제 6건(J-074~J-079)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가했다. 구 이름을 적은 순위가 직전 두 동 안에서만 계산되는 버그(J-075), 약 2% 차이에도 정해지는 답사 순서(J-073), 체크리스트의 업종 누락(J-070)을 고칠 문제로, 제품 구상의 “후보의 기존 매출·경쟁 점포를 함께 대조”와 사업계획서 2.2의 “동종 점포와 개폐업 이력”을 근거로 두세 동의 점포 수·점포당 매출·개업·폐업 표(J-074)를 새 기능으로 골랐다.
* **Update** — [13회차 결과](wiki/experiments/jaribom-first-user/20261222-1410-test-1.md)에 고객층 버튼 네 개 표시(J-064), 나머지 구 제외로 넘어온 두 구 순위(J-010), 사용자 결정에 따른 사람 수 대비 카페 질문의 나란히 보기(J-059)와 새 기능 동 이름 지도 질문의 동 지도(J-065)의 배포 결과를 기록했다(앱 커밋 7156762·ba3a1b0·0d6e413·abc5ba8). [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 13회차](wiki/experiments/jaribom-first-user/20261222-1410-test-1.md)를 기록했다. J-055·J-056은 해결됐고 J-064는 화면이 버튼 네 개를 버려 막혔으며 J-010은 다른 경로로 막혔다. 새 문제 5건(J-069~J-073)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가했다. 다음 바퀴 우선인 J-059와 J-064·J-010을 고칠 문제로, 사용자가 정한 방향의 지도 탐색을 근거로 동 이름 지도 질문을 동 지도로 바로 그리는 기능(J-065)을 새 기능으로 골랐다.
* **Update** — J-059(사람 수 대비 카페 수)에 대한 사용자 결정을 [12회차 기록](wiki/experiments/jaribom-first-user/20261222-1158-test-1.md)에 남겼다. 비율은 순위 없이도 내지 않고 목표층 인구와 동종 점포 수를 나란히 보여 주며, 비율을 내지 않는 이유와 현장 확인 방법을 안내한다. [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 다음 바퀴 우선으로 표시했다.
* **Update** — [12회차 결과](wiki/experiments/jaribom-first-user/20261222-1158-test-1.md)에 체크리스트 아래 개업·폐업 안내(J-055), 열린 지도의 업종으로 만드는 걸을 길 버튼(J-056), 두 구 순위 질문의 구별 버튼(J-010)과 새 기능 고객층을 되묻는 답사 순서(J-064)의 배포 결과를 기록했다(앱 커밋 0863c77·ae5b6af·fad18b0·229d6b6). [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 12회차](wiki/experiments/jaribom-first-user/20261222-1158-test-1.md)를 기록했다. J-039·J-057은 해결됐고 J-055는 한계 문장이 화면에 없었으며 J-056은 업종 없이 물으면 버튼이 지도 메모로 들어갔다. 새 문제 6건(J-063~J-068)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가했다. J-055, J-056, J-010(두 구를 동으로 읽음)을 고칠 문제로, 사업계획서 1.2의 “업종과 고객 조건을 먼저 받고”를 근거로 고객층을 말하지 않은 답사 순서 질문에 고객층 버튼으로 되묻는 기능(J-064)을 새 기능으로 골랐다.
* **Update** — [11회차 결과](wiki/experiments/jaribom-first-user/20261222-1049-test-1.md)에 두 동 평일 인구 질문의 비교 표(J-057), 동 지도의 같은 건물 안 매장 분리(J-039), 한 동 걸을 길 질문의 지도 버튼(J-056)과 새 기능 체크리스트의 동별 개업·폐업 수(J-055)의 배포 결과를 기록했다(앱 커밋 2403cc1·7d99b80·c7e5635·f080411). [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 11회차](wiki/experiments/jaribom-first-user/20261222-1049-test-1.md)를 기록했다. J-035·J-051·J-052는 해결됐고 J-039는 행당1동에서 역사 안 한 주소를 짚는 문제가 남았다. 새 문제 7건(J-056~J-062)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가하고 J-054를 J-014로 합쳤다. J-039(같은 위치 점포), J-056, J-057을 고칠 문제로, 사업계획서 2.2의 “동종 점포와 개폐업 이력” 표시를 근거로 체크리스트의 동별 개업·폐업 수(J-055)를 새 기능으로 골랐다. 사람 수 대비 카페 수(J-059)는 결정 필요로 두었다.
* **Update** — [10회차 결과](wiki/experiments/jaribom-first-user/20261222-0849-test-1.md)에 분석과 웹 검색을 함께 부를 때의 실패 수정(J-035), 분석 답변의 월세 비교 줄(J-052), 순서를 정한 두 동 걸을 길 질문의 동별 버튼(J-051)과 새 기능 동 지도의 점포가 모인 구역과 가까운 역(J-039)의 배포 결과를 기록했다(앱 커밋 7a4ad9b·cbba656·07456d7·5b15130). [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 10회차](wiki/experiments/jaribom-first-user/20261222-0849-test-1.md)를 기록했다. J-034·J-045·J-047·J-048은 해결됐다. 새 문제 5건(J-051~J-055)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가하고, 분석과 웹 검색을 함께 부를 때의 실패(J-035), 두 동의 걸을 길 질문이 지도 메모로 흡수되는 문제(J-051), 월세를 분기 매출로 나눈 비율(J-052)을 고칠 문제로, 제품 구상의 지도 탐색 방향을 근거로 동 지도에서 점포가 모인 구역과 가까운 역을 알리는 기능(J-039)을 새 기능으로 골랐다.
* **Update** — [9회차 결과](wiki/experiments/jaribom-first-user/20261222-0806-test-1.md)에 필요 월매출 배수(J-034, 사용자 결정 반영), 두세 동 걸을 곳 질문의 동별 지도 버튼(J-047), 화면 밖 지도 메모(J-048)와 새 기능 카페·빵집 점포 수 함께 세기(J-045)의 배포 결과를 기록했다(앱 커밋 d7c1af2·d73b164·ad7ae92·df6816d·87ff157). [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 9회차](wiki/experiments/jaribom-first-user/20261222-0806-test-1.md)를 기록했다. J-008(체크리스트)·J-042·J-044는 해결됐다. 새 문제 4건(J-047~J-050)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가하고, 다음 바퀴 우선인 J-034와 J-047·J-048을 고칠 문제로, 사업계획서의 카페·디저트 첫 구매자와 “동종 점포” 표시를 근거로 카페·빵집 점포 수 함께 세기(J-045)를 새 기능으로 골랐다.
* **Update** — J-034(채팅의 필요 월매출 배수)에 대한 사용자 결정을 [8회차 기록](wiki/experiments/jaribom-first-user/20261222-0712-test-1.md)에 남겼다. 허용 임차비율을 가정하지 않고, 질문에 적은 필요 월매출이나 사용자가 저장한 임차비율로만 배수를 답한다. [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 다음 바퀴 우선으로 표시했다.
* **Update** — [8회차 결과](wiki/experiments/jaribom-first-user/20261222-0712-test-1.md)에 두 동 질문의 지도 메모 흡수 수정(J-042), 여러 동 분석 후속 카드 수정(J-044)과 새 기능 답사 체크리스트(J-008 일부)의 배포 결과를 기록했다(앱 커밋 a7e143c·86fc44c·9222006). [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 8회차](wiki/experiments/jaribom-first-user/20261222-0712-test-1.md)를 기록했다. J-018·J-033·J-037·J-029는 해결됐다. 최종 정리 답변이 평일·주말 표와 반대로 말한 J-040 등 새 문제 7건(J-040~J-046)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가하고, 사업계획서 2.2·3.2의 현장 확인 안내를 근거로 답사 순서 답변의 동별 체크리스트를 이번 바퀴 새 기능으로 골랐다.

## 2026-12-21

* **Update** — [7회차 결과](wiki/experiments/jaribom-first-user/20261221-2225-test-1.md)에 답사 순서 고정(J-033), 순서 답변의 분기·한계 표시(J-018), 후보 비교 조건 통일(J-029)과 새 기능 두세 동 평일·주말 비교(J-037)의 배포 결과를 기록했다(앱 커밋 90aa830·74771d3·8d68ec7·6715d7a). [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표·도구 호출 설명을 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 7회차](wiki/experiments/jaribom-first-user/20261221-2225-test-1.md)를 기록했다. J-004·J-024·J-025는 해결, J-018은 기준·한계가 빠진 채 일부만 동작했고, 같은 대화에서 답사 순서가 세 번 바뀌었다. 새 문제 7건(J-033~J-039)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가하고, 사업계획서 2.2의 두 구역 평일 → 주말 비교를 근거로 두세 동의 평일·주말 비교를 이번 바퀴의 새 기능으로 골랐다.
* **Update** — [6회차 결과](wiki/experiments/jaribom-first-user/20261221-2144-test-1.md)에 두 동 월세 웹 검색 병합(J-024), 같은 조건 후속 질문의 정렬 유지(J-004), 답변 끝 조회 조건 JSON 숨김(J-025)과 새 기능 답사 순서(J-018)의 배포 결과를 기록했다(앱 커밋 19b02d5·7e94bfa·6556289·c06e0c8). [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 6회차](wiki/experiments/jaribom-first-user/20261221-2144-test-1.md)를 기록했다. 재확인에서 J-007·J-019·J-023은 해결, J-004는 정렬이 바뀌는 형태로 남았고 J-024가 재현됐다. 새 문제 8건(J-025~J-032)을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가했다. 실제 Gemini 재현으로 J-024·J-004의 원인을 적고, 제품 구상의 “첫 이용에서 전달할 결과” 문장을 근거로 답사 순서를 이번 바퀴의 새 기능으로 골랐다.
* **Creation** — [자리봄 첫 사용자 테스트 5회차](wiki/experiments/jaribom-first-user/20261221-2028-test-1.md)를 기록했다. J-005·J-009·J-011 해결을 확인했고 J-023·J-004가 재발했다. 대화는 Codex가 진행하고 사용량 한도로 멈춘 뒤 Claude가 기록부터 이어서 했다. 호출문이 설명 중간에 나오는 J-023, “같은 조건” 후속 질문의 고객층이 바뀌는 J-004, 마크다운 기호 J-007을 고치고, 새 기능으로 질문에 적은 월세·관리비를 기존 점포 평균 월 환산과 비교하는 J-019를 배포했다(앱 커밋 fb65d90·47e0cb1·15c8d1b·bfce2bd). [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 J-024를 추가하고, [제품 구상](wiki/ideas/startup-site-watch.md) 현황과 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표를 갱신했다.
* **Update** — [4회차 후속 결정](wiki/experiments/jaribom-first-user/20261221-1822-test-1.md)에 따라 평일·주말 생활인구 비교를 배포하고 [개선 루프](wiki/experiments/jaribom-first-user/README.md)의 판단 기준을 실험 결과와 보류 결정에 맞춰 갱신했다. 제품 현황과 인수인계에 계산식과 범위를 반영했다.
* **Update** — [4회차 결과](wiki/experiments/jaribom-first-user/20261221-1822-test-1.md)에 Gemini 재시도와 경쟁 순위 안내, 복합 질문, 분석 호출 처리의 배포 결과를 기록하고 제품 현황과 인수인계를 갱신했다.
* **Creation** — [자리봄 첫 사용자 테스트 4회차](wiki/experiments/jaribom-first-user/20261221-1822-test-1.md)에서 재시도 배포 후 J-001·004 해결, J-005·007 재현, HTTP 200 뒤 답변 실패와 J-023을 기록했다.
* **Creation** — [자리봄 첫 사용자 테스트 3회차](wiki/experiments/jaribom-first-user/20261221-1756-test-1.md)에서 J-017 해결을 확인했다. J-009 연속 실패로 개선 루프를 중단했다. 운영 배포 없음.
* **Update** — [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 J-005(지원하지 않는 순위를 안내 없이 다른 기준으로 답함)를 사용자 지정으로 다음 바퀴 우선 처리로 표시하고, J-006을 되돌린 뒤의 실제 Gemini 재현 결과와 [고치는 방향](wiki/experiments/jaribom-first-user/2026-12-21-1635-test-1.md)을 기록했다.
* **Update** — [자리봄 개발 인수인계 29절](wiki/decisions/commercial-district-chat-handoff.md#29-ai)에 개선 루프의 버그 수정 상한을 한 바퀴 3개로 유지하기로 한 사용자 결정을 기록했다.
* **Update** — [자리봄 첫 사용자 테스트 2회차](wiki/experiments/jaribom-first-user/2026-12-21-1635-test-1.md)의 다음 바퀴 재확인 목록에서 되돌린 J-006을 뺐다.
* **Update** — [자리봄 첫 사용자 개선 루프](wiki/experiments/jaribom-first-user/README.md)의 순서에 결과 정리 단계를 추가했다. 배포 뒤 실행 문서의 결과 절, 제품 구상 현황과 개발 인수인계 요약 표의 갱신과 낡은 문장 점검, 변경 기록을 매번 하도록 했고, 새 기능 판단에 실험·보류 문장을 먼저 검색하는 절차를 적었다.
* **Update** — [자리봄 제품 구상](wiki/ideas/startup-site-watch.md)의 대화에서 답하는 범위와 [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md) 요약 표에 남아 있던 "지도와 순위는 네 업종만"을 바로잡았다. 12월 20일 확장(앱 커밋 7e8ee43)부터 순위는 서울시 생활밀접업종 100개 모두 제공하고, 네 업종 밖은 물을 때 불러오며 기본 고객층이 전체 시간 생활인구라는 점, 세부 업종 247개는 점포 수만 답한다는 점을 적었다.
* **Update** — 사용자 확인으로 [점포당 목표층 순위(J-006)](wiki/experiments/jaribom-first-user/2026-12-21-1635-test-1.md)를 되돌렸다. 같은 계산(목표층 ÷ 카페 수)이 [매출 실험](wiki/experiments/commercial-district-sales.md)에서 29/80에 그쳤고 [사업계획서](wiki/decisions/commercial-district-business-plan.md)가 보류해 둔 것을 루프가 놓쳤다. [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에서 J-006을 보류로 바꾸고, 동별 실제 월세 시세(J-022)를 MVP 이후 범위 재산정으로 보류한 사용자 결정을 추가했다. [제품 구상](wiki/ideas/startup-site-watch.md)의 대화 범위에서 해당 문장을 지우고, [자료 조사](wiki/research/commercial-district-data-sources.md)에 서울시 행정동 임대시세 출처를 추가했다.
* **Update** — [자리봄 첫 사용자 테스트 2회차](wiki/experiments/jaribom-first-user/2026-12-21-1635-test-1.md)에 두 번째 개선 바퀴 결과를 기록했다. 지도가 열린 채 한 순위 질문이 화면 쪽에서 지도 메모로 흡수되던 문제(J-001 재수정), 검색 조건 설정 버튼(J-017), 동 하나를 빼면 자치구가 빠지던 문제(J-004)를 고치고, 새 기능으로 점포당 목표층 순위(J-006)를 배포했다. 자동 검사와 실제 Gemini 확인 결과, 다음 바퀴 재확인 목록을 남기고 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 상태를 배포됨으로 바꿨다. [제품 구상](wiki/ideas/startup-site-watch.md)의 대화에서 답하는 범위에 새 순위를 추가했다.
* **Creation** — [자리봄 첫 사용자 테스트 2회차](wiki/experiments/jaribom-first-user/2026-12-21-1635-test-1.md)를 기록했다. 재확인에서 J-002·J-003은 해결, J-001은 재발했고 그 원인을 적었다. 새 문제 다섯 건을 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)에 추가했다. 제품 구상 문서의 근거 문장을 인용해 J-006(카페 한 곳당 목표 손님 수 순위)을 이번 바퀴의 새 기능으로 고르고 정의를 구현자 판단으로 남겼다. 앞서 실제 시각보다 늦게 적은 문서 수정 시각 네 곳을 바로잡았다.
* **Update** — [자리봄 개발 인수인계 29절](wiki/decisions/commercial-district-chat-handoff.md#29-ai)에 테스트 계정의 AI 첫 사용자와 자동 개선 루프를 기록했다. 만든 이유, 테스트 계정·테스트 기록·루프 7단계·배포 승인·운영 DB 자동 적용·새 기능 판단에 대한 사용자 결정, 계정 표시·에이전트·한 바퀴 상한·새 기능 판단 기준·DB 변경 방식·멈추는 조건 같은 구현자 판단, 첫 바퀴의 수정과 검증, 한계를 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)에 진행 상황을 추가했다.
* **Update** — [자리봄 첫 사용자 개선 루프](wiki/experiments/jaribom-first-user/README.md)의 순서에 새 기능 판단과 구현을 넣었다. 지금 없는 기능은 [자리봄 제품 구상](wiki/ideas/startup-site-watch.md)의 근거 문장으로 만들지 판단하고, 결정이 필요한 사항이나 근거가 없는 것은 사용자에게 묻는 기준과 사용자가 이 판단을 루프에 맡긴 사실을 기록했다.
* **Update** — [자리봄 첫 사용자 테스트 1회차](wiki/experiments/jaribom-first-user/2026-12-21-1544-test-1.md)에 첫 개선 바퀴 결과를 기록했다. 순위 질문이 지도 메모로 흡수되던 문제(J-001), 같은 동의 평일·주말 질문 거절(J-003), 비교 카드의 분기·월 매출 혼동(J-002)의 원인과 수정, 자동 검사와 실제 Gemini 확인 결과, 운영 배포를 남기고 [문제 추적 표](wiki/experiments/jaribom-first-user/README.md)의 상태를 배포됨으로 바꿨다.
* **Creation** — [자리봄 첫 사용자 개선 루프](wiki/experiments/jaribom-first-user/README.md) 폴더를 만들었다. 테스트 계정의 AI 첫 사용자가 운영 사이트에서 대화하고 기록·수정·테스트·배포를 반복하는 순서, 사용자가 루프 안의 배포와 DB 변경을 미리 승인한 사실, 문제 16건의 추적 표를 남겼다. 수동으로 돌린 [1회차 실행](wiki/experiments/jaribom-first-user/2026-12-21-1544-test-1.md)의 결론, 채점표, 문제, 사장님 관점 총평과 한계를 기록했다.
* **Update** — [자리봄 개발 인수인계 28절](wiki/decisions/commercial-district-chat-handoff.md#28)에 답변 의견 표를 당분간 자동 삭제 없이 두기로 한 사용자 결정을 기록했다.
* **Update** — [자리봄 개발 인수인계 28절](wiki/decisions/commercial-district-chat-handoff.md#28)에 답변 의견을 계정 없는 별도 표로 모으도록 바꾼 경위를 추가했다. 답변 기록에만 저장한 처음 방식의 한계, 사용자가 SQL Editor로 표를 적용한 결정, 모델 이름과 개인정보 가리기, 운영에서 저장·삭제 응답을 확인한 결과, 정해지지 않은 보관 기간을 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)의 의견 설명을 함께 고쳤다.
* **Update** — [자리봄 개발 인수인계 28절](wiki/decisions/commercial-district-chat-handoff.md#28)에 두 배포를 기록했다. 하나는 매출·점포 수 기준 지도와 추적 창에서 쓰지 않는 고객층을 빼고 쓰는 곳에서는 이름을 밝힌 수정이다. 다른 하나는 쓰론을 직접 사용해 보고 만든 질문·답변 복사와 답변별 좋았어요·아쉬웠어요 의견이다. 쓰론 관찰, 의견을 답변 기록에 저장하기로 한 구현자 판단과 이유, 자동 검사와 운영 회원 계정 확인 결과, 한계를 남겼다. 27절의 쓰론 링크를 https://throneinvest.ai 로 바로잡고 [제품 구상](wiki/ideas/startup-site-watch.md)의 대화 범위에 기능을 추가했다.
* **Update** — [자리봄 개발 인수인계 27절](wiki/decisions/commercial-district-chat-handoff.md#27)에 지도를 오른쪽 네이버 지도 패널에서 각 답변 안의 네이버 지도 카드로 옮긴 변경을 기록했다. 새로고침 뒤 기본 지도가 나오던 원인, 사용자가 고른 동의 안내 카드와 답변별 지도, 동의 문구 수정과 재동의, 자동 검사와 운영 회원 계정 확인 결과, 지도 사용량 등 남은 한계를 남겼다. [지도 사용 흐름](wiki/research/commercial-district-transit-map.md#map-consent)의 동의 표와 [제품 구상](wiki/ideas/startup-site-watch.md)의 지도 설명을 함께 고쳤다.
* **Update** — [자리봄 개발 인수인계 26절](wiki/decisions/commercial-district-chat-handoff.md#26)에 점포 수 답변 뒤 “지도로 보여줘”가 패널에 열려 있던 이전 서교동 지도를 다시 보여 주던 문제와 수정을 기록했다. 사용자가 고른 동 경계 기준, 업종별 행정동 점포 번호 파일, 자동 검사와 운영 회원 계정의 신당동 피자 10곳 확인 결과, 남은 한계를 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)의 대화에서 답하는 범위를 함께 고쳤다.
* **Update** — [자리봄 개발 인수인계 25절](wiki/decisions/commercial-district-chat-handoff.md#25)에 원인·비교 질문의 근거 분석과 후속 조회 카드의 운영 배포를 기록했다. 신당5동·신당동 치킨전문점 질문에 일반론만 나온 원인, 서버가 계산하고 모델은 해석만 하는 구조를 고른 이유(출시 후 모델 교체 계획), 앱 코드가 정한 목록에서만 고르는 카드와 모델이 붙인 링크를 잘라 내게 된 경위, 자동 검사·실제 모델 평가·운영 회원 계정 확인 결과와 남은 한계를 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)의 대화에서 답하는 범위를 함께 고쳤다.
* **Update** — [자리봄 개발 인수인계 24절](wiki/decisions/commercial-district-chat-handoff.md#24-preview)에 운영 회원 계정으로 다시 확인한 결과를 추가했다. 원래 재현 질문과 실제 Gemini 응답, PC·모바일에서 버스정류장을 반복해 켜고 끈 결과, 새로고침과 대화 전환 뒤 복원을 기록했다. 회원 계정을 확인하지 않았다는 이전 문장은 지웠다.
* **Update** — [자리봄 개발 인수인계 24절](wiki/decisions/commercial-district-chat-handoff.md#24-preview)에 신당역 버스정류장 추가 후 이전 답변의 기본 지도가 다시 보이던 문제의 원인, 수정 커밋, 회귀 테스트, 자동 검사와 운영 PC·모바일 확인 결과를 기록했다. 해결에 따라 임시 작업 문서(버스정류장 추가 후 이전 기본 지도 재노출)와 `index.md`의 해당 항목을 삭제했다.
* **Creation** — [자리봄 개발 인수인계 24절](wiki/decisions/commercial-district-chat-handoff.md#24)에 신당역 버스정류장 추가 후 기본 지도 재노출 문제의 임시 작업 문서를 연결했다. 재현 순서, 원인, 회귀 검사와 해결 후 정리 절차를 기록했다.
* **Update** — [자리봄](wiki/ideas/startup-site-watch.md)의 [첫 지도 요청과 회원가입 선택 동의](wiki/research/commercial-district-transit-map.md#map-consent), 계정별 철회·재동의 기록과 [운영 배포 검증](wiki/decisions/commercial-district-chat-handoff.md#24)을 정리했다.
* **Update** — [자리봄 제품 구상](wiki/ideas/startup-site-watch.md), [교통 지도와 출구 주변 점포 비교](wiki/research/commercial-district-transit-map.md#shop-map), [개발 인수인계 23절](wiki/decisions/commercial-district-chat-handoff.md#23)에 네이버 지도 운영 배포와 홍대입구역 검증 결과를 기록했다. 업종 비교와 밀집 확대의 계산 기준, 자료 갱신과 검증 한계를 명시하고 사업계획·시안의 연동 상태를 갱신했다.

## 2026-12-20

* **Update** — [자리봄 교통 지도](wiki/research/commercial-district-transit-map.md)와 [개발 인수인계 22절](wiki/decisions/commercial-district-chat-handoff.md#22)에 홍대입구역 확대 요청이 도보 조회로 해석된 재현 결과와 수정 내용을 기록했다. [제품 구상](wiki/ideas/startup-site-watch.md)에 역 중심 확대, 버스정류장 겹쳐 보기, 이전 지도 복원과 도보 출구 선택을 반영했다.

* **Update** — [자리봄 교통 지도](wiki/research/commercial-district-transit-map.md)와 [개발 인수인계 21절](wiki/decisions/commercial-district-chat-handoff.md#21)에 지하철역·버스정류장, 출구별 도보 5분·10분 경로와 행정동 지표의 운영 배포를 기록했다. 초기안과 달리 경유 노선을 미리 수집한 이유, 첫 로딩 중 교통 목록이 빠진 문제와 수정, 데이터 범위와 검증 결과를 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)의 이용 흐름도 갱신했다.

* **Creation** — [자리봄 교통 지도 설계](wiki/research/commercial-district-transit-map.md)에 연남동 지하철역 질문이 카페 지도로 이어진 사례, 지하철역 우선·버스정류장 동시 고려 방향, 위치 사전 수집과 정류소별 경유 노선 조회 제안을 기록했다. 제품 구상과 공개 데이터 조사에 연결했다.

* **Update** — [자리봄 개발 인수인계 20절](wiki/decisions/commercial-district-chat-handoff.md#20)에 업종 없이 구를 지도로 보여 달라고 하면 행정동 경계 지도를 그리게 한 변경을 기록했다. 묻지 않은 카페·주말 오후 20~39세 여성 순위 문장이 나온 원인(모델이 지역만 넘기고 화면이 기본 검색 조건으로 빈칸을 채운 것), 세 가지 수정안 중 사용자가 경계 지도를 고른 결정, 실제 모델과 자동 검사·배포 확인, 새 대화의 “상권 지도” 요청도 경계 지도로 바뀌는 점을 포함한 한계를 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)의 대화에서 답하는 범위를 함께 고쳤다.

* **Update** — [자리봄 개발 인수인계 19절](wiki/decisions/commercial-district-chat-handoff.md#19)에 점포 수 표와 외식 업종 구성 표를 원형 그래프나 가로 막대로 그리게 한 변경을 기록했다. 원형 요청에 모델이 업종 구성 조회로 바꿔 주제와 출처가 달라지던 원인, 사용자 요청대로 원형으로 그리되 가로 막대를 권하는 문구를 붙인 결정, 추이에 원형을 요청하면 엉뚱한 안내가 나가던 것을 배포 뒤 발견해 고친 경위, 실제 모델·자동 검사·배포 확인과 운영 대화 확인을 생략한 이유를 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)의 대화에서 답하는 범위를 함께 고쳤다.

* **Update** — [자리봄 개발 인수인계 18절](wiki/decisions/commercial-district-chat-handoff.md#18)에 세부 업종 점포 수를 행정동 세 곳까지 표로 비교하고 지도로 보여 주게 한 변경을 기록했다. 운영 대화 두 번에서 제한 안내와 카페 지도가 나온 원인, 대화 맥락은 전달되고 있었다는 확인, 모델에 매개변수를 추가했다가 기존 질문이 바뀌어 서버에서 묶기로 한 경위, 실제 모델과 운영 화면 검증, 임대료 질문 경로를 잘못 보고했다가 바로잡은 내용과 남은 한계를 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)의 대화에서 답하는 범위와 [개발 로드맵 5절](wiki/research/commercial-district-site-fit.md#5)을 함께 고쳤다.

## 2026-12-19

* **Update** — [개발 로드맵 5절](wiki/research/commercial-district-site-fit.md#5)과 [상권 분석용 공개 데이터](wiki/research/commercial-district-data-sources.md)에 세부 업종 점포 수를 분기 기준으로 자리봄 운영에 연결한 사실과 적재 결과를 반영했다. 현재 기준 경쟁 점포 확인은 계속 나중에 구현할 대상으로 남긴다.

* **Update** — [상권 분석용 공개 데이터](wiki/research/commercial-district-data-sources.md)에 피자 같은 세부 업종의 경쟁 점포 수는 소상공인시장진흥공단 상가(상권)정보에서 분기 기준으로만 얻을 수 있다는 확인 결과를 기록했다. 파일과 API를 직접 받아 기준월과 건수가 같음을 확인했고, 인허가와 카카오 로컬 검색을 대안으로 살핀 결과를 함께 적었다. 사용자 요청에 따라 현재 기준 경쟁 점포 확인을 [개발 로드맵 5절](wiki/research/commercial-district-site-fit.md#5)에 나중에 구현할 대상으로 올렸다.

* **Update** — [자리봄 개발 인수인계 17절](wiki/decisions/commercial-district-chat-handoff.md#17)에 쓰론의 질문 바로가기 막대를 관찰한 내용과, 자리봄의 질문 막대가 마우스를 올리면 질문 목록으로 펼쳐지게 한 변경, 쓰론과 다르게 한 점, 운영 확인 결과를 기록했다.

* **Update** — [자리봄 개발 인수인계 17절](wiki/decisions/commercial-district-chat-handoff.md#17)에 세 곳 비교 지도에서 3위 동이 보이지 않던 원인과, 동이 몇 곳만 나올 때 경계선과 채움 색을 진하게 한 변경, 고르지 않은 대안, 운영 확인 결과를 기록했다.

* **Update** — 12월 19일 자리봄 작업을 관련 문서에 정리했다. [개발 인수인계 17절](wiki/decisions/commercial-district-chat-handoff.md#17)에 법정동 대응표를 파일로 싣는 근거와 운영 DB로 옮길 만한 조건을 미결정 제안으로 적고, 코드 읽는 순서와 내장 데이터 절에 새 파일을 연결했다. [제품 구상](wiki/ideas/startup-site-watch.md)의 대화에서 답하는 범위와 [개발 로드맵](wiki/research/commercial-district-site-fit.md#5)의 구현 상태에 법정동 이름 처리, 지도 경계 표시, 답의 숫자 대조를 반영했다.

* **Update** — [자리봄 개발 인수인계 17절](wiki/decisions/commercial-district-chat-handoff.md#17)에 지도에서 마우스를 올린 행정동의 경계를 순위에 없는 동까지 그리게 한 변경과 운영 확인 결과를 기록했다.

* **Update** — [자리봄 개발 인수인계 17절](wiki/decisions/commercial-district-chat-handoff.md#17)에 법정동 이름으로 물은 질문을 행정동으로 바꾸는 처리를 기록했다. ‘무학동’ 질문이 거부된 원인, 법정동 단위 집계가 없어 이름 변환을 고른 근거와 행정안전부 대응 파일의 분포, 여러 행정동에 걸칠 때 버튼과 지도로 고르게 하는 규칙, 운영 확인 결과와 한계를 남기고 16절의 해당 한계 항목을 고쳤다.

* **Update** — [자리봄 개발 인수인계 16절](wiki/decisions/commercial-district-chat-handoff.md#16)에 분석 답변 보완을 기록했다. 계정 없이 질문 결과를 남기는 운영 DB 기록, SNS·영상 사이트 제외와 개인 블로그 표시, 다른 지역 매물 목록 제거와 받은 자료에 없는 숫자 안내, 답을 한 문단으로 줄인 결과와 달성하지 못한 300자 목표, 운영 확인 결과를 남기고 한계 목록을 현재 상태로 고쳤다.

## 2026-12-18

* **Update** — [자리봄 개발 인수인계 16절](wiki/decisions/commercial-district-chat-handoff.md#16)에 배포 직후 운영에서 도구 호출 문장이 답으로 표시된 문제와 조치를 기록했다. 36번 시도에도 재현되지 않은 점, 지시문 예시 수정과 서버의 감지·복구 처리, 운영 재확인 결과를 남겼다.

* **Update** — [자리봄 개발 인수인계 16절](wiki/decisions/commercial-district-chat-handoff.md#16)에 웹 자료를 인용하는 분석 답변을 운영에 연결한 결과를 기록했다. 모델 내장 검색과 독립 검색 서비스를 비교해 고른 근거, 한국어 질문 8개로 Tavily를 시험한 결과와 확인된 문제, 작성 시점 표시·기간 제한·전화번호 제거·인용 번호 처리 보완, 운영 검증과 남은 한계를 남겼다. [15절](wiki/decisions/commercial-district-chat-handoff.md#15)과 [제품 구상](wiki/ideas/startup-site-watch.md), [개발 로드맵](wiki/research/commercial-district-site-fit.md#5)의 상태 문장을 고쳤다.

* **Update** — [자리봄 개발 인수인계 15절](wiki/decisions/commercial-district-chat-handoff.md#15)에 네이버 뉴스·웹문서 검색의 운영 배포와 실제 조회 결과, 검색 특약에 따른 모델 입력 제한을 기록했다. 서울시 자료와 가상 기사를 이용한 분석 프롬프트 실험을 구분하고 [제품 구상](wiki/ideas/startup-site-watch.md)과 [개발 로드맵](wiki/research/commercial-district-site-fit.md#5)의 상태를 갱신했다.

* **Update** — [자리봄 개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md#13)에 주별 판정 기록을 회원의 추적 패널에 연결한 결과, 가입·로그인 화면 정리와 비밀번호 최소 8자, 조회 카드의 꺾은선그래프와 세로축 규칙을 기록했다. [14절](wiki/decisions/commercial-district-chat-handoff.md#14)에는 업종 비율 질문에 지도가 반복되던 원인과 외식 업종 구성 조회, 쓰론에 질문 6개를 보내 관찰한 처리 방식, 모델 회사에 묶이지 않는 웹 검색 답변의 설계를 남겼다. 웹 검색은 구현했으나 네이버 검색 키 발급 전이라 실제 호출 검증과 배포는 하지 않았다. [개발 로드맵](wiki/research/commercial-district-site-fit.md#5)과 [제품 구상](wiki/ideas/startup-site-watch.md)의 구현 상태를 고쳤다.

* **Update** — [자리봄 개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md#12)에 일별 생활인구로 모든 동의 4주 상승 여부를 주마다 판정해 기록하는 규칙과 첫 판정 결과(9개 주 652건), 과거 자료 실험과의 대조, 해석할 때의 주의점을 추가했다. 첫 예약 수집은 약 3시간 늦게 시작해 성공한 것으로 [11절](wiki/decisions/commercial-district-chat-handoff.md#11)을 정정했다. [개발 로드맵](wiki/research/commercial-district-site-fit.md#5)에 기능별 구현 상태를, [제품 구상](wiki/ideas/startup-site-watch.md)에 판정 기록의 범위를 반영했다.

* **Update** — [자리봄 개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md#11)에 첫 예약 수집이 시작되지 않은 경과와 설정 점검 결과, 수동 실행으로 보충한 5개 자료의 적재 결과, 다음 확인 시점을 기록했다. [수정한 문제](wiki/decisions/commercial-district-chat-handoff.md#6)에 대화 지도의 핀 중복 원인과 수정·운영 확인을 추가했다.

* **Update** — [자리봄 개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md#11)에 분기 추정매출·점포와 고객 조건 9가지의 분기 평균 생활인구를 매주 수집해 회원의 대화와 두 지도에 연결한 결과를 기록했다. 서울시 정정본과 7월 말 파일 형식 변화, 내장 자료와의 대조, 운영 검증 수치를 남겼다. [제품 구상](wiki/ideas/startup-site-watch.md)과 [개발 로드맵](wiki/research/commercial-district-site-fit.md#6)의 자료 기준 시점을 고쳤다.

## 2026-12-17

* **Update** — [자리봄 서울 상권 데이터 운영 기록](wiki/decisions/commercial-district-chat-handoff.md#10)에 GitHub Actions 예약, Supabase 적재 57,558행 대조와 일반음식점 재실행 결과를 기록했다. [제품 구상](wiki/ideas/startup-site-watch.md)과 [개발 로드맵](wiki/research/commercial-district-site-fit.md#6)에 서교동 고객층 비교와 회원별 변화 감지의 남은 범위를 반영했다.

* **Update** — [자리봄 추천 개발 로드맵](wiki/research/commercial-district-site-fit.md#5)에 기존 7개 기능의 우선순위와 [자료 수집·변경 감지를 먼저 시작하는 제안](wiki/research/commercial-district-site-fit.md#6)을 구분해 기록했다. [제품 구상](wiki/ideas/startup-site-watch.md)에서 첫 수집 실험과 발송 전 검증 기준을 연결했다.

* **Creation** — [사람이 많은 동네에서 내 가게가 버틸 자리까지](wiki/research/commercial-district-site-fit.md)에서 상권 분석 영상과 게시글 5개를 검토하고 서울 4개 업종의 생활인구와 점포당 추정매출 순위를 대조했다. 제품 구상과 사업계획서에 매물별 주문량·처리 능력·반복 답사 검증을 제안했다.

* **Update** — [자리봄 운영 사이트](https://jaribom-two.vercel.app/)를 [제품 구상](wiki/ideas/startup-site-watch.md)에 연결했다. [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md#8)에 GitHub와 Vercel 자동 배포, 미리보기 격리, 회원 초기화 오류 수정, 운영 검증 결과와 롤백 절차를 기록했다.

* **Update** — [자리봄 개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md)에 Gemini 후속 질문과 진행 표시, 독립 로그인, SQLite·Supabase 저장 검증 결과와 Vercel 배포 전 점검 사항을 기록했다. [제품 구상](wiki/ideas/startup-site-watch.md)에 회원이 다른 브라우저에서 이어갈 수 있는 작업과 자동 관찰의 남은 범위를 반영했다.

## 2026-12-16

* **Update**: [자리봄 Codex 질문 실험](wiki/experiments/commercial-district-codex.md)에 30문항의 검증 결과와 재생 한계를 기록했다. [개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md)를 비공개 저장소 기준으로 바꾸고, 검색 범위와 비교 후보의 분리 및 작업 과정 표시를 제품 문서에 반영했다.

* **Creation**: [자리봄 개발 인수인계](wiki/decisions/commercial-district-chat-handoff.md)에 로컬 복원·빌드 방법, 코드와 데이터 구조, Chrome 테스트 결과를 기록했다. 두 후보 비교 후 추적 범위가 좁아지는 현상과 연령·지역 해석 문제의 재현 절차, 후속 검증 기준을 추가했다.

* **Update**: [자리봄 대화형 시안 점검](wiki/decisions/commercial-district-chat-layout.md)에 네 화면 폭에서 검증한 동작과 후속 질문, 추적 저장, 보고서 출력 결과를 남겼다.

* **Creation**: [자리봄 대화 중심 레이아웃 구현안](wiki/decisions/commercial-district-chat-layout.md)에 쓰론에서 확인한 동작과 자리봄의 지도 확대, 대화 기록, 추적 패널, 모바일 검증 기준을 정리했다.

* **Update**: [자리봄 상권 검색 프로토타입과 대화형 AI 사용 흐름](wiki/experiments/commercial-district-prototype.md)에 카페·한식 검색 결과와 지도·임차비 비교·저장 조건 재계산을 기록했다. [제품 구상](wiki/ideas/startup-site-watch.md)과 [사업계획서](wiki/decisions/commercial-district-business-plan.md)에 기능 점검 결과와 대화형 AI 설계, 남은 고객 검증을 구분했다.

* **Update**: [서울 생활인구·매출·경쟁과 임대료 검증 8가지](wiki/experiments/commercial-district-sales.md)를 추가하고 제품 구상과 사업계획서에 목표층 탐색, 기존 매출 대조, 직접 입력하는 임차 조건을 중심으로 화면을 검증할 근거를 남겼다.

* **Update**: [상권 AI 제품 구상](wiki/ideas/startup-site-watch.md)에 Discovery·Monitoring·Prediction을 고객별 혜택과 연결하고 차별화 가설, 관찰 결과, 미결정을 구분했다. [사업계획서](wiki/decisions/commercial-district-business-plan.md)에 첫 판매부터 예측 검증까지 단계별 투자 기준을 추가했다.

* **Update**: [상권 AI 사업계획서](wiki/decisions/commercial-district-business-plan.md)에 [숙박 창업자·중개업자 수요](wiki/research/commercial-district-lodging.md)와 [서울 427개 동 주간·심야 비교](wiki/experiments/commercial-district-night.md)를 연결했다. [도시민박업 계약 전 확인](wiki/research/commercial-district-permits.md)은 주소 조회와 서류·현장 확인을 구분해 후속 기능으로 기록했다.

## 2026-12-15

* **Creation**: [대화형 상권 AI 사업계획서](wiki/decisions/commercial-district-business-plan.md)에 첫 유료 상품, 1인 운영 손익과 12주 검증 기준을 제안했다. [고객·시장 조사](wiki/research/commercial-district-demand.md)에 서울 개업 자료와 여러 채널의 이용 제약을 정리하고 [성수·서촌 사례](wiki/experiments/commercial-district-viral.md)에서 사후 관찰과 사전 예측 시험을 분리했다. [제품 구상](wiki/ideas/startup-site-watch.md)에 발견·관찰·예측을 연결했다. 가격과 구현은 미확정이다.

* **Update**: [대화형 상권 AI](wiki/ideas/startup-site-watch.md)에 [생활인구 실험 6가지](wiki/experiments/commercial-district-backtest.md)를 근거로 고객층 검색과 답사 후보 비교를 먼저 시험하는 방안을 정리했다. 지역 범위와 연휴에 따른 알림 빈도의 한계, 실제 답사·결제·매출에 대한 검증 과제를 명시했다. 구현 순서는 제안 단계다.

* **Creation**: [서울 생활인구 실험 6가지](wiki/experiments/commercial-district-backtest.md)에서 목표층 증가와 전체 인구 감소, 주중·주말 구성, 순위 진입, 다섯 조건의 신규 후보와 후속 2주·4주 지속성을 검증했다. [상권 AI 구상](wiki/ideas/startup-site-watch.md)과 [신당동 실험](wiki/experiments/commercial-district-watch.md), [공개 데이터 조사](wiki/research/commercial-district-data-sources.md)에 결과를 연결했다. 실제 고객 행동과 지불 의사는 미검증이다.

* **Update**: [대화형 상권 AI](wiki/ideas/startup-site-watch.md)에 내·외국인 전체를 대상으로 고객 조건을 저장해 새 후보를 찾는 구상을 반영했다. [경쟁 서비스](wiki/research/commercial-district-ai-services.md)에서 서울시 순위를 직접 조회하고 U+ 비가입자 이용, 마이프차 AI의 추천 대상, 오픈업 PRO 요금과 소상공인365 구독 범위를 확인했다. [공개 데이터](wiki/research/commercial-district-data-sources.md)에 250m 격자 자료의 제약을 보완하고 [신당동 관찰과 실험안](wiki/experiments/commercial-district-watch.md)을 [우선순위 비교](wiki/research/idea-priorities.md)에 연결했다. 제품 구현과 판매는 미정이다.

* **Creation**: [1인 개발자의 아이디어 비교](wiki/research/idea-priorities.md)에 여섯 제품 구상과 입시·부동산 조사를 검토하고, 투자 근거 복기와 카톡 운영 보고서의 검증 순서 및 중단 조건을 제안했다. [채용 서비스 조사](wiki/research/hiring-company-alert-services.md)에 지원아·SEARCHJOB과 앱 이용 지표를 보완하고 웹 방문 횟수와 월간 이용자의 비교 한계를 정정했다. 제품 선택과 구현은 미정이다.

* **Capture**: 사용자가 살펴본 [예비 창업자용 상권 후보지 감시 구상](wiki/ideas/startup-site-watch.md)을 새로 만들었다. 대상과 형태, 수집이 핵심이라는 관점, 최신 자료가 가장 중요하다는 기준은 사용자가 밝힌 것으로, 후보지 감시라는 키워드와 세 가지 이점, 임대 조건을 사용자 입력으로 채우는 방식은 Claude의 제안으로 구분했다. 만들지 여부는 미결정으로 남겼다. [공개 데이터 조사](wiki/research/commercial-district-data-sources.md)에 데이터 종류별 확보 가능성과 최소 지역 단위, 카드 매출·임대료·권리금의 경로, 신당역 상권의 2024~2026년 개업·폐업 실측값을 적었다. 분기 집계와 인허가 기준의 건수가 두 배쯤 다르고 이유를 확인하지 못했다는 점, 인허가 자료를 공식 API가 아닌 포털 내려받기로 받았다는 점을 한계로 남겼다. [기존 서비스 조사](wiki/research/commercial-district-ai-services.md)에 소상공인 AI 도우미에 12개 질문을 넣어 본 결과와 민간 서비스의 공개 지표를 적었다. [부동산 분야 조사](wiki/research/real-estate-vertical-ai-services.md)를 새로 만들었다. [개념 정리](wiki/concepts/vertical-proactive-agent.md)에 수집과 전달의 구분을 추가하고, [탐색 방향](wiki/decisions/vertical-proactive-agent-search.md)에 후속 논의와 Claude의 도메인 비교 의견을 적었다. 선별 기준 표는 고치지 않았다.

## 2026-12-14

* **Capture**: 사용자가 아이디어 탐색을 [버티컬 도메인의 선제형 에이전트](wiki/decisions/vertical-proactive-agent-search.md)로 넓히기로 한 결정과, 시장 규모·선점 여부로 도메인을 고르자는 사용자 제안, 그에 대한 검토 의견과 선별 기준 초안을 기록했다. 도메인 후보 여섯 개는 조사 전 제안으로 표시했다. [용어 정리](wiki/concepts/vertical-proactive-agent.md)에 버티컬 AI·에이전트·선제형의 구분과 직행을 선제형으로 볼 수 있다는 사용자 지적에 따른 정정을 적었다. [입시 분야 조사](wiki/research/admissions-vertical-ai-services.md)를 새로 만들었다. [채용 유사 서비스 조사](wiki/research/hiring-company-alert-services.md)에는 직행의 트래픽 근거와 로그인 후 확인한 알림 설정·에이전트 동작·한계를 추가하고, 관심 기업 알림을 확인하지 못했다는 앞선 기록을 정정했다. [채용 구상](wiki/ideas/hiring-intelligence.md)의 대상을 사용자 결정대로 개발자와 PM/PO로 고치고, [명세서](wiki/decisions/hiring-intelligence-spec.md)와 [인수인계](wiki/decisions/hiring-intelligence-handoff.md)의 안내문을 갱신했다. 채용 알림 MVP의 구현 여부는 미결정으로 남겼다.

* **Capture**: 사용자가 정한 방향 수정을 [채용 서비스 구상](wiki/ideas/hiring-intelligence.md)에 기록했다. 대상을 IT 기업 전 직무로 넓히고, 알림의 중심을 관심 기업의 새 공고로 옮기며, MVP는 지원 회사 목록에서 고르는 화면으로 시작한다. 추가 요청, 조건 구독, 이메일 알림, 직무 분류는 제안으로 구분했다. [유사 서비스와 이용 규모 추정](wiki/research/hiring-company-alert-services.md)을 새로 만들어 같은 형태의 앱 네 곳과 사라지거나 바뀐 세 사례, 직행·포털·링크드인의 대안, 소규모 웹 서비스 네 곳의 재확인 결과를 적었다. 앱스토어 평가 수와 다운로드 구간은 이용자 수가 아니며 AI 도구 사용 여부는 확인할 수 없다는 한계를 명시했다. [경쟁사 조사](wiki/research/hiring-competitors.md)의 잡 트렌드 접속 상태를 고치고, [명세서](wiki/decisions/hiring-intelligence-spec.md)와 [인수인계](wiki/decisions/hiring-intelligence-handoff.md)에 수정 전 방향으로 쓰였다는 안내를 넣었다. 명세 본문은 고치지 않았다.

* **Creation**: [채용 공고 변화 알림 MVP 인수인계](wiki/decisions/hiring-intelligence-handoff.md)에 전용 Supabase 프로젝트 생성과 접속 점검, 합성 데이터 용량 추정, 로컬 환경과 개발 재개 순서를 기록했다. [설계 명세서](wiki/decisions/hiring-intelligence-spec.md)와 [아이디어](wiki/ideas/hiring-intelligence.md)에서 연결했다. 사용자 요청에 따라 구현은 시작하지 않았다.

* **Creation**: [채용 공고 변화 알림 MVP 개발 설계 명세서](wiki/decisions/hiring-intelligence-spec.md)에 로컬 구현 순서, 운영 계정 확인 방법, 데이터 모델, 동기화와 알림 규칙, API 및 인수 기준을 정리했다. [아이디어](wiki/ideas/hiring-intelligence.md)와 조사·실험 문서에서 연결했다.

* **Creation**: [채용 공고 변화 분석 구상](wiki/ideas/hiring-intelligence.md), [경쟁사 검토](wiki/research/hiring-competitors.md), [국내 채용 데이터와 조건부 요청 실측](wiki/research/hiring-data-sources.md), [4주 실험안](wiki/experiments/hiring-alert-pilot.md)을 연결했다. 기능과 이용 실적, 기술적 조회와 이용 권한, 측정 결과와 미실행 계획을 구분했다.

## 2026-12-09

* **Update**: 사용자 요청으로 [사업계획서](wiki/decisions/investment-app-business-plan.md) 제목을 ‘투자 실패 확률을 낮춰주는 투자관리 솔루션 초안’으로 변경했다. 기록과 복기를 통해 같은 실수를 줄인다는 슬로건을 추가하고 사업 요약·카탈로그 제목을 맞췄다.

* **Update**: 체크리스트 점검 결과를 사용자 결정에 따라 [사업계획서](wiki/decisions/investment-app-business-plan.md)에 반영했다. 제출 전 항목에 자금 소요·조달 계획, 시세 데이터 출처·비용·이용 조건, 첫 학습 자료 목록·이용 권리를 추가하고, 개발 경력 항목은 연차와 역할만 기재한다는 결정에 맞춰 문구를 고쳤다. 2-3에 기술 구성 네 부분과 종가 데이터 의존성 한 단락을 넣고, 요약 표의 복기 화면 이름을 시안과 같은 "복기하기"로 맞췄다. 공개 운영에 맞춰 작성 근거 문단과 [투자 앱 구상](wiki/ideas/investment-dashboard.md)·[README](README.md)의 이전 개인 위키 이름을 본문에서 빼고 렌더링되지 않는 주석으로 옮겼다. 3-3 가정값과 멘토 조사 문서의 실명 공개 여부는 사용자 결정 전이라 바꾸지 않았다.

* **Update**: 사용자 요청으로 [사업계획서](wiki/decisions/investment-app-business-plan.md) 4-1의 소개를 소프트웨어 엔지니어로서 초기 제품의 설계·개발·운영과 피드백 반영을 직접 수행할 수 있다는 내용으로 수정했다.

* **Update**: 사용자 요청으로 [사업계획서](wiki/decisions/investment-app-business-plan.md)의 연차별 계획을 사업 시작 후 1·2·3분기 기준으로 변경했다. 개발·시장 진입 일정을 맞추고 매출을 월 구독료 × 분기 평균 구독자 × 3개월로 재계산했다. 가입자 수·전환율은 기존 가정을 유지하되 분기 내 달성 가능성은 검증 전임을 명시했다.

* **Update**: 사용자 요청으로 [사업계획서](wiki/decisions/investment-app-business-plan.md)의 작성자를 가리키는 대표자·창업자·사용자 표현을 저는·제 중심의 1인칭 문체로 수정했다.

* **Update**: 사용자 요청으로 [사업계획서](wiki/decisions/investment-app-business-plan.md)의 ‘3-4. 자금 소요와 조달 (예시)’ 항목과 예산표·조달 설명을 삭제했다.

* **Update**: 사용자 요청으로 idea-wiki 공개 운영과 GitHub Pages 자동 배포를 설정했다. `main` 푸시 시 정적 위키를 빌드·배포하며, [사업계획서 웹 주소](https://yongjin5184.github.io/idea-wiki/wiki/decisions/investment-app-business-plan.html)를 README에 추가했다. 공개 운영 규약을 갱신하고 기존 커밋 이력은 유지했다.

* **Update**: 제출용 문체 요청에 따라 [사업계획서](wiki/decisions/investment-app-business-plan.md)의 본문·서술형 제목·심사 문답을 합니다·입니다체로 통일했다. 표와 체크리스트의 간결한 항목명, 기존 수치·출처·가정 표시는 유지했다.

* **Update**: [사업계획서](wiki/decisions/investment-app-business-plan.md)와 [1단계 시안](wiki/assets/investment-app-screens/index.html)의 문장을 핵심부터 짧게 정리했다. PSST와 세 화면 흐름은 유지하고 작성 경위는 부록으로 이동했다. 대표자 경력은 두 문단으로 축약했다. 시안은 출처·계산 상세를 접고, 용어와 예시 날짜를 통일했다. 기존 통계의 출처와 가정 표시는 유지했으며 새 시장·법률 조사는 수행하지 않았다.

## 2026-12-08

* **Update**: [투자 학습·복기 앱 사업계획서 초안](wiki/decisions/investment-app-business-plan.md)의 목표 시장 통계를 뉴스 인용에서 한국예탁결제원 원문 보도자료로 교체했다. 2026-03-18 주식 소유자 현황(PDF)에서 실질 소유자 14,558,479명·개인 14,423,340명·20~40대 48.7% 를, 2025-10-27 3분기 외화증권 보관 및 결제금액(HWP)에서 외화주식 1,660.1억 달러·미국 비중 93.7% 를 확인했다. 게시판 검색 기준 2025년 연간 외화증권 자료는 없어 3분기 자료를 최신으로 두고, 뉴스가 인용하던 월별 수치는 세이브로에서 직접 확인하도록 남겼다.

* **Creation**: [투자 앱 1단계 화면 시안](wiki/assets/investment-app-screens/index.html)을 추가했다. 설명 보기·판단 기록·복기 알림 3장을 모바일 웹 기준 HTML 로 그렸고, 종목·수치는 예시 데이터이며 자산 연동·주문·권고는 화면에 넣지 않았다. [시각 자료 목록](wiki/assets/README.md)과 [사업계획서 초안](wiki/decisions/investment-app-business-plan.md)의 2-1·체크리스트에 연결했다. PNG 스냅샷은 Playwright 미설치로 등록하지 않았다.

* **Update**: [투자 학습·복기 앱 사업계획서 초안](wiki/decisions/investment-app-business-plan.md)의 대표자 역량을 interview-wiki 의 이력서 정리에서 요약해 채웠다. 11년차 백엔드, 결제 승인·취소·대사 운영, 포인트 잔액 정본·조회 분리, 쿠폰 도메인 분리, 파트장 경험까지만 적고 회사명·규모 수치·개별 기간은 넣지 않았다. 사업계획서는 이력서가 아니라는 사용자 요청을 반영했다.

* **Creation**: [투자 학습·복기 앱 사업계획서 초안](wiki/decisions/investment-app-business-plan.md)을 추가했다. 아이디어 4건을 창업자 적합성·검증 비용·규제·시장·경쟁으로 비교한 뒤 사용자가 투자 앱을 사업계획서 대상으로 선택했다. 문제인식·실현가능성·성장전략·팀 구성의 PSST 구조로 기존 조사·실험 문서를 재구성했고, 예탁결제원 주식 소유자 통계와 해외주식 보관액을 뉴스 보도 기준으로 인용했다. 1단계에서 마이데이터·주문·자문을 제외한 범위, 가격·전환율·재무 수치는 가정이며 사업화 착수·지원사업 제출은 미결정으로 구분했다. [투자 앱 구상](wiki/ideas/investment-dashboard.md)에 링크를 추가했다.

* **Capture**: [카카오톡 대화 분석 서비스](wiki/ideas/kakao-chat-analyzer.md), [경쟁·가격 조사](wiki/research/kakao-chat-market.md), [첫 결제·반복 사용 검증 계획](wiki/experiments/kakao-chat-paid-report.md)을 추가했다. 12월 7~8일 공유 대화와 브레인스토밍의 기능 우선순위, 맥 테스트 방안, 기존 서비스의 웹 제공과 가격 확인, API 제약, 운영자 주간 보고서 가설을 기록했다. 개발 기간·가격·실험 기준은 제안이며 고객군 선택·앱 테스트·인터뷰·결제는 미실행으로 구분했다.

* **Capture**: [투자 앱](wiki/ideas/investment-dashboard.md)과 [글로벌 셀럽 여행 앱](wiki/ideas/celebrity-travel.md)의 브레인스토밍을 별도 문서로 정리했다. 투자 앱의 탐색 배경·확정 방향·미결정·후속 [포지셔닝/SWOT](wiki/research/investment-app-positioning.md)을 연결하고 기존 HTML을 보존했다. 여행 앱은 국내 데이트에 한정하지 않는다는 정정과 협업 네트워크 제약을 반영했다. 출처가 보존되지 않은 경쟁사 수치·기업 경력은 확정하지 않았으며 새 시장·법률 조사나 사용자 최종 결정으로 기록하지 않았다.

* **Capture**: [디저트 큐레이션 커머스 구상](wiki/ideas/dessert-curation-commerce.md), [시장·경쟁 조사](wiki/research/dessert-commerce-market.md), [크리에이터 후보](wiki/research/dessert-creator-candidates.md), [첫 판매 실험 계획](wiki/experiments/dessert-first-sale.md)을 추가했다. 12월 7~8일 브레인스토밍의 사용자 의도, 매칭 플랫폼으로 피봇하지 않는다는 정정, 빵순이 성과 미확인과 Goldbelly 지표의 한계, 창업자의 현재 자원·제약을 기록했다. 가격·예산·성과 목표는 예시이며 제휴·실험·매출은 아직 없음을 명시했다.

## 2026-12-03

* **Capture**: [멘토 공개 경력과 조 선택 검토](wiki/research/restartup-hanseong-mentors.md)를 추가했다. 8명의 확인된 활동과 미확인 경력을 구분하고, 기존 C조 추천을 수정한 이유와 F조·B조 추천, 조 구성, 멘토링 질문과 신청 문구 초안을 기록했다. 사용자의 최종 선택·신청 제출은 미완료로 명시하고 투자앱 구상에 연결했다.

* **Capture**: [국내외 경쟁 서비스 조사](wiki/research/investment-app-competitors.md)를 추가했다. 더리치·증권플러스·알파스퀘어·뱅크샐러드·핀트·토스와 해외 6개 서비스의 공식 안내 기능, 제약, 출처를 정리하고 [투자앱 구상](wiki/ideas/investment-dashboard.md)과 연결했다. 국내 경쟁 서비스와 기존 매매일지를 반영해 차별화 가설을 보완했으며 직접 사용·수요 검증은 미완료로 명시했다.

* **Creation**: 사용자 요청으로 비공개 Idea Wiki를 생성했다. interview-wiki의 카탈로그·본문·원본 자료·관리 규약 구조와 정적 HTML 레이아웃을 바탕으로 아이디어·조사·개념·실험·결정 분류를 구성했다. [자산 통합과 투자 학습 앱 구상](wiki/ideas/investment-dashboard.md)을 복사하고 이 저장소의 경로와 관리 상태에 맞게 갱신했다. 원본 interview-wiki는 변경하지 않았다.
