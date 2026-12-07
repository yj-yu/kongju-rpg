# ACTIVE WORK

## RIG-004 / QA-001 P0 — verify (2026-12-06)
- 기준 main 632e8a386de3ef5590fdcb17bf804362a949cb47, 열린 PR 0. Pages [47631744351](https://github.com/yj-yu/kongju-rpg/actions/runs/47631744351) build/deploy 성공(마지막 확인 공개판). 단, [QA 47631744489](https://github.com/yj-yu/kongju-rpg/actions/runs/47631744489)에서 server 37/37 및 실제 PC/mobile avatar/wardrobe 통과, 차량은 양쪽 모두 거리 309.519m(허용 150m) 단언 실패로 입력 전 중단. 열린 안내창 없음, blocked=false.
- 변경 main 0b754a31b5bd6a6984d252a4d063034f9523c97b: campus-traffic.js parked만 (-205,-197), yaw=-0.39884173045761406으로 이동. 정문 시작점과의 계산 거리 70.328m. OSM 기반 기존 campus.json blob 152f8a33bc8bdce248649eaa04e2342d44dce1d7의 국제교육원 인근 parking 폴리곤 사용, 실제 지정 주차면이 아닌 게임용 차량 자리. 기존 차도 고리, 인파 설정, 지도와 학교 설정 보존.
- 기존/수정 스크립트 JS 파싱/실행 및 64개 단언(거리, 동일 나머지 데이터, 주차면/캠퍼스 경계/건물 미중첩 및 보간 지형 표본 기울기) 통과. 실제 엔진 충돌과 진입/하차는 미검증. 로컬 GitHub DNS 오류로 브라우저 재실행 불가. 기존 회귀 기준 150m 및 실제 입력 검사 변경 없음.
- 새 [QA 47633517668](https://github.com/yj-yu/kongju-rpg/actions/runs/47633517668), [Pages 47633517730](https://github.com/yj-yu/kongju-rpg/actions/runs/47633517730) 최초 조회 queued. 새 배포 성공으로 계산하지 않음.
- 다음 한 가지: 해당 QA의 실제 E/터치 탑승과 안전 하차 결과 및 Pages SHA 확인. 실패하면 원인 수정부터. 다른 대학으로 추가 이식 보류. 실제 주행, 두 클라이언트, 실기기 FPS, 캡처 직접 열람 미검증.
- 보호: 기존 세이브, 학교 지도/퀘스트, 공용 엔진/캐릭터, 차량 물리, 워크플로 및 스케줄. 새 세션 초기화 확인 없음.
- 공용 큐: https://github.com/yj-yu/univ-rpg/blob/main/docs/WORK-QUEUE.md

## 학교 콘텐츠/현실화 (2026-12-07)
- 중앙도서관, 제1과학교육관 층수 보정 및 오픈 사이언스 역할/대사 추가. 출처, 검증, 다음 과제: `docs/SINGWAN-2026-12-07.md`. 차량 QA는 위 항목 유지. 실제 플레이 미검증.
