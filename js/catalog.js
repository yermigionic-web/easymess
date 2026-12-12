/* HIPREST 2012
   앨범명·발매년도는 album / year 에 넣으면 표에 바로 반영된다. 비어 있으면 "—" 로 둔다.
   나이·한 줄 소개는 members[].age / line.
   가사는 js/lyrics.js.

   이미지는 assets/ 에 있다. 외부 주소는 쓰지 않는다.
   - assets/sl00z-hiphopplayer.png
       인트로 자녹 정지 이미지. 재생 버튼 뒤에 깔린다.
   - assets/karugs-profiles/jae-one-karugs.png
   - assets/karugs-profiles/lilkelly-karugs.png
   - assets/karugs-profiles/taphe+-karugs.png
   - assets/karugs-profiles/jarymane-karugs.png
   - assets/karugs-profiles/sl00z-karugs.png
   - assets/karugs-profiles/kaykayo-karugs.png
   - assets/karugs-profiles/m8bnot-karugs.png
       Karugs 프로필.
   - assets/lil-kelly-blog/blog-image-1.png … blog-image-6.png
       릴 켈리 작업일지. 포스트 순서대로 1장.
   - assets/easy-mess-demo-cd.png
       ENTER 화면의 EASY MESS 마크.
   - assets/easy-mess-mixtape.png
       믹스테잎 탭 카세트.
*/
window.HIPREST = {
  bgmId: "allotrope",
  bgmVolume: 0.3,

  members: [
    {
      id: "jae-one",
      name: "JAE-ONE",
      kr: "원재인",
      age: 22,
      line: "비트 위에 기교 부릴 줄 모르지만, 가사 한 줄에 감정을 허투루 쓰지 않았습니다. EASY MESS의 공동 리더로서 끝까지 살아남는 정통 붐뱁이 뭔지 제대로 들려드리겠습니다.",
      skin: "melon",
      mark: "J",
      fans: 328,
      profile: "assets/karugs-profiles/jae-one-karugs.png",
    },
    {
      id: "lil-kelly",
      name: "Lil Kelly",
      kr: "미카엘라 최",
      age: 29,
      line: "LA 본토 그대로 가져온 Prodigy Products 수장 Lil Kelly! 정통 갱스터·붐뱁의 매운맛이 뭔지 제대로 보여줄게, Sunshine~ 울 크루 애기들도 완소니까 기대하삼^^*",
      skin: "bugs",
      mark: "K",
      fans: 512,
      profile: "assets/karugs-profiles/lilkelly-karugs.png",
    },
    {
      id: "taphe-plus",
      name: "Taphe+",
      kr: "서이수",
      age: 22,
      line: "프로듀서 Mrs.Eve로 먼저 들으셨겠지만, 이번엔 플레이어 taphe+로 인사드립니다. 뻔한 사운드트랙 대신 세련된 R&B 소울과 제 목소리, 가사까지 직접 꽉 채웠으니 제대로 들어봐 주세요.",
      skin: "melon",
      mark: "T",
      fans: 276,
      profile: "assets/karugs-profiles/taphe+-karugs.png",
    },
    {
      id: "jary-mane",
      name: "Jary mane",
      kr: "김찬란",
      age: 21,
      line: "아직도 90년대 붐뱁만 파는 건 아니지? 남들 10년 뒤에나 따라올 일렉트로 사운드랑 오토튠 질감, 내가 지금 바로 들려줄게.",
      skin: "bugs",
      mark: "M",
      fans: 301,
      profile: "assets/karugs-profiles/jarymane-karugs.png",
    },
    {
      id: "sl00z",
      name: "SL00Z",
      kr: "문도원",
      age: 18,
      line: "프로듀서, 천재. 락 스타일을 지향. 인더스트리얼에 힙합. 비트만 제대로 들으세요.",
      skin: "melon",
      mark: "S",
      fans: 447,
      profile: "assets/karugs-profiles/sl00z-karugs.png",
    },
    {
      id: "kay-kayo",
      name: "KAY KAYO",
      kr: "강들",
      age: 20,
      line: "페북 영상으로만 보던 애들 다 드루와~ 시카고에서 넘어온 따끈따끈한 드릴 비트에 홍대 바닥 제대로 뒤집어놓을 준비 끝났으니, 무대 올라가면 에너지로 증명해 드리겠습니다.",
      skin: "bugs",
      mark: "K",
      fans: 389,
      profile: "assets/karugs-profiles/kaykayo-karugs.png",
    },
    {
      id: "m8bnot",
      name: "M8BNot",
      kr: "정솔비",
      age: 19,
      line: "사클에 오래 살면서 파고든 위치하우스랑 클라우드 랩 사운드입니다. 촌스러운 정박 드럼 빼고, 몽환적인 신스 질감이랑 서정적인 가사 위주로 만들엇어요. 이어폰 끼고 들으시는 걸 추천 (˶>⩊<˶)",
      skin: "melon",
      mark: "M",
      fans: 264,
      profile: "assets/karugs-profiles/m8bnot-karugs.png",
    },
  ],

  /* 배열 순서가 2012 컴필레이션 트랙 순이다. */
  tracks: [
    {
      id: "sinchon",
      title: "08신촌",
      members: ["jae-one"],
      src: "songs/JAE-ONE/08신촌.mp3",
      duration: 235,
      album: "08신촌",
      year: "2011",
    },
    {
      id: "free-drinks",
      title: "FREE DRINKS!",
      members: ["lil-kelly"],
      src: "songs/Lil Kelly/FREE DRINKS.mp3",
      duration: 200,
      album: "미카엘라",
      year: "2007",
    },
    {
      id: "blinker",
      title: "깜빡이네",
      members: ["taphe-plus"],
      src: "songs/taphe+/깜빡이네.mp3",
      duration: 255,
      album: "Mrs.Leave",
      year: "2010",
    },
    {
      id: "autopilot",
      title: "오토파일럿 (AUTO-PILOT)",
      members: ["taphe-plus", "jary-mane"],
      src: "songs/taphe+/오토파일럿 (AUTO-PILOT).mp3",
      duration: 220,
      album: "Mix of Marilyn",
      year: "2011",
    },
    {
      id: "gatling",
      title: "개틀링",
      members: ["lil-kelly", "kay-kayo"],
      src: "songs/Lil Kelly/개틀링.mp3",
      duration: 196,
      album: "EASY MESS Compilations vol.1",
      year: "2011",
    },
    {
      id: "crosstalk",
      title: "CROSSTALK",
      members: ["sl00z", "lil-kelly"],
      src: "songs/SL00Z/CROSSTALK.mp3",
      duration: 162,
      album: "EASY MESS Compilations vol.1",
      year: "2012",
    },
    {
      id: "last-train",
      title: "막차",
      members: ["jae-one", "taphe-plus"],
      src: "songs/JAE-ONE/막차.mp3",
      duration: 218,
      album: "Everything in Seoul",
      year: "2012",
    },
    {
      id: "concrete",
      title: "콘크리트",
      members: ["jae-one", "kay-kayo"],
      src: "songs/JAE-ONE/콘크리트.mp3",
      duration: 219,
      album: "Concrete - 싱글",
      year: "2012",
    },
    {
      id: "plastic",
      title: "PLASTIC YOUTH",
      members: ["jary-mane"],
      src: "songs/Jary Mane/PLASTIC YOUTH.mp3",
      duration: 200,
      album: "MJ.wav",
      year: "2010",
    },
    {
      id: "rainforest",
      title: "Rainforest",
      members: ["kay-kayo"],
      src: "songs/KAY KAYO/Rainforest.mp3",
      duration: 260,
      album: "KAYO ISLAND",
      year: "2011",
    },
    {
      id: "standby",
      title: "자리 비움 (Standby)",
      members: ["m8bnot", "jary-mane"],
      src: "songs/M8BNot/자리 비움 (Standby).mp3",
      duration: 213,
      album: "FaceBook",
      year: "2011",
    },
    {
      id: "bowl",
      title: "어항 (Maybe Bowl)",
      members: ["m8bnot"],
      src: "songs/M8BNot/어항 (Maybe Bowl).mp3",
      duration: 209,
      album: "we-R-not",
      year: "2011",
    },
    {
      id: "allotrope",
      title: "ALL0TR0PE",
      members: ["sl00z"],
      src: "songs/SL00Z/ALL0TR0PE.mp3",
      duration: 251,
      album: "EASY MESS Compilations vol.1",
      year: "2012",
    },
    {
      id: "ghost",
      title: "Ghost of Labels",
      members: ["sl00z", "m8bnot"],
      src: "songs/SL00Z/Ghost of Labels.mp3",
      duration: 194,
      album: "SL00STBUSTERS",
      year: "2011",
    },
  ],

  posts: [
    {
      id: "crew",
      date: "2011.05.14 21:14",
      title: "방가방가~!! 드뎌 7명 완전체 결성 완료★",
      image: "assets/lil-kelly-blog/blog-image-1.png",
      likes: 48,
      lines: [
        [{ t: "OMG!! 드뎌 울 레이블 첫 크루 @EASY MESS 멤버 7명이 다 모였음!! ㅠㅠ 감격 그 자체..." }],
        [{ t: "솔직히 다들 개성이 너무 쎄서 매일 내 뒷목 잡게 만들지만 실력만큼은 킹왕짱." }],
        [{ t: "오늘 기념으로 대표님이 족발에 치킨 쐈다!!" }],
        [{ t: "애들아 돈 태워서 앨범 내주는 거니까 정신 바짝 차리자~ 화이팅 아자아자!! ♡" }],
      ],
      tags: [{ t: "ProdigyProducts" }, { t: "EASYMESS" }, { t: "합정반지하" }],
      replies: [
        { m: "jae-one", t: "대표님 감사히 잘 먹었습니다~ ^^. 감사합니다." },
        { m: "kay-kayo", t: "크~ 대표님 클라쓰!! ㅋㅋㅋ 아 근데 방가방가랑 아자아자 좀 제발요 ㅠㅠㅠ" },
      ],
    },
    {
      id: "sl00z",
      date: "2011.05.19 19:08",
      title: "자녹게에서 모셔온 울 막내 천재... 근데 지못미 ㅠㅠ",
      image: "assets/lil-kelly-blog/blog-image-2.png",
      likes: 36,
      lines: [
        [{ t: "자녹게 뒤지다가 사운드가 너무 쇼킹해서 내가 직접 스카우트해 온 " }, { m: "sl00z" }, { t: " 도원이!!" }],
        [{ t: "고2인데 비트 깎는 센스가 Out of mother earth셩..." }],
        [{ t: "그런데 맨날 작업실 구석에서 낡은 노트북만 뚫어져라 쳐다보고 랩 좀 시키려고 하면 한숨부터 쉼;;" }],
        [{ t: "랩할 때 개멋있는데 왜 안 하려는지 진짜 안습 OTL..." }],
        [{ t: "다크서클 좀 어떡할 거니 Sweetie~ ㅠㅠ" }],
      ],
      tags: [{ t: "SL00Z" }, { t: "천재비트메이커" }, { t: "다크서클지못미" }],
      replies: [
        { m: "sl00z", t: "사진 언제찍엇어요? 그리고 저래퍼아니라니까요 랩 시키지 마세요" },
      ],
    },
    {
      id: "kay",
      date: "2011.06.08 18:42",
      title: "페북 스타에서 홍대 무대 씹어먹는 완소 에너지★",
      image: "assets/lil-kelly-blog/blog-image-3.png",
      likes: 29,
      lines: [
        [{ t: "울 크루 공식 분위기 메이커 " }, { m: "kay-kayo" }, { t: " 들이!!" }],
        [{ t: "학교 강의 끝나자마자 땀 뻘뻘 흘리면서 출근하는 성실파임ㅋㅋ" }],
        [{ t: "돈 없어도 편의점 삼각김밥 반씩 나눠 먹는 착한 애기~" }],
        [{ t: "언더에서 페북 스타라고 얕보는 애들 있던데 라이브 한 번 보면 다들 버로우 탈 듯!!" }],
        [{ t: "무대 올라가면 눈빛 바뀌는 거 완전 간지 작살남^^*" }],
      ],
      tags: [{ t: "KAYKAYO" }, { t: "시카고드릴" }, { t: "완소들" }],
      replies: [
        { m: "kay-kayo", t: "저 부끄럽게 이런 거 올리셨네 ㅋㅋㅋ 근데 간지 작살은 좀 너무 옛날 말 아니에요?! ㅋㅋ" },
      ],
    },
    {
      id: "pillars",
      date: "2011.07.14 02:11",
      title: "울 크루 기둥 맏언니 라인!! 고생이 많다 얘들아 ㅠㅠ",
      image: "assets/lil-kelly-blog/blog-image-4.png",
      likes: 33,
      lines: [
        [{ t: "우리 반지하 실질적 가장 " }, { m: "jae-one" }, { t: " 재인이랑, 천재 프로듀서이자 보컬 " }, { m: "taphe-plus" }, { t: " 이수!!" }],
        [{ t: "재인이는 붐뱁 라임 깎는 것도 짱인데 연습실 월세에 공과금까지 다 챙겨서 대표님보다 어른 같음^^;" }],
        [{ t: "이수는 밤새 멤버들 엉망진창 트랙 믹싱하느라 다크서클 내려왔네..." }],
        [{ t: "사람들이 Mrs.Eve만 찾고 타페 랩 안 알아줘서 요즘 좀 예민한데 이수 랩도 진짜 쩔어주니까 다들 귀 기울이삼!! ♡" }],
      ],
      tags: [{ t: "JAEONE" }, { t: "taphe+" }, { t: "MrsEve" }],
      replies: [
        { m: "taphe-plus", t: "대표님, 다음 컴필 크레딧엔 Mrs.Eve 빼고 taphe+로만 올릴래요. 광고 좀 돌려야죠 ㅎㅎ." },
        { m: "jae-one", t: "고생은 무슨… 그래도 항상 감사합니다." },
      ],
    },
    {
      id: "jary",
      date: "2011.08.02 23:40",
      title: "10년 앞서가는 일렉트로 냉미녀... 근데 말 좀 예쁘게 하삼!!",
      image: "assets/lil-kelly-blog/blog-image-5.png",
      likes: 27,
      lines: [
        [{ t: "처음 트랙 듣고 LA 클럽 온 줄 알았던 " }, { m: "jary-mane" }, { t: " 찬란이!!" }],
        [{ t: "오토튠이랑 덥스텝 베이스 만지는 솜씨가 완전 예술임 ㅎㄷㄷ" }],
        [{ t: "근데 자존심이 하늘을 찔러서 싸이퍼 하자고 하면 쿨하게 쌩까고 감;;" }],
        [{ t: "나한테도 가끔 반말 섞어 쓰는데 밉지가 않네ㅋㅋㅋ" }],
        [{ t: "개콘도 안 보냐구 구박할 땐 대표님 좀 멘붕 와 Sweetie~ ^^;;" }],
      ],
      tags: [{ t: "JaryMane" }, { t: "오토튠" }, { t: "냉미녀포스" }],
      replies: [
        { m: "jary-mane", t: "멘붕까지야. 그냥 사실만 말한 건데. 그리고 ㅎㄷㄷ 이런 거 쓰지 마세요;;" },
      ],
    },
    {
      id: "solbi",
      date: "2011.08.25 16:05",
      title: "4차원 몽환 너드 소녀 솔비의 마이웨이 세계★",
      image: "assets/lil-kelly-blog/blog-image-6.png",
      likes: 22,
      lines: [
        [{ t: "헤드폰 딱 끼고 해외 블로그만 파고드는 울 크루 4차원 " }, { m: "m8bnot" }, { t: " 솔비!!" }],
        [{ t: "처음엔 맨날 멍 때리고 있어서 어디 아픈 줄 알고 걱정했는데 그냥 House beats 연구하는 Nerdie였음ㅋㅋㅋ" }],
        [{ t: "피드백 주면 \"언니 그건 촌스러워요\" 하고 단칼에 거절당함 OTL..." }],
        [{ t: "그래도 가사 쓰는 감성만큼은 진짜 국보급임 인정!!" }],
      ],
      tags: [{ t: "M8BNot" }, { t: "위치하우스" }, { t: "마이웨이" }],
      replies: [
        { m: "m8bnot", t: "언니근데요 어제 올린 비트에 하이햇 위치가 좀 안마자요 제가 다시 만져놨으니까 이걸로 쓰세요." },
      ],
    },
  ],
};
