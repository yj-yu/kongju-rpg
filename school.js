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
