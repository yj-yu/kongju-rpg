# HANDOFF: 공주대 RPG

국립공주대학교(Kongju National University) 신관캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(1순위 추천)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/kongju-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 지도: 국립공주대학교 신관캠퍼스. `tools/site.json` 원점 127.1413E 36.4683N, 범위 127.1305~127.1520, 36.4590~36.4775, 캠퍼스 경계 OSM way 354075209. 건물 1523(캠퍼스 안 61). 고도 3.6~129m(캠퍼스는 언덕).
- 학교 설정 `school.js`: 시작은 공주대학로 정문 안쪽 [-240,-136], 학교별 퀘스트(이름 정규식 rx), 칭호, 교내 셔틀 정류장 `shuttleStops`, 셔틀 차체 글자 `brand`.
- 명소(`content/roles.json`): 정문, 곰 동상(OSM attraction), 대운동장(track), 잔디 광장(OSM 광장), 천문대(OSM planetarium). 좌표를 직접 적었다.
- 2026-12-03 KAIST RPG(main cdaf06f)의 GTA식 놀이를 시립대 RPG(UOS-rpg 59a6cd9)와 같은 방식으로 통째로 옮겼다. 원래 공용 엔진의 `gta.js`는 뺐다. 사람 캐릭터 모델, 걷기/점프/주먹(F), 차 타기와 차 뺏기(E), 운전, 경차 세단 SUV 셔틀과 로드스터, 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바.

## 파일
| 파일 | 내용 |
| --- | --- |
| `index.html` | 스크립트 순서: three, config, school, i18n, world, campus-gta, campus-traffic, player, combat, fleet-specs, fleet-roadster, fleet-details, fleet-police-model, fleet-models, fleet-adapter, campus-olev-model, vehicles, wanted, shuttle-job, rpg, ui, roles, main |
| `campus-gta.js` | KAIST 모듈이 기대하는 고리를 이 지도로 채움(시립대 uos-gta.js 에서 옮김): `K.walkHeightAt`, `K.roadAt`(20m 격자), 물 빈 값, 서버 없을 때 `K.net` 빈 함수, `K.createShuttleRoute`(SCHOOL.shuttleStops) |
| `campus-traffic.js` | `window.CampusTraffic`(차 고리 east/west/north/research/clinic/southwest/forecourt, 교차점, 택시, 세워 둔 차, `types` 추가 길 종류)와 `window.CampusPeople`(보행자가 모이는 건물 이름). 고리는 `python3 tools/traffic_loops.py residential,unclassified,service,tertiary,secondary,living_street`로 찾은 것 |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css` | KAIST RPG에서 복사(시립대판과 같음). 바꾼 곳은 시작 위치와 저장 키(SCHOOL), 셔틀 이름, `CampusTraffic`/`CampusPeople` 읽기, vehicles.js makeRoute의 `CT.types`. KAIST 쪽이 고쳐지면 같은 파일을 다시 복사하고 이 차이만 다시 넣는다 |
| `world.js`, `rpg.js`, `roles.js`, `i18n.js`, `main.js` | 지거국 공용 엔진(roles.js는 HUD 한 줄만 KAIST HUD에 맞춤) |
| `tests/boot.js`, `tests/gta.js` | 부팅(데스크톱, 휴대폰 영어판), 차종 넷과 차 뺏기, 운전 |

## 다음 할 일
1. 그래픽: 실제 층수(`site.json` overrides), 정문 모양, 곰 동상 모형, 언덕 지형 다듬기
2. 공주 구도심(공산성, 송산리 고분군) 나들이: 금강 건너 지도 밖이라 별도 구역이나 버스 이동으로
3. 학식 메뉴(공개 자료), 길손 대화(npc.js), 함께 걷기(net.js)를 시립대 RPG에서 옮기기
