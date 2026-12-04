/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   지도는 국립공주대학교 신관캠퍼스(OSM way 354075209). start 는 공주대학로 정문 안쪽, yaw 는 정문에서 이어지는 길을 따라 캠퍼스 안을 본다.
   shuttleStops: 교내 셔틀(campus-gta.js) 정류장 [id, 한국어, English, 건물 이름, 건물이 없을 때 좌표, 길에서 떨어진 거리]. */
window.SCHOOL = {
 "id": "kongju",
 "short": [
  "공주대",
  "KNU Gongju"
 ],
 "full": [
  "국립공주대학교",
  "Kongju National University"
 ],
 "campus": [
  "신관캠퍼스",
  "Singwan campus"
 ],
 "start": [
  -240,
  -136
 ],
 "yaw": 0.67,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "신관동 산책러",
   "Singwan-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "곰 동상 단골",
   "Bear Statue Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "천문대 밤샘러",
   "Observatory Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "금강 건너 백제 안내자",
   "Baekje Trail Guide"
  ],
  [
   30,
   "공주대 전설",
   "KNU Gongju Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 찾아가기",
    "Visit the Central Library"
   ],
   "rx": "중앙도서관|자료도서관",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "union",
   "t": [
    "학생회관 세 곳(제1, 제2, 웅비)",
    "Three student unions (1, 2 and Ungbi)"
   ],
   "rx": "학생회관",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "edu",
   "t": [
    "사범대 길 네 곳(사범대학, 사범대학관, 제1, 제2과학교육관)",
    "Education row: four buildings"
   ],
   "rx": "사범|과학교육관",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "art",
   "t": [
    "음악관, 무용관, 생활미술관 둘러보기",
    "Tour the Music, Dance and Applied Art halls"
   ],
   "rx": "음악관|무용관|생활미술관|종합전시실",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "museum",
   "t": [
    "공주대학교 박물관 들르기",
    "Drop by the university museum"
   ],
   "rx": "박물관",
   "goal": 1,
   "xp": 60
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기(드림하우스, 은행사, 홍익사, 해오름집)",
    "Tour three dorms"
   ],
   "rx": "생활관|은행사|홍익사|해오름집",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 4곳",
    "4 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "dorms",
   "t": [
    "기숙사 4곳 산책",
    "Stroll past 4 dorms"
   ],
   "kind": "dorm",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "libs",
   "t": [
    "도서관 2곳 모두 들르기",
    "Stop by all 2 libraries"
   ],
   "kind": "library",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "qengr",
   "t": [
    "공학 계열 건물 3곳",
    "3 engineering buildings"
   ],
   "rx": "공학|공대|IT|정보|전자|기계|컴퓨터",
   "goal": 3,
   "xp": 75
  }
 ],
 "testBuilding": "중앙도서관",
 "brand": "KNU",
 "shuttleStops": [
  [
   "lib",
   "중앙도서관",
   "Central Library",
   "중앙도서관",
   null,
   3.5
  ],
  [
   "union",
   "제1학생회관",
   "Student Union 1",
   "제1학생회관",
   null,
   3.5
  ],
  [
   "hq",
   "대학본부",
   "University Headquarters",
   "대학본부",
   null,
   3.5
  ],
  [
   "edu",
   "제2과학교육관",
   "Science Education Hall 2",
   "제2과학교육관",
   null,
   3.5
  ],
  [
   "sci",
   "자연과학관",
   "Natural Sciences Hall",
   "자연과학관",
   null,
   3.5
  ],
  [
   "edu2",
   "사범2호관",
   "Education Hall 2",
   "사범2호관",
   null,
   3.5
  ],
  [
   "lab",
   "산학연구관",
   "Industry-Academia Research Hall",
   "산학연구관",
   null,
   3.5
  ]
 ]
};
document.documentElement.style.setProperty("--c1", "#00427a");
document.documentElement.style.setProperty("--c2", "#c8a24a");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#00569c",
  "accent": "#ffd166"
 },
 "mascot": {
  "kind": "bear",
  "body": "#9a6a3e",
  "name": [
   "크눙이",
   "Keunungi"
  ],
  "about": [
   "공주대 마스코트 크눙이는 학교 상징동물 곰을 새롭게 다듬은 캐릭터예요.",
   "Keunungi is a refreshed take on Kongju's symbol animal, the bear."
  ],
  "lines": [
   [
    "곰나루 전설 알아요? 공주는 원래 곰의 고장이에요.",
    "Know the Gomnaru legend? Gongju has always been bear country."
   ]
  ],
  "source": "https://dhnews.co.kr/news/view/1065598243373116",
  "emoji": "🐻"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-240, -120], "name": ["공주대학교 정문", "KNU Main Gate"], "plate": ["국립공주대학교", "KONGJU NATIONAL UNIVERSITY"], "about": ["신관캠퍼스 입구는 따로 문을 세우지 않았어요. 차단기와 작은 부스, 길가의 흰 화분이 맞아 줘요.", "The Singwan campus entrance has no gate frame. A barrier booth and white flower planters along the road greet you."], "w": 8, "parts": [{"t": "box", "s": [6, 1.4, 1], "p": [-10, 0.7, 1], "c": "#c9c4b8", "r": [0, 0, 0]}, {"t": "plate", "s": [4.800000000000001, 0.588], "p": [-10, 0.77, 1.52], "bg": "#c9c4b8", "fg": "#21406e", "ry": 0}, {"t": "box", "s": [1, 2.2, 1], "p": [0, 1.1, 3], "c": "#ecebe6"}, {"t": "box", "s": [0.25, 1.1, 0.25], "p": [0.8, 0.55, 3], "c": "#e3b21c"}, {"t": "box", "s": [4, 0.1, 0.1], "p": [2.8, 1.0, 3], "c": "#e3b21c"}, {"t": "cyl", "s": [0.5, 0.35, 0.6, 10], "p": [6, 0.3, -3], "c": "#f2f2ee", "rep": [4, 0, 0, -4]}, {"t": "ball", "s": [0.45, 1], "p": [6, 0.8, -3], "c": "#e9a23b", "rep": [4, 0, 0, -4], "k": [1, 0.6, 1]}]},
 {"id": "bear", "kind": "animal", "at": [-231, -148.1], "name": ["곰 동상", "Bear Statue"], "about": ["공주의 곰나루 전설과 상징물 크눙이를 떠올리게 하는 곰 동상이에요.", "A bear statue that recalls Gongju's Gomnaru legend and the mascot Kneungi."], "animal": {"kind": "bear"}, "bronze": "#6b5233", "size": 2.8}
];

/* 교내 셔틀 이름(vehicles.js). 정류장은 위 shuttleStops(게임용으로 정한 자리)를 그대로 쓴다 */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["알밤 막걸리빵", "Chestnut rice bread", "🌰", 1.2, 80], ["국밥", "Rice soup", "🍲", 1.13, 180]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 외벽 재료를 적은 공개 자료는 찾지 못함. 생활관 동(은행사, 홍익사, 한림사, 해오름집, 비전하우스, 드림하우스)만 기숙사로 맞추고 섞기는 80년대 국립대 캠퍼스 기본값에 가깝게 둠 로드뷰(2026-12-04): 중앙도서관은 흰 석재판 벽에 푸른 곡면 커튼월, 둘레 건물도 흰 칠 벽이 많음.
window.SCHOOL.facades = { mix: {ribbon:.45, brick:.3, stone:.15, glass:.1}, names: [["도서관", "glass"], ["한림사|비전하우스|드림하우스|은행사|홍익사|해오름집", "dorm"]], tint: {ribbon:"#f2f1ee"} };
