const state = {
  loggedIn: false,
  experienceMode: false,
  signupStep: 1,
  onboardingDone: false,
  m1Step1Index: 0,
  m1Step2Index: 0,
  m1Step1Pending: null,
  m1Step2Pending: null,
  activity: null,
  field: null,
  activityScores: null,
  fieldScores: null,
  careerScores: null,
  path: null,
  job: null,
  appliedMentor: false,
  mentorDetailSource: "list",
  mission: { 1: false, 2: false, 3: false, 4: false, 5: false },
  challengeDone: [false, false, false],
  selectedChallenge: null,
  photoPopupOpen: false,
  photoPopupCase: "empty",
  secretDone: false,
  mentorSearch: "",
  mentorField: "전체",
  mentorActivity: "전체",
  chatOpen: false,
  aboutStep: 1,
  chat: [
    { sender: "bot", text: "안녕하세요, 허은영님! 저는 MYB 진로 탐색 AI 튜터예요. 진로 카드와 미션 진행을 바탕으로 궁금한 점을 도와드릴게요." },
    { sender: "user", text: "내 진로 카드 설명해줘" },
    { sender: "bot", text: "1차 진로 카드는 Mission 01에서 완성돼요. 활동 유형, 관심 분야, 진로 경로, 선택 직업이 담기고 Mission 03과 04를 거치며 더 풍부해집니다." },
  ],
};

const screens = [
  "SG-01", "SG-02", "SG-03", "SG-04", "SG-05", "LG-01", "MP-01", "HM-01", "MT-01", "MT-02",
  "MR-01", "MR-02", "MR-03", "MR-04", "MR-05", "M1-01", "M1-02", "M1-03", "M1-04", "M1-05", "M1-06", "M1-07",
  "M2-01", "M3-01", "M3-02", "M3-03", "M3-04", "M3-05", "M3-06", "M3-07",
  "M4-01", "M4-02", "M4-03", "M4-04", "M4-05", "M4-06",
  "M5-01", "M5-02", "M5-03", "M5-04", "M5-05", "M5-06",
  "PF-01", "PF-02A", "PF-02B", "AB-01", "AI-01", "CM-01", "CM-02"
];

const mentors = [
  { id: "kang", name: "강영수", job: "농업기술교육", org: "희망토마을사회적협동조합 이장", intro: "도시 청년에게 농업의 매력과 지속가능한 삶의 방식을 전하는 멘토", region: "대구", activity: "돌보다", field: "음식&자연" },
  { id: "lee", name: "이서연", job: "브랜드 콘텐츠 기획", org: "아모레퍼시픽 브랜드팀", intro: "사람들의 마음을 움직이는 이야기를 설계하는 콘텐츠 기획자", region: "서울", activity: "알리다", field: "꾸밈&표현" },
  { id: "park", name: "박민재", job: "AI 서비스 기획", org: "디지털전략팀", intro: "기술을 쉽게 풀어 사람에게 필요한 서비스로 연결하는 기획자", region: "판교", activity: "연결하다", field: "기술&디지털" },
  { id: "choi", name: "최하린", job: "공간 디자이너", org: "리테일 경험디자인팀", intro: "브랜드와 사람이 만나는 공간의 경험을 설계하는 디자이너", region: "부산", activity: "만들다", field: "공간&재료" },
  { id: "kim", name: "김나윤", job: "제품 연구원", org: "R&I 센터", intro: "작은 호기심을 실험과 데이터로 검증하는 연구자", region: "용인", activity: "탐구하다", field: "안전&생명" },
  { id: "jung", name: "정도윤", job: "CSR 프로젝트 매니저", org: "사회공헌팀", intro: "여러 사람과 자원을 연결해 사회적 프로젝트를 운영하는 매니저", region: "서울", activity: "운영하다", field: "사람&관계" },
  { id: "seo", name: "서지우", job: "스포츠 퍼포먼스 코치", org: "웰니스 트레이닝 센터", intro: "몸의 움직임을 분석해 건강한 루틴과 자신감을 만드는 멘토", region: "인천", activity: "탐구하다", field: "스포츠&퍼포먼스" },
  { id: "han", name: "한도겸", job: "안전 캠페인 기획자", org: "공공안전 프로젝트팀", intro: "사람들이 안전하게 생활할 수 있도록 교육과 캠페인을 운영하는 멘토", region: "대전", activity: "운영하다", field: "안전&생명" },
  { id: "oh", name: "오유민", job: "청소년 상담 콘텐츠 제작자", org: "마음성장랩", intro: "청소년의 고민을 쉽게 말하고 나눌 수 있는 콘텐츠를 만드는 멘토", region: "광주", activity: "만들다", field: "사람&관계" },
  { id: "yoon", name: "윤하늘", job: "법률 커뮤니케이터", org: "생활법률 미디어", intro: "어려운 법과 사회 이슈를 학생 눈높이로 풀어 설명하는 멘토", region: "서울", activity: "알리다", field: "말&글&법" },
  { id: "baek", name: "백서진", job: "금융 서비스 매니저", org: "핀테크 스타트업", intro: "돈의 흐름을 이해하고 청소년에게 필요한 금융 습관을 연결하는 멘토", region: "성남", activity: "연결하다", field: "돈&경제" },
  { id: "lim", name: "임채원", job: "뷰티 제품 디자이너", org: "퍼스널케어 디자인팀", intro: "소재와 감각을 조합해 사람마다 다른 아름다움을 제품으로 표현하는 멘토", region: "용인", activity: "만들다", field: "꾸밈&표현" },
];

const mentorFields = ["안전&생명", "스포츠&퍼포먼스", "음식&자연", "꾸밈&표현", "말&글&법", "기술&디지털", "공간&재료", "사람&관계", "돈&경제"];
const mentorActivities = ["만들다", "연결하다", "돌보다", "알리다", "탐구하다", "운영하다"];

const step1Questions = [
  { no: "Q1", progress: "Q1 · 후보 6개", prompt: "유튜브 영상 보다가 드는 생각, 더 나 같은 건?", a: { text: "유튜브에서 만들기 영상 보다가 '나도 따라 만들어야겠다' 싶어서 바로 따라한 적 있어", label: "만들다", main: "만들다", adjacent: ["탐구하다", "알리다"] }, b: { text: "재밌는 걸 발견하면 단톡방에 바로 올려야 직성이 풀려", label: "알리다", main: "알리다", adjacent: ["만들다", "연결하다"] } },
  { no: "Q2", progress: "Q2 · 후보 6개", prompt: "친구가 며칠 동안 우울해 보일 때, 나는?", a: { text: "친구가 힘들어 보이면 말 안 해도 옆에 조용히 있어주게 돼", label: "돌보다", main: "돌보다", adjacent: ["연결하다", "알리다"] }, b: { text: "뭔가 이상하다 싶으면 왜 그런지 끝까지 알아내야 마음이 풀려", label: "탐구하다", main: "탐구하다", adjacent: ["만들다", "운영하다"] } },
  { no: "Q3", progress: "Q3 · 후보 6개", prompt: "학교 행사를 함께 준비한다면, 내가 하고 싶은 역할은?", a: { text: "학교 행사 때 반끼리 어색하면 내가 중간에서 연결해주러 나서게 돼", label: "연결하다", main: "연결하다", adjacent: ["알리다", "돌보다"] }, b: { text: "모둠 활동에서 역할 정리가 안 되면 내가 먼저 계획표를 만들어", label: "운영하다", main: "운영하다", adjacent: ["탐구하다", "연결하다"] } },
  { no: "Q4", progress: "Q4 · 후보 6개", prompt: "마음에 드는 물건을 발견했을 때, 나는?", a: { text: "마음에 드는 물건 보면 '나도 저거 만들어볼 수 있겠다' 싶어서 직접 시도해봐", label: "만들다", main: "만들다", adjacent: ["탐구하다", "알리다"] }, b: { text: "'왜 이게 이렇게 인기 있지?' 하고 구조와 이유를 끝까지 찾아보게 돼", label: "탐구하다", main: "탐구하다", adjacent: ["만들다", "운영하다"] } },
  { no: "Q5", progress: "Q5 · 후보 6개", prompt: "내 의견을 팀원들에게 전달할 때 더 자연스러운 방법은?", a: { text: "발표할 때 영상이나 포스터로 만들어서 보여주면 더 잘 전달되는 것 같아", label: "알리다", main: "알리다", adjacent: ["만들다", "연결하다"] }, b: { text: "계획서나 표로 정리해서 차근차근 설명할 때 가장 뿌듯해", label: "운영하다", main: "운영하다", adjacent: ["연결하다", "탐구하다"] } },
  { no: "Q6", progress: "Q6 · 후보 6개", prompt: "전학 온 친구가 혼자 있을 때, 나는?", a: { text: "전학 온 친구가 혼자 있으면 괜히 신경 쓰여서 먼저 다가가게 돼", label: "돌보다", main: "돌보다", adjacent: ["연결하다", "알리다"] }, b: { text: "서로 모르는 친구들이 어색하면 내가 소개해주고 연결해주고 싶어져", label: "연결하다", main: "연결하다", adjacent: ["알리다", "돌보다"] } },
  { no: "Q7", progress: "Q7 · 후보 6개", prompt: "팀 프로젝트에서 맡고 싶은 역할은?", a: { text: "팀 프로젝트에서 직접 결과물 만드는 역할을 맡으면 가장 집중이 잘 돼", label: "만들다", main: "만들다", adjacent: ["탐구하다", "알리다"] }, b: { text: "팀 프로젝트에서 전체 일정 짜고 역할 나누는 역할을 맡는 게 더 맞아", label: "운영하다", main: "운영하다", adjacent: ["연결하다", "탐구하다"] } },
  { no: "Q8", progress: "Q8 · 후보 6개", prompt: "시간 가는 줄 모르고 빠져드는 순간은?", a: { text: "'왜 이럴까?' 궁금한 게 생기면 답이 나올 때까지 파고드는 게 재밌어", label: "탐구하다", main: "탐구하다", adjacent: ["만들다", "운영하다"] }, b: { text: "내가 느낀 것들을 글이나 그림, 영상으로 표현할 때 시간 가는 줄 몰라", label: "알리다", main: "알리다", adjacent: ["만들다", "연결하다"] } },
  { no: "Q9", progress: "Q9 · 후보 6개", prompt: "새로운 친구를 사귀게 됐을 때, 나는?", a: { text: "새로운 친구 사귀면 내 친구들이랑도 친해질 수 있게 자연스럽게 연결해줘", label: "연결하다", main: "연결하다", adjacent: ["알리다", "돌보다"] }, b: { text: "새로운 친구 사귀면 그 친구의 기분이나 고민이 자꾸 신경 쓰여", label: "돌보다", main: "돌보다", adjacent: ["연결하다", "알리다"] } },
  { no: "Q10", progress: "Q10 · 후보 6개", prompt: "동아리 회장이 된다면 제일 먼저 하고 싶은 건?", a: { text: "동아리 회장이 되면 회의 방식·역할·규칙부터 체계적으로 잡고 싶어", label: "운영하다", main: "운영하다", adjacent: ["연결하다", "탐구하다"] }, b: { text: "동아리 회장이 되면 우리가 뭘 잘하는지 데이터로 분석해보고 싶어", label: "탐구하다", main: "탐구하다", adjacent: ["만들다", "운영하다"] } },
  { no: "Q11", progress: "Q11 · 후보 6개", prompt: "좋아하는 걸 나눌 때 더 신나는 방법은?", a: { text: "좋아하는 게 생기면 SNS에 올리거나 친구들한테 발표하고 싶어서 못 참겠어", label: "알리다", main: "알리다", adjacent: ["만들다", "연결하다"] }, b: { text: "좋아하는 게 생기면 힘든 사람한테 조용히 나눠주고 싶어지는 편이야", label: "돌보다", main: "돌보다", adjacent: ["연결하다", "알리다"] } },
  { no: "Q12", progress: "Q12 · 후보 6개", prompt: "방학 때 가장 하고 싶은 건?", a: { text: "방학엔 머릿속에 있던 걸 직접 만들어보고 싶어, 코딩이든 그림이든 공작이든", label: "만들다", main: "만들다", adjacent: ["탐구하다", "알리다"] }, b: { text: "방학엔 다양한 사람들이랑 연결되는 경험이 하고 싶어, 캠프든 네트워킹이든", label: "연결하다", main: "연결하다", adjacent: ["알리다", "돌보다"] } },
];

const step2Questions = [
  { no: "Q1", progress: "Q1 · 후보 9개", prompt: "더 끌리는 세계는?", a: { text: "친구 고민 들어주다가 같이 해결책 찾으면 진짜 뿌듯해", label: "사람&관계", main: "사람&관계", adjacent: ["음식&자연", "안전&생명"] }, b: { text: "유튜브에서 코딩·AI 영상 보다가 직접 써보고 싶어져", label: "기술&디지털", main: "기술&디지털", adjacent: ["공간&재료", "돈&경제"] } },
  { no: "Q2", progress: "Q2 · 후보 9개", prompt: "뉴스에서 더 마음이 쓰이는 문제는?", a: { text: "텃밭 가꾸거나 요리할 때 진짜 집중이 잘 되고 마음이 차분해져", label: "음식&자연", main: "음식&자연", adjacent: ["공간&재료", "사람&관계"] }, b: { text: "뉴스에서 사고·재난 소식 나오면 '내가 이런 거 예방할 수 있을 텐데' 싶어", label: "안전&생명", main: "안전&생명", adjacent: ["사람&관계", "말&글&법"] } },
  { no: "Q3", progress: "Q3 · 후보 9개", prompt: "더 오래 빠져들 수 있는 세계는?", a: { text: "뭔가 예쁘게 꾸미거나 색감 맞추는 데 시간이 금방 지나가", label: "꾸밈&표현", main: "꾸밈&표현", adjacent: ["스포츠&퍼포먼스", "사람&관계"] }, b: { text: "논쟁이나 토론에서 내 의견을 논리적으로 정리해서 말할 때 자신 있어", label: "말&글&법", main: "말&글&법", adjacent: ["사람&관계", "기술&디지털"] } },
  { no: "Q4", progress: "Q4 · 후보 9개", prompt: "몸과 손으로 하는 활동 중 더 끌리는 건?", a: { text: "운동이나 댄스처럼 몸으로 에너지를 뿜어낼 때 가장 살아있는 느낌이야", label: "스포츠&퍼포먼스", main: "스포츠&퍼포먼스", adjacent: ["공간&재료", "안전&생명"] }, b: { text: "재료를 직접 다루거나 공간을 내 손으로 꾸밀 때 집중이 잘 돼", label: "공간&재료", main: "공간&재료", adjacent: ["음식&자연", "돈&경제"] } },
  { no: "Q5", progress: "Q5 · 후보 9개", prompt: "미래에 내가 만들고 싶은 변화는?", a: { text: "용돈 관리하거나 가격 비교할 때 '이게 맞나?' 계산하는 게 재밌어", label: "돈&경제", main: "돈&경제", adjacent: ["기술&디지털", "말&글&법"] }, b: { text: "다양한 사람들이랑 어울리고 서로 이해하는 게 가장 에너지가 돼", label: "사람&관계", main: "사람&관계", adjacent: ["음식&자연", "꾸밈&표현"] } },
  { no: "Q6", progress: "Q6 · 후보 9개", prompt: "10년 후 내가 일하고 싶은 환경은?", a: { text: "AI나 앱처럼 새로운 디지털 기술이 나오면 제일 먼저 써보고 싶어져", label: "기술&디지털", main: "기술&디지털", adjacent: ["말&글&법", "돈&경제"] }, b: { text: "자연이나 먹거리, 환경 문제에 관심이 많고 그 분야 이야기가 제일 귀에 들어와", label: "음식&자연", main: "음식&자연", adjacent: ["공간&재료", "안전&생명"] } },
  { no: "Q7", progress: "Q7 · 후보 9개", prompt: "더 가치 있다고 느끼는 일은?", a: { text: "의료·구조·안전 관련 뉴스 나오면 남의 일 같지 않고 진짜 중요하다고 느껴", label: "안전&생명", main: "안전&생명", adjacent: ["사람&관계", "음식&자연"] }, b: { text: "패션·뷰티·예술 분야 이야기 나오면 귀가 솔깃하고 직접 해보고 싶어져", label: "꾸밈&표현", main: "꾸밈&표현", adjacent: ["스포츠&퍼포먼스", "사람&관계"] } },
  { no: "Q8", progress: "Q8 · 후보 9개", prompt: "나를 더 잘 표현할 수 있는 방식은?", a: { text: "글 쓰거나 말로 설명할 때 내 생각이 제일 잘 전달되는 것 같아", label: "말&글&법", main: "말&글&법", adjacent: ["기술&디지털", "사람&관계"] }, b: { text: "몸을 쓰는 활동이나 퍼포먼스에서 나를 제일 잘 표현할 수 있어", label: "스포츠&퍼포먼스", main: "스포츠&퍼포먼스", adjacent: ["꾸밈&표현", "사람&관계"] } },
  { no: "Q9", progress: "Q9 · 후보 9개", prompt: "이런 사람이 멋있다고 생각하는 건?", a: { text: "빈 공간을 꾸미거나 재료로 뭔가 만드는 일이 제일 손에 맞아", label: "공간&재료", main: "공간&재료", adjacent: ["음식&자연", "꾸밈&표현"] }, b: { text: "경제·주식·창업 이야기 나오면 귀가 쫑긋하고 내용이 잘 이해돼", label: "돈&경제", main: "돈&경제", adjacent: ["기술&디지털", "말&글&법"] } },
  { no: "Q10", progress: "Q10 · 후보 9개", prompt: "여름방학에 더 하고 싶은 경험은?", a: { text: "사람들 사이 갈등이나 오해가 생기면 자연스럽게 중간에서 풀어주려 해", label: "사람&관계", main: "사람&관계", adjacent: ["안전&생명", "꾸밈&표현"] }, b: { text: "자연 속에서 직접 키우고 만지고 요리하는 경험이 제일 좋아", label: "음식&자연", main: "음식&자연", adjacent: ["공간&재료", "안전&생명"] } },
  { no: "Q11", progress: "Q11 · 후보 9개", prompt: "학교에서 더 재밌게 할 수 있는 프로젝트는?", a: { text: "데이터나 코딩으로 뭔가 해결할 수 있다는 게 신기하고 배우고 싶어", label: "기술&디지털", main: "기술&디지털", adjacent: ["공간&재료", "돈&경제"] }, b: { text: "글이나 말로 사회 문제를 설명하고 사람들을 설득하는 게 의미 있어", label: "말&글&법", main: "말&글&법", adjacent: ["사람&관계", "꾸밈&표현"] } },
  { no: "Q12", progress: "Q12 · 후보 9개", prompt: "친구들이 나한테 '잘한다'고 할 것 같은 건?", a: { text: "나만의 스타일이나 감각으로 뭔가 만들어낼 때 가장 나답다는 느낌이야", label: "꾸밈&표현", main: "꾸밈&표현", adjacent: ["말&글&법", "공간&재료"] }, b: { text: "경기나 무대에서 몸으로 최선을 다할 때 가장 나답다는 느낌이야", label: "스포츠&퍼포먼스", main: "스포츠&퍼포먼스", adjacent: ["안전&생명", "사람&관계"] } },
  { no: "Q13", progress: "Q13 · 후보 9개", prompt: "사회 문제 중 더 해결하고 싶은 건?", a: { text: "누군가의 생명이나 건강을 지키는 일이 세상에서 제일 중요한 일 같아", label: "안전&생명", main: "안전&생명", adjacent: ["사람&관계", "음식&자연"] }, b: { text: "돈의 흐름을 알고 현명하게 쓰고 만드는 게 정말 중요한 능력이라고 생각해", label: "돈&경제", main: "돈&경제", adjacent: ["기술&디지털", "말&글&법"] } },
];

const activityDescriptions = {
  "만들다": "아이디어를 손으로 구현하고 결과물을 완성하는 사람",
  "연결하다": "사람과 사람, 정보와 기회를 자연스럽게 이어주는 사람",
  "돌보다": "누군가의 상태를 살피고 힘이 되어주는 사람",
  "알리다": "생각과 가치를 말·글·콘텐츠로 전달하는 사람",
  "탐구하다": "궁금한 것을 끝까지 파고들어 원리를 찾는 사람",
  "운영하다": "전체 흐름을 보고 계획과 체계를 만드는 사람",
};

const fieldDescriptions = {
  "안전&생명": "건강, 생명, 안전한 환경을 지키는 분야",
  "스포츠&퍼포먼스": "몸의 움직임과 에너지를 통해 표현하고 성장하는 분야",
  "음식&자연": "자연, 먹거리, 지속가능한 삶과 연결된 분야",
  "꾸밈&표현": "아름다움, 스타일, 감각을 표현하는 분야",
  "말&글&법": "말과 글, 규칙과 사회 이슈를 다루는 분야",
  "기술&디지털": "AI, 데이터, 디지털 서비스로 문제를 해결하는 분야",
  "공간&재료": "공간, 소재, 사물을 다루며 경험을 만드는 분야",
  "사람&관계": "사람의 마음과 관계, 커뮤니티를 다루는 분야",
  "돈&경제": "돈의 흐름, 사업, 경제적 가치를 다루는 분야",
};

const fieldJobBank = {
  "안전&생명": ["안전 캠페인 기획자", "보건 콘텐츠 기획자", "응급안전 교육 코디네이터"],
  "스포츠&퍼포먼스": ["스포츠 퍼포먼스 코치", "운동 콘텐츠 크리에이터", "웰니스 프로그램 기획자"],
  "음식&자연": ["농업기술교육가", "푸드 콘텐츠 크리에이터", "지속가능 식생활 기획자"],
  "꾸밈&표현": ["브랜드 콘텐츠 기획자", "뷰티 제품 디자이너", "퍼스널 스타일 크리에이터"],
  "말&글&법": ["법률 커뮤니케이터", "정책 콘텐츠 에디터", "청소년 스피치 코치"],
  "기술&디지털": ["AI 서비스 기획자", "데이터 기반 콘텐츠 기획자", "디지털 프로덕트 매니저"],
  "공간&재료": ["공간 디자이너", "소재 경험 디자이너", "리테일 경험 기획자"],
  "사람&관계": ["청소년 상담 콘텐츠 제작자", "커뮤니티 매니저", "CSR 프로그램 기획자"],
  "돈&경제": ["금융 서비스 매니저", "소셜벤처 사업 기획자", "청소년 금융교육 기획자"],
};

const activityJobTone = {
  "만들다": "제작형",
  "연결하다": "연결형",
  "돌보다": "돌봄형",
  "알리다": "전달형",
  "탐구하다": "탐구형",
  "운영하다": "운영형",
};

const routes = {
  "": renderHome,
  "HM-01": renderHome,
  "SG-01": () => renderSignup(1),
  "SG-02": () => renderSignup(2),
  "SG-03": () => renderSignup(3),
  "SG-04": () => renderSignup(4),
  "SG-05": () => renderSignup(5),
  "LG-01": renderLogin,
  "MP-01": renderMyPage,
  "MT-01": renderMentors,
  "MT-02": renderMentorDetail,
  "MR-01": () => renderOnboarding(1),
  "MR-02": () => renderOnboarding(2),
  "MR-03": () => renderOnboarding(3),
  "MR-04": () => renderOnboarding(4),
  "MR-05": renderMissionMap,
  "M1-01": renderMissionOneStep1,
  "M1-02": renderMissionOneStep1Result,
  "M1-03": renderMissionOneStep2,
  "M1-04": renderMissionOneStep2Result,
  "M1-05": renderPathChoice,
  "M1-06": renderJobChoice,
  "M1-07": () => renderCareerCard(1),
  "M2-01": renderMissionTwo,
  "M3-01": renderMissionThreeBridge,
  "M3-02": renderMissionThreeReview,
  "M3-03": renderMissionThreeFuture,
  "M3-04": renderMissionThreeResume,
  "M3-05": renderMissionThreeJourney,
  "M3-06": renderMissionThreeChallengePlan,
  "M3-07": () => renderCareerCard(2),
  "M4-01": renderMissionFourBridge,
  "M4-02": renderChallengeList,
  "M4-03": renderChallengeRecord,
  "M4-04": () => renderPhotoPopup("M4"),
  "M4-05": () => renderCareerCard(3),
  "M4-06": renderMissionFourEnd,
  "M5-01": renderSecretMissionIntro,
  "M5-02": renderSecretWrite,
  "M5-03": () => renderPhotoPopup("M5"),
  "M5-04": renderSecretMissionSuccess,
  "M5-05": renderSecretMissionFail,
  "M5-06": renderAllMissionEnd,
  "PF-01": renderPortfolioList,
  "PF-02": () => renderPortfolioDetail(true),
  "PF-02A": () => renderPortfolioDetail(true),
  "PF-02B": () => renderPortfolioDetail(false),
  "AB-01": renderAbout,
  "AI-01": renderAIPage,
  "CM-01": () => renderError("404", "페이지를 찾을 수 없어요", "요청한 화면이 존재하지 않거나 이동되었어요.", "HM-01", "HOME으로 돌아가기"),
  "CM-02": () => renderError("500", "서버에 문제가 생겼어요", "잠시 후 다시 시도해주세요.", "HM-01", "HOME으로 돌아가기"),
};

function go(screen) {
  window.location.hash = screen;
}

function startExperience(screen = "MR-01") {
  state.experienceMode = true;
  state.loggedIn = false;
  go(screen);
}

function openMentorDetail(source = "list") {
  state.mentorDetailSource = source;
  go("MT-02");
}

function currentScreen() {
  return decodeURIComponent(window.location.hash.replace("#", "")) || "HM-01";
}

function activeMenu(screen) {
  if (screen.startsWith("MT")) return "MENTO";
  if (screen.startsWith("MR") || screen.startsWith("M") || screen.startsWith("PF") || screen === "MP-01") return "MY ROAD";
  if (screen.startsWith("AB")) return "ABOUT";
  return "HOME";
}

function layout(content, opts = {}) {
  const screen = currentScreen();
  const menu = activeMenu(screen);
  return `
    <div class="app-shell">
      <header class="gnb">
        <a class="logo" href="#HM-01">MEET<br>YOUR<br>BEAUTY<br>MENTORING</a>
        <nav class="nav">
          <a class="${menu === "HOME" ? "active" : ""}" href="#HM-01">HOME</a>
          <a class="${menu === "MENTO" ? "active" : ""}" href="#MT-01">MENTO</a>
          <a class="${menu === "MY ROAD" ? "active" : ""}" href="#${state.loggedIn ? "MR-05" : "LG-01"}">MY ROAD</a>
          <a class="${menu === "ABOUT" ? "active" : ""}" href="#AB-01">ABOUT</a>
        </nav>
        <a class="profile-pill" href="#${state.loggedIn ? "MP-01" : "MR-01"}" ${state.loggedIn ? "" : `onclick="startExperience('MR-01'); return false;"`}>
          <span class="avatar">${state.loggedIn ? "허" : "?"}</span>
          ${state.loggedIn ? "허은영님" : "체험하기"}
        </a>
      </header>
      <main class="page">${content}</main>
      ${opts.hideFab ? "" : `<button class="fab" onclick="toggleChat()">MYB<br>튜터</button>`}
      ${state.chatOpen ? renderChatPanel() : ""}
      <div class="route-debug">${screen}</div>
    </div>
  `;
}

function renderHome() {
  return layout(`
    <section class="home-hero">
      <p class="home-kicker">세상의 기준을 넘어, 나만의 기준으로</p>
      <h1>MEET YOUR BEAUTY<br>MENTORING</h1>
      <p class="home-subcopy">AI 진로탐색부터 현직자 멘토링까지 나만의 진로 포트폴리오를 만드는 경험</p>
      <div class="home-service-strip">
        ${homeServiceCard("MENTO", "관심 분야 현직자들의<br>생생한 커리어 이야기", "지금 시작하기", "MT-01", "mentor")}
        ${homeServiceCard("진로탐색<br>테스트", "나의 성향과 관심사에 맞춘<br>진로유형과 직업 테스트", "체험하기", "MR-01", "test")}
        ${homeServiceCard("MY ROAD", "미션을 통한<br>진로 탐색 포트폴리오 만들기", "지금 시작하기", "MR-01", "road")}
      </div>
    </section>
    <section class="home-thoughts">
      <div class="container">
        <h2>이런 생각, 해본 적 있나요?</h2>
        <div class="thought-bubbles">
          <div class="speech bubble-left">"내가 뭘 좋아하는 사람인지<br>솔직히 잘 모르겠어요."</div>
          <div class="speech bubble-right">"꿈이 뭐냐고 물어보면<br>늘 대답이 막혀요."</div>
          <div class="speech bubble-left lower">"내 관심사로 먹고살 수 있는<br>직업이 있는지 알고 싶어요."</div>
        </div>
        <p class="home-section-note">더이상 진로 고민을 혼자 안고 있지 않아도 됩니다.<br>MYB 멘토링이 함께합니다.</p>
      </div>
    </section>
    <section class="journey-section">
      <div class="container">
        <h2>나만의 진로를 발견하는 여정</h2>
        <p class="home-section-note">온라인과 오프라인이 연결된 3단계 진로 여정</p>
        <div class="grid three home-journey-grid">
          ${journeyCard("MEET 1", "나를 탐색해보세요", "AI가 분석한 나의 진로유형과 맞춤 멘토를 만나봐요.", ["AI진로테스트", "직업/직무 다양성"])}
          ${journeyCard("MEET 2", "현직 멘토를 만나보세요", "현직자의 성장 스토리를 직접 들으며 나의 진로를 현실로 그려봐요.", ["멘토링프로그램", "성장비법 전수"])}
          ${journeyCard("MEET 3", "나만의 꿈을 설계해보세요", "멘토링 이후, 나의 도전과 기록이 진로 포트폴리오가 돼요.", ["1년단위 진로설계", "도전적 진로활동"])}
        </div>
        <button class="btn secondary home-detail-cta" onclick="go('AB-01')">프로그램 자세히 보기</button>
      </div>
    </section>
    <section class="home-final-cta">
      <div class="container" style="text-align:center">
        <h2>나를 찾아가는 여정, 지금 시작해보세요.</h2>
        <p class="home-section-note">AI가 분석하는 나의 진로유형을 발견해보세요.</p>
        <button class="btn home-start-btn" onclick="startExperience('MR-01')">진로탐색 테스트 시작하기</button>
      </div>
    </section>
    ${footer()}
  `);
}

function homeServiceCard(title, desc, label, target, tone) {
  const action = label === "체험하기" ? `startExperience('${target}')` : `go('${target}')`;
  return `
    <button class="home-service-card ${tone}" onclick="${action}" aria-label="${label} - ${title.replace(/<br>/g, " ")}">
      <span class="home-service-visual"></span>
      <b>${title}</b>
      <span class="service-tag">${label} →</span>
      <p>${desc}</p>
    </button>
  `;
}

function journeyCard(step, title, desc, tags) {
  return `<div class="card"><span class="chip dark">${step}</span><h3 style="margin-top:20px">${title}</h3><p>${desc}</p><div>${tags.map(t => `<span class="chip">${t}</span>`).join("")}</div></div>`;
}

function serviceCard(title, desc, label, target) {
  return `<div class="card"><div class="media">${title}</div><h3 style="margin-top:20px">${title}</h3><p>${desc}</p><button class="btn" style="margin-top:22px" onclick="go('${target}')">${label}</button></div>`;
}

function renderSignup(step) {
  if (step === 1) return renderSignupLanding();
  if (step === 2) return renderSignupAgreement();
  if (step === 3) return renderSignupId();
  if (step === 4) return renderSignupPassword();
  if (step === 5) return renderSignupComplete();
  const titles = {
    1: ["가입 링크 랜딩 페이지", "SMS로 받은 링크의 학생 정보를 확인하고 가입을 시작합니다."],
    2: ["개인정보 동의", "필수 동의 2개를 완료해야 다음 단계로 이동할 수 있습니다."],
    3: ["아이디 설정", "로그인에 사용할 고유 아이디를 생성합니다."],
    4: ["비밀번호 설정", "비밀번호 조건과 확인값 일치 여부를 확인합니다."],
    5: ["가입 완료", "MY ROAD 온보딩으로 바로 이동할 수 있습니다."],
  };
  const next = step < 5 ? `SG-0${step + 1}` : "MR-01";
  return layout(`
    <section class="section">
      <div class="container">
        <div class="progress">${[1,2,3,4,5].map(i => `<span class="dot ${i <= step ? "active" : ""}"></span>`).join("")}</div>
        <div class="result-panel">
          <span class="chip blue">SG-0${step}</span>
          <h2>${titles[step][0]}</h2>
          <p class="lead">${titles[step][1]}</p>
          <div style="height:26px"></div>
          ${signupStepContent(step)}
          <div class="btn-row" style="justify-content:center;margin-top:28px">
            ${step > 1 ? `<button class="btn secondary" onclick="go('SG-0${step - 1}')">이전</button>` : ""}
            <button class="btn" onclick="${step === 5 ? "state.loggedIn=true;state.experienceMode=false;" : ""}go('${next}')">${step === 5 ? "MY ROAD 시작하기" : "다음"}</button>
          </div>
        </div>
      </div>
    </section>
  `, { hideFab: true });
}

function renderSignupLanding() {
  return `
    <div class="signup-page">
      <header class="signup-gnb">
        <a class="signup-logo" href="#HM-01">MEET<br>YOUR<br>BEAUTY<br>MENTORING</a>
        <nav class="signup-nav" aria-label="회원가입 화면 내비게이션">
          <a href="#HM-01">HOME</a>
          <a href="#MT-01">MENTO</a>
          <a class="active" href="#LG-01">MY ROAD</a>
          <a href="#AB-01">ABOUT</a>
        </nav>
        <button class="signup-top-cta" type="button" onclick="startExperience('MR-01')">체험하기</button>
      </header>

      <main class="signup-main">
        <section class="signup-copy" aria-labelledby="sg01-title">
          <p>MYB MENTORING</p>
          <h1 id="sg01-title">MYB 멘토링에<br>오신 걸 환영해요.</h1>
          <span>프로그램 참여를 위해 회원가입을 시작해주세요. 링크는 발송 후<br>24시간 동안만 사용할 수 있습니다.</span>
        </section>

        <section class="signup-card" aria-labelledby="sg01-card-title">
          <h2 id="sg01-card-title">가입 정보 확인</h2>
          <p>등록된 정보가 맞는지 확인한 뒤 가입을 시작합니다.</p>
          <div class="signup-info-box">
            <span>이름: 허은영</span>
            <span>학교: ○○중학교 · 2학년</span>
            <span>기수: 2024 Spring</span>
          </div>
          <button class="signup-primary" type="button" onclick="go('SG-02')">회원가입 시작하기 →</button>
          <small>링크 유효시간: 23:41:02</small>
        </section>
      </main>

      <button class="signup-chatbot" type="button" onclick="toggleChat()">CHATBOT</button>
      ${state.chatOpen ? renderChatPanel() : ""}
      <div class="route-debug">SG-01</div>
    </div>
  `;
}

function renderSignupAgreement() {
  return `
    <div class="signup-page">
      <header class="signup-gnb">
        <a class="signup-logo" href="#HM-01">MEET<br>YOUR<br>BEAUTY<br>MENTORING</a>
        <nav class="signup-nav" aria-label="회원가입 화면 내비게이션">
          <a href="#HM-01">HOME</a>
          <a href="#MT-01">MENTO</a>
          <a class="active" href="#LG-01">MY ROAD</a>
          <a href="#AB-01">ABOUT</a>
        </nav>
        <button class="signup-top-cta" type="button" onclick="startExperience('MR-01')">체험하기</button>
      </header>

      <main class="signup-main signup-main-flow">
        <section class="signup-copy signup-flow-copy" aria-labelledby="sg02-title">
          <p>STEP 01</p>
          <h1 id="sg02-title">서비스 이용을 위한<br>동의가 필요해요.</h1>
          <span>필수 항목을 확인하고 동의하면 아이디 설정 단계로 이동합니다.<br>선택 항목은 체크하지 않아도 가입을 계속할 수 있습니다.</span>
        </section>

        <section class="signup-card signup-flow-card" aria-labelledby="sg02-card-title">
          <div class="signup-progress-bar" aria-label="회원가입 진행률 1단계">
            <span style="width:25%"></span>
          </div>
          <h2 id="sg02-card-title">개인정보 동의</h2>
          <p>아래 항목을 확인하고 동의해주세요.</p>
          <div class="signup-check-list">
            ${signupCheckRow("[필수] 서비스 이용약관", true, true)}
            ${signupCheckRow("[필수] 개인정보 수집·이용 동의", true, true)}
            ${signupCheckRow("[선택] 마케팅 정보 수신 동의", false, false)}
          </div>
          <button class="signup-primary signup-flow-primary" type="button" onclick="go('SG-03')">동의하고 다음 →</button>
        </section>
      </main>

      <button class="signup-chatbot" type="button" onclick="toggleChat()">CHATBOT</button>
      ${state.chatOpen ? renderChatPanel() : ""}
      <div class="route-debug">SG-02</div>
    </div>
  `;
}

function renderSignupId() {
  return `
    <div class="signup-page">
      <header class="signup-gnb">
        <a class="signup-logo" href="#HM-01">MEET<br>YOUR<br>BEAUTY<br>MENTORING</a>
        <nav class="signup-nav" aria-label="회원가입 화면 내비게이션">
          <a href="#HM-01">HOME</a>
          <a href="#MT-01">MENTO</a>
          <a class="active" href="#LG-01">MY ROAD</a>
          <a href="#AB-01">ABOUT</a>
        </nav>
        <button class="signup-top-cta" type="button" onclick="startExperience('MR-01')">체험하기</button>
      </header>

      <main class="signup-main signup-main-flow">
        <section class="signup-copy signup-flow-copy" aria-labelledby="sg03-title">
          <p>STEP 02</p>
          <h1 id="sg03-title">로그인에 사용할<br>아이디를 만들어주세요.</h1>
          <span>아이디는 학생이 이후 MY ROAD에 다시 접속할 때 사용하는 고유<br>계정 정보입니다.</span>
        </section>

        <section class="signup-card signup-id-card" aria-labelledby="sg03-card-title">
          <div class="signup-progress-bar" aria-label="회원가입 진행률 2단계">
            <span style="width:50%"></span>
          </div>
          <h2 id="sg03-card-title">아이디 설정</h2>
          <p>영문 소문자, 숫자, 언더바 조합으로 입력합니다.</p>
          <label class="signup-input-label" for="signup-id">아이디</label>
          <div class="signup-id-row">
            <input id="signup-id" value="heo_eun_0" aria-label="아이디">
            <button type="button">중복확인</button>
          </div>
          <p class="signup-helper-ok">✓ 사용 가능한 아이디입니다</p>
          <div class="signup-rule-box">
            <span>✓ 영문 소문자, 숫자, 언더바(_) 사용 가능</span>
            <span>✓ 5~20자 이내</span>
            <span>✗ 공백, 특수문자 불가</span>
          </div>
          <button class="signup-primary signup-id-primary" type="button" onclick="go('SG-04')">다음 →</button>
        </section>
      </main>

      <button class="signup-chatbot" type="button" onclick="toggleChat()">CHATBOT</button>
      ${state.chatOpen ? renderChatPanel() : ""}
      <div class="route-debug">SG-03</div>
    </div>
  `;
}

function renderSignupPassword() {
  return `
    <div class="signup-page">
      <header class="signup-gnb">
        <a class="signup-logo" href="#HM-01">MEET<br>YOUR<br>BEAUTY<br>MENTORING</a>
        <nav class="signup-nav" aria-label="회원가입 화면 내비게이션">
          <a href="#HM-01">HOME</a>
          <a href="#MT-01">MENTO</a>
          <a class="active" href="#LG-01">MY ROAD</a>
          <a href="#AB-01">ABOUT</a>
        </nav>
        <button class="signup-top-cta" type="button" onclick="startExperience('MR-01')">체험하기</button>
      </header>

      <main class="signup-main signup-main-flow signup-password-main">
        <section class="signup-copy signup-flow-copy" aria-labelledby="sg04-title">
          <p>STEP 03</p>
          <h1 id="sg04-title">안전한 비밀번호를<br>설정해주세요.</h1>
          <span>아이디와 다른 비밀번호를 사용하고, 영문과 숫자를 조합해야 합니다.</span>
        </section>

        <section class="signup-card signup-password-card" aria-labelledby="sg04-card-title">
          <div class="signup-progress-bar" aria-label="회원가입 진행률 3단계">
            <span style="width:75%"></span>
          </div>
          <h2 id="sg04-card-title">비밀번호 설정</h2>
          <p>비밀번호와 확인값이 일치하면 가입을 완료할 수 있습니다.</p>

          <label class="signup-input-label" for="signup-password">비밀번호</label>
          <input id="signup-password" class="signup-password-input" type="password" value="password" aria-label="비밀번호">
          <div class="signup-strength" aria-label="비밀번호 강도">
            <span class="weak"></span>
            <span class="medium"></span>
            <span class="strong"></span>
          </div>
          <p class="signup-strength-copy">강도: 보통</p>

          <label class="signup-input-label signup-password-confirm-label" for="signup-password-confirm">비밀번호 확인</label>
          <input id="signup-password-confirm" class="signup-password-input" type="password" value="password" aria-label="비밀번호 확인">
          <p class="signup-helper-ok signup-password-match">✓ 비밀번호가 일치합니다</p>

          <div class="signup-rule-box signup-password-rules">
            <span>✓ 8자 이상</span>
            <span>✓ 영문 + 숫자 조합 필수</span>
            <span>✗ 아이디와 동일 불가</span>
          </div>
          <button class="signup-primary signup-password-primary" type="button" onclick="go('SG-05')">가입 완료 →</button>
        </section>
      </main>

      <button class="signup-chatbot" type="button" onclick="toggleChat()">CHATBOT</button>
      ${state.chatOpen ? renderChatPanel() : ""}
      <div class="route-debug">SG-04</div>
    </div>
  `;
}

function renderSignupComplete() {
  return `
    <div class="signup-page">
      <header class="signup-gnb">
        <a class="signup-logo" href="#HM-01">MEET<br>YOUR<br>BEAUTY<br>MENTORING</a>
        <nav class="signup-nav" aria-label="회원가입 화면 내비게이션">
          <a href="#HM-01">HOME</a>
          <a href="#MT-01">MENTO</a>
          <a class="active" href="#LG-01">MY ROAD</a>
          <a href="#AB-01">ABOUT</a>
        </nav>
        <button class="signup-top-cta" type="button" onclick="startExperience('MR-01')">체험하기</button>
      </header>

      <main class="signup-complete-main">
        <section class="signup-card signup-complete-card" aria-labelledby="sg05-title">
          <div class="signup-success-icon" aria-hidden="true">✓</div>
          <div class="signup-success-badge">가입 완료</div>
          <h1 id="sg05-title">회원가입이 완료됐어요!</h1>
          <p>이제 나만의 진로 로드를 시작할 수 있어요.</p>
          <div class="signup-complete-info">
            <span>아이디: heo_eun_0</span>
            <span>이름: 허은영 · ○○중학교 2학년</span>
          </div>
          <button class="signup-primary signup-complete-primary" type="button" onclick="state.loggedIn=true;state.experienceMode=false;go('MR-01')">MY ROAD 시작하기 →</button>
        </section>
      </main>

      <button class="signup-chatbot" type="button" onclick="toggleChat()">CHATBOT</button>
      ${state.chatOpen ? renderChatPanel() : ""}
      <div class="route-debug">SG-05</div>
    </div>
  `;
}

function signupCheckRow(label, checked, hasLink) {
  return `
    <div class="signup-check-row">
      <span class="signup-checkbox ${checked ? "checked" : ""}">${checked ? "✓" : ""}</span>
      <span>${label}</span>
      ${hasLink ? `<button type="button">보기</button>` : ""}
    </div>
  `;
}

function signupStepContent(step) {
  if (step === 1 || step === 5) return `<div class="soft-card"><b>허은영 / 아모레중학교 / 2학년 / MYB 1기</b><p>초대 링크 유효시간: 24시간</p></div>`;
  if (step === 2) return `<div class="form"><label><input type="checkbox" checked> 서비스 이용약관 필수 동의</label><label><input type="checkbox" checked> 개인정보 수집·이용 필수 동의</label><label><input type="checkbox"> 마케팅 정보 수신 선택 동의</label></div>`;
  if (step === 3) return `<div class="form"><div class="field"><label>아이디</label><input value="myb_hur" /><small>사용 가능한 아이디입니다.</small></div></div>`;
  return `<div class="form"><div class="field"><label>비밀번호</label><input type="password" value="12345678a" /></div><div class="field"><label>비밀번호 확인</label><input type="password" value="12345678a" /></div><span class="chip green">안전한 비밀번호</span></div>`;
}

function renderLogin() {
  return layout(`
    <section class="login-page">
      <div class="login-copy">
        <h1>우리와 함께하자</h1>
        <p class="login-main-copy">나다움 꿈을 찾고 나다운 미래를 향해 나아가는<br>우리의 무한한 꿈의 여정을 만들 수 있도록 아모레퍼시픽이 함께합니다.</p>
        <p class="login-sub-copy">밋유어뷰티 멘토링은 진로 골든타임의 중학생들이 나만의 꿈을 찾고 도전할 수 있도록<br>AI웹툴을 활용하여 진로 탐구 → 진로멘토링 → 진로설계까지 지원하고 있습니다.</p>
      </div>

      <form class="login-form" onsubmit="event.preventDefault(); state.loggedIn=true; state.experienceMode=false; go('MR-01')">
        <label class="login-field">
          <span class="sr-only">아이디</span>
          <input autocomplete="username" placeholder="아이디를 입력해 주세요." value="">
        </label>
        <label class="login-field password">
          <span class="sr-only">패스워드</span>
          <input autocomplete="current-password" type="password" placeholder="패스워드를 입력해 주세요." value="">
          <button type="button" aria-label="비밀번호 보기 전환">⌧</button>
        </label>
        <button class="btn login-submit" type="submit">로그인 하기</button>
      </form>
    </section>
  `);
}

function renderMyPage() {
  return layout(`<section class="section"><div class="container"><span class="chip blue">MP-01</span><h2>허은영님의 마이페이지</h2><div class="grid two"><div class="card"><h3>프로필</h3><p>아모레중학교 2학년 · MYB 1기</p><div class="stat"><span>진행률</span><b>Mission 01 진행 중</b></div></div><div class="card"><h3>나의 로드</h3><p>현재 이어서 할 미션은 Mission 01입니다.</p><button class="btn" onclick="go('MR-05')">나의 로드 이어서 하기</button></div></div><div class="grid two" style="margin-top:22px"><div class="card"><span class="chip green">온라인 멘토</span><h3>강영수 멘토</h3><p>농업기술교육 · 음식&자연 분야</p><button class="btn secondary" onclick="openMentorDetail('mypage')">멘토 상세 보기</button></div><div class="card"><span class="chip">오프라인 멘토</span><h3>배정 대기 중</h3><p>관리자 배정 후 이 영역에 멘토 정보가 표시됩니다.</p></div></div></div></section>`);
}

function renderMentors() {
  const keyword = state.mentorSearch.trim().toLowerCase();
  const filtered = mentors.filter((m) => {
    const matchesKeyword = !keyword || [m.name, m.job, m.org, m.intro, m.region, m.field, m.activity].join(" ").toLowerCase().includes(keyword);
    const matchesField = state.mentorField === "전체" || m.field === state.mentorField;
    const matchesActivity = state.mentorActivity === "전체" || m.activity === state.mentorActivity;
    return matchesKeyword && matchesField && matchesActivity;
  });

  return layout(`
    <section class="mentor-page">
      <div class="wide">
        <h2 class="mentor-page-title">전체보기</h2>

        <div class="mentor-toolbar">
          <div class="mentor-filter-group">
            <div class="mentor-filter">
              <label for="mentorField">직업</label>
              <select id="mentorField" onchange="setMentorFilter('field', this.value)">
                ${selectOptions(["전체", ...mentorFields], state.mentorField)}
              </select>
            </div>
            <div class="mentor-filter">
              <label for="mentorActivity">활동</label>
              <select id="mentorActivity" onchange="setMentorFilter('activity', this.value)">
                ${selectOptions(["전체", ...mentorActivities], state.mentorActivity)}
              </select>
            </div>
          </div>
          <div class="mentor-search">
            <label for="mentorSearch">검색</label>
            <input id="mentorSearch" value="${escapeHtml(state.mentorSearch)}" placeholder="검색어를 입력해주세요." oninput="setMentorSearch(this.value)">
          </div>
        </div>

        ${filtered.length ? `<div class="mentor-grid">${filtered.map(renderMentorCard).join("")}</div>` : renderMentorEmpty()}
      </div>
    </section>
  `);
}

function renderMentorCard(m) {
  return `
    <button class="mentor-card" onclick="openMentorDetail('list')">
      <div class="mentor-thumb">
        <span>${m.field}</span>
      </div>
      <div class="mentor-card-body">
        <div class="mentor-card-top">
          <span class="chip blue">${m.field}</span>
          <span class="chip">${m.activity}</span>
        </div>
        <h3>${m.name}</h3>
        <p class="mentor-job">${m.job}</p>
        <p class="mentor-org">${m.org} · ${m.region}</p>
        <p>${m.intro}</p>
      </div>
    </button>
  `;
}

function renderMentorEmpty() {
  return `
    <div class="result-panel mentor-empty">
      <span class="chip">검색 결과 없음</span>
      <h3>조건에 맞는 멘토가 아직 없어요.</h3>
      <p>검색어를 줄이거나 분야/활동 필터를 전체로 바꿔보세요.</p>
      <button class="btn" onclick="resetMentorFilters()">전체 멘토 보기</button>
    </div>
  `;
}

function selectOptions(options, selected) {
  return options.map((option) => `<option value="${option}" ${option === selected ? "selected" : ""}>${option}</option>`).join("");
}

function setMentorSearch(value) {
  state.mentorSearch = value;
  render();
}

function setMentorFilter(type, value) {
  if (type === "field") state.mentorField = value;
  if (type === "activity") state.mentorActivity = value;
  render();
}

function resetMentorFilters() {
  state.mentorSearch = "";
  state.mentorField = "전체";
  state.mentorActivity = "전체";
  render();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }[char]));
}

function renderMentorDetail() {
  const isMissionTwoFlow = state.mentorDetailSource === "mission2";
  const bottomCtaLabel = isMissionTwoFlow ? "Mission 03으로 이동하기" : "목록으로 돌아가기";
  const bottomCtaAction = isMissionTwoFlow
    ? "state.mission[2]=true;go('MR-05')"
    : "go('MT-01')";
  const careerPath = [
    ["관심의 시작", "환경 분야 대학원을 꿈꾸며 해외에서 다양한 삶의 방식을 경험했습니다."],
    ["현장 경험", "농업 현장에서 직접 배우며 지역과 자연을 연결하는 일을 시작했습니다."],
    ["현재", "사회적협동조합을 운영하며 청년과 농업, 지역의 가능성을 연결하고 있습니다."],
  ];

  return layout(`
    <section class="mentor-detail-page">
      <div class="container">
        <section class="mentor-detail-hero">
          <div class="mentor-hero-meta">
            <span class="chip blue">온라인</span>
            <span class="chip">창업</span>
            <span class="chip">대구</span>
          </div>
          <div class="mentor-hero-placeholder">대표 이미지</div>
          <div class="mentor-hero-copy">
            <p class="mentor-role">희망토마을사회적협동조합 이장 · 농업기술교육</p>
            <h1>강영수</h1>
            <p>“좋아하는 마음을 따라가다 보면, 어느 순간 그 마음이 나만의 일이 되어 있을 거예요.”</p>
          </div>
        </section>

        ${mentorQuestionSection(1, "내가 성장한 지역은 어디인가요?", `
          ${mentorAnswerCard("내가 성장한 지역은 어디인가요?", "고등학교까지 제주도에서 자랐고, 대학 이후 서울에서 다양한 사람들과 일하며 시야를 넓혔습니다.")}
          ${mentorPhotoBox("성장 지역 또는 활동 배경 이미지")}
        `)}

        ${mentorQuestionSection(2, "어릴 때의 꿈, 그리고 지금의 꿈", `
          ${mentorAnswerCard("어릴 때의 꿈", "선생님처럼 누군가에게 도움이 되는 사람이 되고 싶었습니다.")}
          ${mentorAnswerCard("지금의 꿈", "지역과 환경을 연결하는 프로젝트를 통해 더 많은 사람이 지속가능한 삶을 경험하게 하는 것입니다.")}
        `)}

        ${mentorQuestionSection(3, "멘토는 중학교 시절 어떤 진로를 가려고 했나요?", `
          ${mentorAnswerCard("멘토는 중학교 시절 어떤 진로를 가려고 했나요?", "중학교 때는 뚜렷한 직업보다 자연과 환경을 지키는 일에 관심이 많았습니다. 무엇을 해야 할지 몰라 여러 활동을 경험했고, 그 과정에서 지금의 방향을 조금씩 찾았습니다.", "full")}
        `)}

        ${mentorQuestionSection(4, "지금 하시는 일", `
          ${mentorAnswerCard("지금 하시는 일", "지역 농장에서 청년들에게 농업의 매력을 알리고, 개발도상국 농업인들이 더 잘 살아갈 수 있도록 돕는 프로젝트를 운영합니다.")}
          ${mentorPhotoBox("멘토님의 업무 및 작업공간의 모습을 담은 사진을 보여주세요")}
        `)}

        ${mentorQuestionSection(5, "지금까지 걸어온 진로의 형태", `
          <div class="mentor-chip-row">
            <span class="chip blue">대학교</span>
            <span class="chip blue">취업</span>
            <span class="chip blue">창업</span>
            <span class="chip blue">기타</span>
          </div>
        `)}

        ${mentorQuestionSection(6, "지금 이 자리까지 오기까지의 커리어 경로", `
          <div class="career-path-list">
            ${careerPath.map((item, index) => `
              <div class="career-path-item">
                <span>${String(index + 1).padStart(2, "0")}</span>
                ${mentorAnswerCard(item[0], item[1], "full")}
              </div>
            `).join("")}
          </div>
        `)}

        ${mentorQuestionSection(7, "나의 하루 일과", `
          ${mentorAnswerCard("오전에 이루어지는 일들", "농장 상태를 확인하고 작물의 변화를 살핍니다.", "third")}
          ${mentorAnswerCard("오후에 이루어지는 일들", "청년들과 교육 프로그램을 진행하고 프로젝트 회의를 합니다.", "third")}
          ${mentorAnswerCard("그 외 소개해주고 싶은 일들", "지역 사람들과 만나 다음 활동을 기획합니다.", "third")}
        `)}

        ${mentorQuestionSection(8, "멘토님이 일하시면서 만든 결과물 사진이 있다면 보여주세요!", `
          ${mentorPhotoBox("결과물 사진 1")}
          ${mentorPhotoBox("결과물 사진 2")}
        `)}

        ${mentorQuestionSection(9, "멘토님의 직무에 대해 배우거나 알 수 있는 곳이 있을까요?", `
          ${mentorAnswerCard("멘토님의 직무에 대해 배우거나 알 수 있는 곳이 있을까요?", "관련 도서, 영상, 전공, 자격증, 학습 기관, 외부 링크를 이 영역에 정리합니다.", "full")}
        `)}

        ${mentorQuestionSection(10, "학생들이 나에게 배울 수 있는 점은 무엇일까요?", `
          ${mentorAnswerCard("학생들이 나에게 배울 수 있는 점은 무엇일까요?", "완벽한 계획이 없어도 좋아하는 것을 따라가며 나만의 일을 만들어가는 방법을 배울 수 있습니다.", "full")}
        `)}

        ${mentorQuestionSection(11, "멘토님의 활동 정보를 볼 수 있는 곳이 있나요?", `
          <button class="mentor-social-card" onclick="toast('외부 링크 예시입니다')"><b>멘토님의 활동 정보를 볼 수 있는 곳이 있나요?</b><span>인스타그램 바로가기</span></button>
          <button class="mentor-social-card" onclick="toast('외부 링크 예시입니다')"><b>멘토님의 하루를 엿볼 수 있는 콘텐츠가 있나요?</b><span>영상 콘텐츠 보기</span></button>
          <button class="mentor-social-card" onclick="toast('외부 링크 예시입니다')"><b>SNS</b><span>@myb_mentor</span></button>
          <button class="mentor-social-card" onclick="toast('외부 링크 예시입니다')"><b>웹사이트 / 인터뷰 / 영상</b><span>외부 채널 열기</span></button>
        `, "social")}

        <div class="mentor-bottom-action">
          <button class="btn" onclick="${bottomCtaAction}">${bottomCtaLabel}</button>
        </div>
      </div>
    </section>
  `);
}

function mentorQuestionSection(number, title, body, variant = "") {
  return `
    <section class="mentor-question-section ${variant}">
      <div class="mentor-section-title">
        <span>${number}</span>
        <h2>${title}</h2>
      </div>
      <div class="mentor-section-body">${body}</div>
    </section>
  `;
}

function mentorAnswerCard(title, text, variant = "") {
  return `
    <div class="mentor-answer-card ${variant}">
      <b>${title}</b>
      <p>${text}</p>
    </div>
  `;
}

function mentorPhotoBox(label) {
  return `<div class="mentor-photo-box"><span>${label}</span></div>`;
}

function renderOnboarding(step) {
  const data = [
    ["MY ROAD 소개", "나만의 진로를 직접 설계하는 여정", "AI 진로 탐색부터 현직 멘토와의 만남, 포트폴리오 완성까지 5개의 미션으로 진로를 찾아가는 프로그램입니다."],
    ["3단계 진로 여정", "나를 탐색하고, 만나고, 설계하다", "MEET 1 탐색, MEET 2 멘토 만남, MEET 3 꿈 설계의 흐름으로 진행됩니다."],
    ["5개의 미션", "단계별로 진행되는 나만의 로드", "Mission 01부터 05까지 순차적으로 열리며 나의 기록이 포트폴리오가 됩니다."],
    ["시작 준비 완료", "이제 나만의 로드를 시작할 준비가 됐어요!", "마이페이지에서 배정 멘토와 미션 현황을 확인하고 바로 이어갈 수 있습니다."],
  ][step - 1];
  if (step === 1) return renderMyRoadOnboardingIntro();
  if (step === 2) return renderMyRoadOnboardingJourney();
  if (step === 3) return renderMyRoadOnboardingMissions();
  if (step === 4) return renderMyRoadOnboardingReady();
  return layout(`<section class="section"><div class="container"><div class="progress">${[1,2,3,4].map(i=>`<span class="dot ${i===step?"active":""}"></span>`).join("")}</div><div class="result-panel"><span class="chip blue">MR-0${step}</span><h2>${data[1]}</h2><p class="lead">${data[2]}</p><div class="btn-row" style="justify-content:center;margin-top:32px">${step>1?`<button class="btn secondary" onclick="go('MR-0${step-1}')">이전</button>`:""}<button class="btn" onclick="go('${step<4?`MR-0${step+1}`:"MR-05"}')">${step<4?"다음":"나의 로드 시작하기"}</button></div></div></div></section>`);
}

function onboardingDots(activeStep) {
  return [1,2,3,4].map(i => `<span class="dot ${i === activeStep ? "active" : ""}"></span>`).join("");
}

function renderMyRoadOnboardingIntro() {
  const dots = onboardingDots(1);
  return layout(`
    <section class="myroad-onboarding">
      <div class="wide">
        <div class="progress">${dots}</div>
        <div class="onboarding-hero-card">
          <p class="onboarding-eyebrow">MY ROAD 소개</p>
          <h1>나만의 진로를<br>직접 설계하는 여정</h1>
          <p>
            AI 진로 탐색부터 현직 멘토와의 만남,<br>
            나만의 포트폴리오 완성까지<br>
            5개의 미션으로 진로를 찾아가는 프로그램입니다.
          </p>
          <div class="onboarding-badges">
            <span>5단계 미션</span>
            <span>현직자 멘토링</span>
            <span>진로 포트폴리오</span>
          </div>
        </div>
        <div class="onboarding-actions">
          <div class="progress onboarding-slide-indicator">${dots}</div>
          <button class="btn" onclick="go('MR-02')">다음 →</button>
        </div>
        <p class="onboarding-note">마지막 슬라이드에서 버튼은 “나의 로드 시작하기”로 변경되며 미션맵으로 이동합니다.</p>
      </div>
    </section>
  `);
}

function renderMyRoadOnboardingJourney() {
  const dots = onboardingDots(2);
  const journey = [
    ["MEET 1", "나를 탐색해보세요", "AI 기반 쌍대비교 테스트로 활동 선호와 관심 분야를 파악하고 진로 카드를 완성합니다.", "Mission 01"],
    ["MEET 2", "현직 멘토를 만나보세요", "진로 카드 기반으로 매칭된 현직 멘토를 탐색하고 멘토링 신청 후 직접 만납니다.", "Mission 02 · 오프라인 만남"],
    ["MEET 3", "나만의 꿈을 설계하세요", "멘토링 경험을 기록하고 미래 이력서와 도전 활동으로 포트폴리오를 완성합니다.", "Mission 03 · 04 · 05"],
  ];
  return layout(`
    <section class="myroad-onboarding">
      <div class="wide">
        <div class="progress">${dots}</div>
        <div class="onboarding-journey-card">
          <p class="onboarding-section-label">3단계 진로 여정</p>
          <h1>나를 탐색하고, 만나고, 설계하다</h1>
          <p class="onboarding-section-desc">온라인과 오프라인이 연결된 3단계 여정으로 진행됩니다.</p>
          <div class="onboarding-journey-list">
            ${journey.map((item, index) => `
              <article class="onboarding-journey-item">
                <div class="journey-icon">${["⌕", "↔", "□"][index]}</div>
                <div class="journey-copy">
                  <strong>${item[0]}</strong>
                  <h3>${item[1]}</h3>
                  <p>${item[2]}</p>
                </div>
                <span class="journey-tag">${item[3]}</span>
              </article>
            `).join("")}
          </div>
        </div>
        <div class="onboarding-actions split">
          <button class="btn secondary" onclick="go('MR-01')">← 이전</button>
          <div class="progress onboarding-slide-indicator">${dots}</div>
          <button class="btn" onclick="go('MR-03')">다음 →</button>
        </div>
      </div>
    </section>
  `);
}

function renderMyRoadOnboardingMissions() {
  const dots = onboardingDots(3);
  const missions = [
    ["01", "진로탐색 테스트", "AI 쌍대비교 테스트로 활동 유형 · 관심 분야 · 진로 카드 완성", "🎯", false],
    ["02", "멘토 탐색하기", "진로 카드 기반 현직자 멘토 탐색 및 멘토링 신청", "🤝", false],
    ["03", "진로 설계하기", "멘토링 후기 · 미래 이력서 · 도전 활동 설정", "✏️", false],
    ["04", "진로 미션 달성하기", "도전 활동 실행 후 후기 작성 및 사진 업로드", "🏆", false],
    ["05", "시크릿 미션", "Mission 01~04 완료 후 공개되는 특별 미션", "🔒", true],
  ];
  return layout(`
    <section class="myroad-onboarding">
      <div class="wide">
        <div class="progress">${dots}</div>
        <div class="onboarding-mission-card">
          <p class="onboarding-section-label">5개의 미션</p>
          <h1>단계별로 진행되는 나만의 로드</h1>
          <p class="onboarding-section-desc">이전 미션을 완료해야 다음 미션이 열립니다. 하나씩 차근차근 진행해보세요.</p>
          <div class="onboarding-mission-list">
            ${missions.map(item => `
              <article class="onboarding-mission-row ${item[4] ? "locked" : ""}">
                <strong>${item[0]}</strong>
                <div>
                  <h3>${item[1]}</h3>
                  <p>${item[2]}</p>
                </div>
                <span>${item[3]}</span>
              </article>
            `).join("")}
          </div>
        </div>
        <div class="onboarding-actions split">
          <button class="btn secondary" onclick="go('MR-02')">← 이전</button>
          <div class="progress onboarding-slide-indicator">${dots}</div>
          <button class="btn" onclick="go('MR-04')">다음 →</button>
        </div>
      </div>
    </section>
  `);
}

function renderMyRoadOnboardingReady() {
  const dots = onboardingDots(4);
  return layout(`
    <section class="myroad-onboarding">
      <div class="wide">
        <div class="progress">${dots}</div>
        <div class="onboarding-ready-card">
          <div class="ready-icon">🚀</div>
          <p class="onboarding-section-label">준비 완료</p>
          <h1>이제 나만의 로드를<br>시작할 준비가 됐어요!</h1>
          <p class="onboarding-ready-desc">
            Mission 01부터 차근차근 진행하다 보면<br>
            나만의 진로 포트폴리오가 완성됩니다.<br>
            지금 바로 시작해보세요.
          </p>
          <div class="onboarding-ready-note">진행 중 언제든 마이페이지에서 멘토 정보와 미션 현황을 확인할 수 있어요.</div>
        </div>
        <div class="onboarding-actions split">
          <button class="btn secondary" onclick="go('MR-03')">← 이전</button>
          <div class="progress onboarding-slide-indicator">${dots}</div>
          <button class="btn onboarding-start-btn" onclick="go('MR-05')">나의 로드 시작하기</button>
        </div>
      </div>
    </section>
  `);
}

function renderMissionMap() {
  const missionToast = state.mission[3]
    ? "Mission 04가 열렸어요! 설정한 진로활동에 도전해보세요."
    : state.mission[2]
      ? "Mission 03이 열렸어요! 진로 설계를 시작해보세요."
      : state.mission[1]
        ? "Mission 02가 열렸어요! 다음 멘토 탐색 미션을 진행해보세요."
        : "미션 1(진로탐색 테스트)부터 진행해주세요!";
  const missions = [
    ["01", "MISSION 01", "진로탐색 테스트", "M1-01", true, "mission-one"],
    ["02", "MISSION 02", "멘토 탐색하기", "M2-01", state.mission[1], "mission-two"],
    ["03", "MISSION 03", "진로 설계하기", "M3-01", state.mission[2], "mission-three"],
    ["04", "MISSION 04", "진로 미션 달성하기", "M4-01", state.mission[3], "mission-four"],
  ];
  return layout(`
    <section class="mission-map-page">
      <div class="mission-map-shell">
        <div class="mission-top-row">
          <div class="mission-toast">${missionToast}</div>
          <button class="portfolio-shortcut" onclick="go('PF-01')">나의 포트폴리오</button>
        </div>
        <div class="mission-map-board">
          ${missions.map(item => `
            <button
              class="mission-node ${item[4] ? "active" : "locked"} ${item[5]}"
              onclick="${item[4] ? `go('${item[3]}')` : "toast('선행 미션을 완료하면 열려요')"}"
            >
              <strong>${item[1]}</strong>
              <span>${item[2]}</span>
            </button>
          `).join("")}
        </div>
      </div>
    </section>
  `);
}

function scoreTemplate(axes) {
  return axes.reduce((scores, axis) => {
    scores[axis] = 0;
    return scores;
  }, {});
}

function careerKey(activity, field) {
  return `${activity} × ${field}`;
}

function careerTemplate() {
  const scores = {};
  mentorActivities.forEach(activity => {
    mentorFields.forEach(field => {
      scores[careerKey(activity, field)] = 0;
    });
  });
  return scores;
}

function ensureMissionOneScores() {
  if (!state.activityScores) state.activityScores = scoreTemplate(mentorActivities);
  if (!state.fieldScores) state.fieldScores = scoreTemplate(mentorFields);
  if (!state.careerScores) state.careerScores = careerTemplate();
}

function rankedScore(scores, axisOrder) {
  return [...axisOrder].sort((a, b) => {
    const diff = (scores[b] || 0) - (scores[a] || 0);
    return diff || axisOrder.indexOf(a) - axisOrder.indexOf(b);
  });
}

function topActivity() {
  ensureMissionOneScores();
  return rankedScore(state.activityScores, mentorActivities)[0];
}

function topField() {
  ensureMissionOneScores();
  return rankedScore(state.fieldScores, mentorFields)[0];
}

function topCareer() {
  ensureMissionOneScores();
  const keys = [];
  mentorActivities.forEach(activity => {
    mentorFields.forEach(field => keys.push(careerKey(activity, field)));
  });
  const key = rankedScore(state.careerScores, keys)[0];
  const [activity, field] = key.split(" × ");
  return { key, activity, field, score: state.careerScores[key] || 0 };
}

function addScore(scores, axis, points) {
  if (!axis) return;
  scores[axis] = (scores[axis] || 0) + points;
}

function addCareerActivityScore(activity, points) {
  mentorFields.forEach(field => addScore(state.careerScores, careerKey(activity, field), points));
}

function addCareerFieldScore(field, points) {
  mentorActivities.forEach(activity => addScore(state.careerScores, careerKey(activity, field), points));
}

function applyMissionChoice(type, choice) {
  ensureMissionOneScores();
  if (type === "activity") {
    addScore(state.activityScores, choice.main, 16);
    addCareerActivityScore(choice.main, 16);
    choice.adjacent.forEach(axis => {
      addScore(state.activityScores, axis, 8);
      addCareerActivityScore(axis, 8);
    });
    state.activity = topActivity();
    return;
  }

  addScore(state.fieldScores, choice.main, 16);
  addCareerFieldScore(choice.main, 16);
  choice.adjacent.forEach(axis => {
    addScore(state.fieldScores, axis, 8);
    addCareerFieldScore(axis, 8);
  });
  state.field = topField();
}

function recommendedJobs() {
  const career = topCareer();
  const activity = state.activity || career.activity || "돌보다";
  const field = state.field || career.field || "음식&자연";
  const jobs = fieldJobBank[field] || fieldJobBank["음식&자연"];
  return jobs.map((name, index) => ({
    id: `${field}-${index}`,
    name,
    desc: `${field} 분야에서 ${activity} 성향을 활용하는 ${activityJobTone[activity] || "탐색형"} 직업입니다.`,
  }));
}

function matchedMentor() {
  const career = topCareer();
  const activity = state.activity || career.activity || "돌보다";
  const field = state.field || career.field || "음식&자연";
  return mentors.find(mentor => mentor.activity === activity && mentor.field === field)
    || mentors.find(mentor => mentor.field === field)
    || mentors.find(mentor => mentor.activity === activity)
    || mentors[0];
}

function renderMissionOneStep1() {
  ensureMissionOneScores();
  if (state.m1Step1Index >= step1Questions.length) return renderMissionOneStep1Result();
  const q = step1Questions[state.m1Step1Index];
  return renderChoiceScreen("M1-01", q.progress, q.prompt, q.a.text, q.b.text, q.a.label, q.b.label, state.m1Step1Pending, () => {
    state.m1Step1Pending = "a";
    render();
  }, () => {
    state.m1Step1Pending = "b";
    render();
  }, () => {
    if (!state.m1Step1Pending) return;
    applyMissionChoice("activity", state.m1Step1Pending === "a" ? q.a : q.b);
    state.m1Step1Pending = null;
    state.m1Step1Index += 1;
    if (state.m1Step1Index >= step1Questions.length) go("M1-02"); else render();
  });
}

function renderMissionOneStep2() {
  ensureMissionOneScores();
  state.activity ||= topActivity();
  if (state.m1Step2Index >= step2Questions.length) return renderMissionOneStep2Result();
  const q = step2Questions[state.m1Step2Index];
  return renderChoiceScreen("M1-03", q.progress, q.prompt, q.a.text, q.b.text, q.a.label, q.b.label, state.m1Step2Pending, () => {
    state.m1Step2Pending = "a";
    render();
  }, () => {
    state.m1Step2Pending = "b";
    render();
  }, () => {
    if (!state.m1Step2Pending) return;
    applyMissionChoice("field", state.m1Step2Pending === "a" ? q.a : q.b);
    state.m1Step2Pending = null;
    state.m1Step2Index += 1;
    if (state.m1Step2Index >= step2Questions.length) go("M1-04"); else render();
  });
}

function renderChoiceScreen(id, count, prompt, a, b, labelA, labelB, selectedChoice, onPickA, onPickB, onNext) {
  window.pickChoiceA = onPickA;
  window.pickChoiceB = onPickB;
  window.confirmChoice = onNext;
  const isStep2 = id === "M1-03";
  const current = isStep2 ? state.m1Step2Index + 1 : state.m1Step1Index + 1;
  const total = isStep2 ? step2Questions.length : step1Questions.length;
  const guide = isStep2 ? "두번째, 나에게 맞는 분야를 찾아주세요!" : "첫번째, 나에게 맞는 꿈의 방향을 찾아보세요!";
  const title = prompt;
  const subPrompt = "";
  const stepClass = isStep2 ? "stage-two" : "stage-one";
  return layout(`
    <section class="mission-choice-page ${stepClass}">
      <div class="mission-choice-shell">
        <div class="mission-choice-guide">${guide}</div>
        <div class="mission-stage-indicator" aria-label="Mission 01 단계 진행">
          <span class="stage-dot done">1</span>
          <span class="stage-line"></span>
          <span class="stage-dot ${isStep2 ? "active" : ""}">2</span>
          <span class="stage-line"></span>
          <span class="stage-dot">3</span>
        </div>
        <div class="mission-choice-panel">
          <span class="chip blue mission-choice-chip">MISSION 01</span>
          <div class="mission-choice-counter">${current}<span>/</span>${total}</div>
          <h1>${title}</h1>
          ${subPrompt ? `<p class="mission-choice-context">${subPrompt}</p>` : ""}
          <div class="mission-choice-card-grid">
            <button class="mission-choice-card ${selectedChoice === "a" ? "selected" : ""}" onclick="pickChoiceA()">
              <strong>“${a}”</strong>
              <span>${labelA}</span>
            </button>
            <button class="mission-choice-card ${selectedChoice === "b" ? "selected" : ""}" onclick="pickChoiceB()">
              <strong>“${b}”</strong>
              <span>${labelB}</span>
            </button>
          </div>
          <div class="mission-choice-actions">
            <button class="btn secondary" disabled>이전</button>
            <button class="btn" ${selectedChoice ? `onclick="confirmChoice()"` : "disabled"}>다음</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderMissionOneStep1Result() {
  ensureMissionOneScores();
  state.activity ||= topActivity();
  return renderResult("M1-02", "나에게 맞는 활동을 찾았어!", `${state.activity} — ${activityDescriptions[state.activity]}`, "M1-03", "다음 단계");
}

function renderMissionOneStep2Result() {
  ensureMissionOneScores();
  state.field ||= topField();
  return renderResult("M1-04", "관심 분야를 찾았어!", `${state.field} — ${fieldDescriptions[state.field]}`, "M1-05", "다음 단계");
}

function renderPathChoice() {
  const paths = [
    ["대학·대학원 진학", "체계적으로 깊이 배운 뒤 전문가가 되고 싶어요."],
    ["바로 취업", "현장에서 직접 부딪히며 경험을 쌓고 싶어요."],
    ["창업", "내가 직접 무언가를 만들어서 세상에 내놓고 싶어요."],
    ["독립 크리에이터", "내 콘텐츠와 브랜드로 자유롭게 활동하고 싶어요."],
  ];
  return layout(`
    <section class="mission-path-page">
      <div class="mission-path-shell">
        <div class="mission-choice-guide">세번째, 나의 미래 방향을 선택해보세요!</div>
        <div class="mission-stage-indicator mission-path-stage" aria-label="Mission 01 단계 진행">
          <span class="stage-dot done"></span>
          <span class="stage-line done"></span>
          <span class="stage-dot done"></span>
          <span class="stage-line done"></span>
          <span class="stage-dot active">3</span>
        </div>
        <div class="mission-path-panel">
          <span class="chip mission-path-chip">MISSION 01</span>
          <h1>네 미래의 방향을 선택해봐!</h1>
          <p>당신의 강점과 관심분야에 어울리는 경로로 골라보세요.</p>
          <div class="mission-path-grid">
            ${paths.map(([title, desc]) => `
              <button class="mission-path-card ${state.path === title ? "selected" : ""}" onclick="state.path='${title}';render()">
                <strong>${title}</strong>
                <span>${desc}</span>
              </button>
            `).join("")}
          </div>
          <div class="mission-path-actions">
            <button class="btn" ${state.path ? `onclick="go('M1-06')"` : "disabled"}>선택 후 이동하기</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderJobChoice() {
  const jobs = recommendedJobs();
  return layout(`
    <section class="mission-path-page mission-job-page">
      <div class="mission-path-shell">
        <div class="mission-choice-guide">네번째, 직업 카드를 선택해주세요!</div>
        <div class="mission-stage-indicator mission-path-stage" aria-label="Mission 01 단계 진행">
          <span class="stage-dot done"></span>
          <span class="stage-line done"></span>
          <span class="stage-dot done"></span>
          <span class="stage-line done"></span>
          <span class="stage-dot active">3</span>
        </div>
        <div class="mission-path-panel mission-job-panel">
          <span class="chip mission-path-chip">MISSION 01</span>
          <h1>내가 원하는 직업 카드는?</h1>
          <div class="mission-path-grid mission-job-grid">
            ${jobs.map(j => `
              <button class="mission-path-card mission-job-card ${state.job === j.name ? "selected" : ""}" onclick="state.job='${j.name}';render()">
                <strong>${j.name}</strong>
                <span>${j.desc}</span>
              </button>
            `).join("")}
          </div>
          <div class="mission-job-actions">
            <button class="btn secondary" onclick="go('M1-05')">이전</button>
            <button class="btn" ${state.job ? `onclick="state.mission[1]=true;go('M1-07')"` : "disabled"}>진로 카드 완성하기</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderCareerCard(version) {
  if (version === 2) return renderSecondCareerCard();
  if (version === 3) return renderThirdCareerCard();

  if (version === 1) {
    const career = topCareer();
    const activity = state.activity || career.activity || "돌보다";
    const field = state.field || career.field || "음식&자연";
    const path = state.path || "창업";
    const job = state.job || recommendedJobs()[0].name;
    const isExperience = state.experienceMode && !state.loggedIn;
    const nextCaption = isExperience ? "MYB 멘토링 프로그램을 더 자세히 확인해보세요." : "MISSION 2가 열렸어요!";
    const nextLabel = isExperience ? "프로그램 더 알아보기" : "미션맵으로 돌아가기";
    const nextAction = isExperience ? "go('AB-01')" : "state.mission[1]=true;go('MR-05')";
    return layout(`
      <section class="career-result-page first-career-page">
        <div class="first-career-shell">
          <h1>나의 1단계 진로 카드가 만들어졌어요!</h1>
          <div class="first-career-card">
            <h2>허은영님의 진로 카드</h2>
            <div class="first-career-grid">
              <div class="first-career-item">
                <b>허은영님의 활동</b>
                <strong>${activity}</strong>
                <p>${activityDescriptions[activity]}</p>
              </div>
              <div class="first-career-item">
                <b>허은영님의 관심 분야</b>
                <strong>${field}</strong>
                <p>${fieldDescriptions[field]}</p>
              </div>
              <div class="first-career-item full">
                <b>허은영님의 진로 경로</b>
                <strong>${path}</strong>
              </div>
              <div class="first-career-item full large">
                <b>허은영님이 선택한 직업</b>
                <strong>${job}</strong>
              </div>
            </div>
          </div>
          <div class="first-career-action">
            <p>${nextCaption}</p>
            <button class="btn" onclick="${nextAction}">${nextLabel}</button>
          </div>
        </div>
      </section>
    `);
  }
  return "";
}

function renderSecondCareerCard() {
  const career = topCareer();
  const activity = state.activity || career.activity || "돌보다";
  const field = state.field || career.field || "음식&자연";
  const path = state.path || "창업";
  const job = state.job || recommendedJobs()[0].name;

  return layout(`
    <section class="career-result-page second-career-page">
      <div class="second-career-shell">
        <div class="second-career-complete-badge"><span></span>2단계 진로 카드 완성</div>
        <h1>나의 2단계 진로 카드가<br>만들어졌어요!</h1>
        <p class="second-career-sub">멘토링 경험과 미래 설계가 담긴 나만의 진로 카드를 확인해보세요.</p>

        <div class="first-career-card second-career-m1-card">
          <h2>허은영님의 진로 카드</h2>
          <div class="first-career-grid">
            <div class="first-career-item">
              <b>허은영님의 활동</b>
              <strong>${activity}</strong>
              <p>${activityDescriptions[activity]}</p>
            </div>
            <div class="first-career-item">
              <b>허은영님의 관심 분야</b>
              <strong>${field}</strong>
              <p>${fieldDescriptions[field]}</p>
            </div>
            <div class="first-career-item full">
              <b>허은영님의 진로 경로</b>
              <strong>${path}</strong>
            </div>
            <div class="first-career-item full large">
              <b>허은영님이 선택한 직업</b>
              <strong>${job}</strong>
            </div>
          </div>
        </div>

        <div class="second-career-toggles">
          ${careerAnswerToggle({
            id: "m3-answer-step02",
            step: "STEP 02",
            title: "어떤 사람이 되어있을까?",
            count: "질문 2개",
            open: true,
            content: `
              ${careerQuestionAnswer(1, "나는 어떤 사람이 되어 있을까요?", "사람들이 필요한 것을 직접 만들고 세상에 내놓는 개발자가 되어있을 것 같아요. 코드 한 줄로 누군가의 문제를 해결하는 사람이 되고 싶어요.")}
              ${careerQuestionAnswer(2, "그 이유는 무엇인가요?", "멘토님이 농업 기술로 청년들의 삶을 바꾸는 걸 보고 기술이 삶을 바꿀 수 있다는 걸 느꼈어요.")}
            `
          })}
          ${careerAnswerToggle({
            id: "m3-answer-step03",
            step: "STEP 03",
            title: "미래의 이력서",
            count: "질문 4개",
            open: false,
            content: `
              ${careerQuestionAnswer(1, "나는 어디로 진학하게 될까요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(2, "어떤 자격증이나 수상 경력을 만들고 싶나요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(3, "꼭 해보고 싶은 경험이나 활동은 무엇인가요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(4, "어떤 역량이나 스킬을 키우고 싶나요?", "작성된 내용이 없어요", true)}
            `
          })}
          ${careerAnswerToggle({
            id: "m3-answer-step04",
            step: "STEP 04",
            title: "나이별 인생 여정맵",
            count: "15~20살 6개 여정",
            open: false,
            content: `
              <div class="career-journey-grid">
                ${[15, 16, 17, 18, 19, 20].map(age => `
                  <div class="career-journey-cell">
                    <span>${age}살</span>
                    <div class="career-answer-box is-empty">작성된 내용이 없어요</div>
                  </div>
                `).join("")}
              </div>
            `
          })}
        </div>

        <div class="second-career-action">
          <button class="btn" onclick="state.mission[3]=true;go('MR-05')">Mission 04로 이동하기 →</button>
        </div>
      </div>
    </section>
  `);
}

function renderThirdCareerCard() {
  const career = topCareer();
  const activity = state.activity || career.activity || "돌보다";
  const field = state.field || career.field || "음식&자연";
  const path = state.path || "창업";
  const job = state.job || recommendedJobs()[0].name;

  return layout(`
    <section class="career-result-page second-career-page third-career-page">
      <div class="second-career-shell">
        <div class="second-career-complete-badge"><span></span>3단계 진로 카드 완성</div>
        <h1>나의 3단계 진로 카드가<br>만들어졌어요!</h1>
        <p class="second-career-sub">Mission 03의 진로 설계 기록과 Mission 04의 도전 활동 기록을 함께 확인해보세요.</p>

        <div class="first-career-card second-career-m1-card">
          <h2>허은영님의 진로 카드</h2>
          <div class="first-career-grid">
            <div class="first-career-item">
              <b>허은영님의 활동</b>
              <strong>${activity}</strong>
              <p>${activityDescriptions[activity]}</p>
            </div>
            <div class="first-career-item">
              <b>허은영님의 관심 분야</b>
              <strong>${field}</strong>
              <p>${fieldDescriptions[field]}</p>
            </div>
            <div class="first-career-item full">
              <b>허은영님의 진로 경로</b>
              <strong>${path}</strong>
            </div>
            <div class="first-career-item full large">
              <b>허은영님이 선택한 직업</b>
              <strong>${job}</strong>
            </div>
          </div>
        </div>

        <div class="third-career-divider">
          <span></span><b>Mission 03</b><span></span>
        </div>
        <div class="second-career-toggles">
          ${careerAnswerToggle({
            id: "m4-result-step02",
            step: "STEP 02",
            title: "어떤 사람이 되어있을까?",
            count: "질문 2개",
            icon: "",
            open: true,
            content: `
              ${careerQuestionAnswer(1, "나는 어떤 사람이 되어 있을까요?", "사람들이 필요한 것을 직접 만들고 세상에 내놓는 개발자가 되어있을 것 같아요. 코드 한 줄로 누군가의 문제를 해결하는 사람이 되고 싶어요.")}
              ${careerQuestionAnswer(2, "그 이유는 무엇인가요?", "멘토님이 농업 기술로 청년들의 삶을 바꾸는 걸 보고 기술이 삶을 바꿀 수 있다는 걸 느꼈어요.")}
            `
          })}
          ${careerAnswerToggle({
            id: "m4-result-step03",
            step: "STEP 03",
            title: "미래의 이력서",
            count: "질문 4개",
            icon: "",
            open: false,
            content: `
              ${careerQuestionAnswer(1, "나는 어디로 진학하게 될까요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(2, "어떤 자격증이나 수상 경력을 만들고 싶나요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(3, "꼭 해보고 싶은 경험이나 활동은 무엇인가요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(4, "어떤 역량이나 스킬을 키우고 싶나요?", "작성된 내용이 없어요", true)}
            `
          })}
          ${careerAnswerToggle({
            id: "m4-result-step04",
            step: "STEP 04",
            title: "나이별 인생 여정맵",
            count: "15~20살 6개 여정",
            icon: "",
            open: false,
            content: `
              <div class="career-journey-grid">
                ${[15, 16, 17, 18, 19, 20].map(age => `
                  <div class="career-journey-cell">
                    <span>${age}살</span>
                    <div class="career-answer-box is-empty">작성된 내용이 없어요</div>
                  </div>
                `).join("")}
              </div>
            `
          })}
        </div>

        <div class="third-career-divider">
          <span></span><b>Mission 04</b><span></span>
        </div>
        <div class="second-career-toggles">
          ${challengeRecordToggle({
            id: "m4-result-challenge01",
            step: "도전 01",
            title: "나의 첫 번째 도전",
            count: "후기 3개 · 사진 3장",
            open: true,
            photoCount: 3
          })}
          ${challengeRecordToggle({
            id: "m4-result-challenge02",
            step: "도전 02",
            title: "나의 두 번째 도전",
            count: "후기 3개 · 사진 1장",
            open: false,
            photoCount: 1
          })}
          ${challengeRecordToggle({
            id: "m4-result-challenge03",
            step: "도전 03",
            title: "나의 세 번째 도전",
            count: "후기 3개 · 사진 없음",
            open: false,
            photoCount: 0
          })}
        </div>

        <div class="third-career-secret">
          <div class="third-career-secret-icon">🔓</div>
          <div class="third-career-secret-copy">
            <em>NEW UNLOCK</em>
            <strong>시크릿 미션이 열렸어요!</strong>
            <p>Mission 01~04를 모두 완료한 특별한 친구에게만 주어지는 미션이에요.</p>
          </div>
          <button onclick="go('M5-01')">시크릿 미션 보기 →</button>
        </div>

        <div class="second-career-action third-career-action">
          <button class="btn" onclick="state.mission[4]=true;go('M4-06')">미션 종료하기 →</button>
        </div>
      </div>
    </section>
  `);
}

function secondCareerSummaryItem(label, value) {
  return `<div class="second-career-item"><span>${label}</span><strong>${value}</strong></div>`;
}

function careerQuestionAnswer(number, question, answer, empty = false) {
  return `
    <div class="career-question-item">
      <div class="career-question-head">
        <span>${number}</span>
        <strong>${question}</strong>
      </div>
      <div class="career-answer-box ${empty ? "is-empty" : ""}">${answer}</div>
    </div>
  `;
}

function challengeRecordToggle({ id, step, title, count, open, photoCount }) {
  return careerAnswerToggle({
    id,
    step,
    title,
    count,
    icon: "",
    open,
    content: `
      ${careerQuestionAnswer(1, "이 도전을 직접 해본 소감은 어떤가요?", photoCount ? "처음에는 막막했지만 직접 해보니 생각보다 재밌었어요. 농장에서 직접 작물을 심고 수확하는 경험이 정말 값졌어요." : "작성된 내용이 없어요", !photoCount)}
      ${careerQuestionAnswer(2, "이 도전을 통해 새롭게 알게 된 건 무엇이 있나요?", photoCount ? "식물이 자라는 데 이렇게 많은 과학적 원리가 숨어있다는 걸 처음 알았어요. 토양 pH, 햇빛의 양 같은 것들이 모두 연결되어 있더라고요." : "작성된 내용이 없어요", !photoCount)}
      ${careerQuestionAnswer(3, "이번 도전 경험을 한 마디로 표현해주세요.", photoCount ? "땅에서 배우는 기술!" : "작성된 내용이 없어요", !photoCount)}
      ${challengePhotoViewer(photoCount)}
    `
  });
}

function challengePhotoViewer(count) {
  const label = count ? `${count}장 업로드됨` : "업로드된 사진 없음";
  return `
    <div class="third-career-photo-section">
      <div class="third-career-photo-title">사진 기록 <span>${label}</span></div>
      <div class="third-career-photo-grid">
        ${[0, 1, 2].map((index) => index < count ? `
          <div class="third-career-photo-slot filled shade-${index + 1}">
            <strong>📷</strong>
            <small>${index === 0 ? "농장체험_01.jpg" : index === 1 ? "농장체험_02.jpg" : "농장체험_03.jpg"}</small>
          </div>
        ` : `
          <div class="third-career-photo-slot empty">
            <strong>🖼</strong>
            <small>사진 없음</small>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function careerAnswerToggle({ id, step, title, count, icon, open, content }) {
  return `
    <div class="career-answer-toggle ${open ? "open" : ""}" id="${id}">
      <button class="career-answer-head" onclick="toggleCareerAnswer('${id}')">
        <span class="career-answer-icon" aria-hidden="true">${icon || ""}</span>
        <span class="career-answer-meta">
          <em>${step}</em>
          <strong>${title}</strong>
          <small>${count}</small>
        </span>
        <span class="career-answer-arrow">${open ? "▲" : "▼"}</span>
      </button>
      <div class="career-answer-body" ${open ? "" : "hidden"}>${content}</div>
    </div>
  `;
}

function renderMissionTwo() {
  const mentor = matchedMentor();
  const tags = [mentor.field, mentor.activity, mentor.region];
  return layout(`
    <section class="mission-mentor-page">
      <div class="mission-mentor-shell">
        <div class="mission-choice-guide">나의 멘토를 확인해주세요!</div>
        <div class="mission-mentor-panel">
          <span class="chip mission-choice-chip">MISSION 02</span>
          <h1>내가 가고싶은 길을 먼저 걸어간 멘토들을 만나보세요!</h1>
          <p>매칭된 멘토의 콘텐츠를 읽고<br>직접 만나고 싶은 멘토에게 신청까지 해보세요.</p>
          <div class="mission-mentor-card-wrap">
            <div class="mission-mentor-card is-disabled" aria-label="${mentor.name} 멘토 정보">
              <div class="mission-mentor-thumb"><span>${mentor.job}</span></div>
              <div class="mission-mentor-copy">
                <em>${mentor.field} · ${mentor.activity}</em>
                <strong>${mentor.name}</strong>
                <p>${mentor.intro}</p>
                <small>${mentor.org} · ${mentor.region}</small>
                <div>${tags.map(tag => `<span>${tag}</span>`).join("")}</div>
              </div>
            </div>
          </div>
          <div class="mission-mentor-actions">
            <button class="btn" onclick="state.appliedMentor=true;openMentorDetail('mission2')">다음</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderMissionThreeBridge() {
  return layout(`
    <section class="mission-bridge-page">
      <div class="mission-bridge-shell">
        <div class="mission-bridge-toast">이제 진로 설계를 시작해볼까요?</div>
        <div class="mission-bridge-panel">
          <span class="chip mission-bridge-chip">MISSION 03</span>
          <div class="mission-bridge-copy">
            <h1>미래의 나를 그려보세요!</h1>
            <p>멘토님과의 만남이 끝났나요? 그 경험을 바탕으로 이제 나만의 진로를 그려보세요.<br>가장 길고 중요한 미션이니 차근차근 해보세요.</p>
          </div>
          <div class="mission-bridge-actions">
            <button class="btn" onclick="go('M3-02')">시작하기</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderMissionFourBridge() {
  return layout(`
    <section class="mission-bridge-page">
      <div class="mission-bridge-shell mission-four-bridge-shell">
        <div class="mission-bridge-toast">도전들을 기록해주세요!</div>
        <div class="mission-bridge-panel">
          <span class="chip mission-bridge-chip">MISSION 04</span>
          <div class="mission-bridge-copy">
            <h1>그 동안의 도전들을 기록해주세요!</h1>
            <p>MISSION 3에서 약속한 도전들, 기억하시죠?<br>실제로 해본 것들을 여기에 기록해보세요. 기록이 쌓이면 나만의 진로 포트폴리오가 완성돼요.</p>
          </div>
          <div class="mission-bridge-actions">
            <button class="btn" onclick="go('M4-02')">시작하기</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderMissionThreeReview() {
  const questions = [
    "멘토와 이야기하면서 가장 기억에 남는 말은 무엇인가요?",
    "그 말이 기억에 남는 이유는 무엇인가요?",
    "멘토와 논의했던 것 중 내가 당장 해볼 수 있는 건 무엇인가요?",
    "멘토와의 시간을 통해 내 진로에 대한 생각이 어떻게 달라졌나요?"
  ];

  return layout(`
    <section class="mission-form-page">
      <div class="mission-form-shell">
        <div class="mission-form-toast">첫번째, 멘토링 후기를 작성해주세요!</div>
        <div class="mission-form-stage" aria-label="Mission 03 단계">
          <span class="form-stage-dot active">A</span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot">B</span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot">C</span>
        </div>
        <div class="mission-form-panel">
          <span class="chip mission-form-chip">MISSION 03</span>
          <h1>멘토님과의 만남은 어땠나요?</h1>
          <div class="mission-form-list">
            ${questions.map((question, index) => `
              <div class="mission-form-field">
                <label for="mission-review-${index + 1}">${question}</label>
                <div class="mission-form-box">
                  <textarea id="mission-review-${index + 1}" placeholder="답변을 입력해주세요."></textarea>
                  <div class="mission-form-meta">
                    <span>0/200</span>
                    <strong>텍스트</strong>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mission-form-actions">
            <button class="btn secondary" onclick="go('M3-01')">이전</button>
            <button class="btn" onclick="go('M3-03')">다음</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderMissionThreeFuture() {
  const questions = [
    "나는 어떤 사람이 되어 있을까요?",
    "그 이유는 무엇인가요?"
  ];

  return layout(`
    <section class="mission-form-page">
      <div class="mission-form-shell">
        <div class="mission-form-toast">두번째, 나의 진로를 그려보세요!</div>
        <div class="mission-form-stage" aria-label="Mission 03 단계">
          <span class="form-stage-dot done" aria-label="A 완료"></span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot active">B</span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot">C</span>
        </div>
        <div class="mission-form-panel mission-form-panel-compact">
          <span class="chip mission-form-chip">MISSION 03</span>
          <h1>나는 어떤 사람이 되어 있을까요?</h1>
          <div class="mission-form-list">
            ${questions.map((question, index) => `
              <div class="mission-form-field">
                <label for="mission-future-${index + 1}">${question}</label>
                <div class="mission-form-box">
                  <textarea id="mission-future-${index + 1}" placeholder="답변을 입력해주세요."></textarea>
                  <div class="mission-form-meta">
                    <span>0/200</span>
                    <strong>텍스트</strong>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mission-form-actions">
            <button class="btn secondary" onclick="go('M3-02')">이전</button>
            <button class="btn" onclick="go('M3-04')">다음</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderMissionThreeResume() {
  const questions = [
    "나는 어디로 진학하게 될까요?",
    "어떤 자격증이나 수상 경력을 만들고 싶나요?",
    "꼭 해보고 싶은 경험이나 활동은 무엇인가요?",
    "어떤 역량이나 스킬을 키우고 싶나요?"
  ];

  return layout(`
    <section class="mission-form-page">
      <div class="mission-form-shell">
        <div class="mission-form-toast">두번째, 나의 진로를 그려보세요!</div>
        <div class="mission-form-stage" aria-label="Mission 03 단계">
          <span class="form-stage-dot done" aria-label="A 완료"></span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot active">B</span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot">C</span>
        </div>
        <div class="mission-form-panel">
          <span class="chip mission-form-chip">MISSION 03</span>
          <h1>미래의 내 이력서를 써볼까요?</h1>
          <div class="mission-form-list">
            ${questions.map((question, index) => `
              <div class="mission-form-field">
                <label for="mission-resume-${index + 1}">${question}</label>
                <div class="mission-form-box">
                  <textarea id="mission-resume-${index + 1}" placeholder="답변을 입력해주세요."></textarea>
                  <div class="mission-form-meta">
                    <span>0/500</span>
                    <strong>텍스트</strong>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mission-form-actions">
            <button class="btn secondary" onclick="go('M3-03')">이전</button>
            <button class="btn" onclick="go('M3-05')">다음</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderMissionThreeJourney() {
  const questions = [
    "15살의 여정을 작성해보세요!",
    "16살의 여정을 작성해보세요!",
    "17살의 여정을 작성해보세요!",
    "18살의 여정을 작성해보세요!",
    "19살의 여정을 작성해보세요!",
    "20살의 여정을 작성해보세요!"
  ];

  return layout(`
    <section class="mission-form-page">
      <div class="mission-form-shell">
        <div class="mission-form-toast">두번째, 나의 진로를 그려보세요!</div>
        <div class="mission-form-stage" aria-label="Mission 03 단계">
          <span class="form-stage-dot done" aria-label="A 완료"></span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot active">B</span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot">C</span>
        </div>
        <div class="mission-form-panel mission-form-panel-long">
          <span class="chip mission-form-chip">MISSION 03</span>
          <h1>나이별 인생 여정맵을 작성해 볼까요?</h1>
          <div class="mission-form-list">
            ${questions.map((question, index) => `
              <div class="mission-form-field">
                <label for="mission-journey-${index + 1}">${question}</label>
                <div class="mission-form-box">
                  <textarea id="mission-journey-${index + 1}" placeholder="답변을 입력해주세요."></textarea>
                  <div class="mission-form-meta">
                    <span>0/200</span>
                    <strong>텍스트</strong>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mission-form-actions">
            <button class="btn secondary" onclick="go('M3-04')">이전</button>
            <button class="btn" onclick="go('M3-06')">다음</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderMissionThreeChallengePlan() {
  const questions = [
    "내가 이번 달에 도전할 첫번째 활동을 적어주세요.",
    "내가 이번 달에 도전할 두번째 활동을 적어주세요.",
    "내가 이번 달에 도전할 세번째 활동을 적어주세요."
  ];

  return layout(`
    <section class="mission-form-page">
      <div class="mission-form-shell">
        <div class="mission-form-toast">세번째, 이번 달 도전할 3가지를 설정해보세요!</div>
        <div class="mission-form-stage" aria-label="Mission 03 단계">
          <span class="form-stage-dot done" aria-label="A 완료"></span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot done" aria-label="B 완료"></span>
          <span class="form-stage-line"></span>
          <span class="form-stage-dot active">C</span>
        </div>
        <div class="mission-form-panel mission-form-panel-challenge">
          <span class="chip mission-form-chip">MISSION 03</span>
          <h1>이번 달 안에 해볼 진로 활동 3가지를 정해볼까요?</h1>
          <p class="mission-form-description">거창하지 않아도 돼요. 오늘 당장 할 수 있는 작은 것도 좋아요.<br>지금 작성한 활동들은 MISSION 4에서 달성 결과를 기록하게 될 거예요.</p>
          <div class="mission-form-list mission-form-list-challenge">
            ${questions.map((question, index) => `
              <div class="mission-form-field">
                <label for="mission-challenge-${index + 1}">${question}</label>
                <div class="mission-form-box">
                  <textarea id="mission-challenge-${index + 1}" placeholder="답변을 입력해주세요."></textarea>
                  <div class="mission-form-meta">
                    <span>0/200</span>
                    <strong>텍스트</strong>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mission-form-tooltip">도전 예시 : 관련 책 읽기 / 유튜브 탐색 / 공모전 알아보기 / 체험 신청 / SNS 계정 만들기 / 가족에게 꿈 이야기하기</div>
          <div class="mission-form-actions">
            <button class="btn secondary" onclick="go('M3-05')">이전</button>
            <button class="btn" onclick="go('M3-07')">진로카드 완성하기</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderBridge(no, title, desc, next) {
  return layout(`<section class="section"><div class="container"><div class="result-panel"><span class="chip blue">Mission ${no}</span><h2>${title}</h2><p class="lead">${desc}</p><button class="btn" style="margin-top:28px" onclick="go('${next}')">시작하기</button></div></div></section>`);
}

function renderSecretMissionIntro() {
  return layout(`
    <section class="mission-bridge-page secret-intro-page">
      <div class="mission-bridge-shell mission-four-bridge-shell">
        <div class="mission-bridge-toast">시크릿 미션을 진행해주세요!</div>
        <div class="mission-bridge-panel secret-intro-panel">
          <span class="chip mission-bridge-chip">SECRET MISSION</span>
          <div class="secret-intro-center">
            <div class="mission-bridge-copy secret-intro-copy">
              <h1>시크릿 미션을 진행해보세요!</h1>
              <p>MISSION 1~4를 모두 해낸 당신에게만 보이는 특별한 미션이에요.<br>이번엔 네가 스스로 새로운 진로활동을 찾아서 도전하고 기록해주세요.</p>
              <p>이 미션을 달성한 사람에게는 특별한 리워드가 기다리고 있어요!</p>
            </div>
            <div class="mission-bridge-actions secret-intro-actions">
              <button class="btn" onclick="go('M5-02')">시크릿 미션 도전하기</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderFormStep(step, title, count, next) {
  return layout(`<section class="section"><div class="container"><span class="chip blue">${step} / 5</span><h2>${title}</h2><div class="form">${Array.from({length: count}, (_,i)=>`<div class="field"><label>Q${i+1}. 나의 생각을 적어보세요</label><textarea>멘토링을 통해 새롭게 알게 된 점을 기록합니다.</textarea></div>`).join("")}</div><button class="btn" style="margin-top:24px" onclick="go('${next}')">다음</button></div></section>`);
}

function renderJourneyMap() {
  return renderFormStep("STEP 04", "나이별 인생 여정맵", 6, "M3-06");
}

function renderChallengeSetup() {
  return layout(`<section class="section"><div class="container"><span class="chip blue">STEP 05 / 5</span><h2>도전할 진로활동 설정</h2><div class="form">${[1,2,3].map(i=>`<div class="field"><label>도전 ${String(i).padStart(2,"0")}</label><input value="${["로컬 농산물 레시피 기록하기","환경 캠페인 조사하기","멘토 인터뷰 질문 만들기"][i-1]}"></div>`).join("")}</div><button class="btn" style="margin-top:24px" onclick="go('M3-07')">진로 카드 완성하기</button></div></section>`);
}

function renderChallengeList() {
  const allDone = state.challengeDone.every(Boolean);
  const selected = state.selectedChallenge;
  return layout(`
    <section class="mission-bridge-page mission-challenge-page">
      <div class="mission-bridge-shell mission-four-bridge-shell">
        <div class="mission-bridge-toast">첫번째, 도전 목록을 선택하고 기록해주세요.</div>
        <div class="mission-bridge-panel mission-challenge-panel">
          <span class="chip mission-bridge-chip">MISSION 04</span>
          <h1 class="mission-challenge-title">그 동안 어떤 도전을 했나요?</h1>
          <div class="mission-challenge-grid">
            ${[0, 1, 2].map((index) => `
              <button
                type="button"
                class="mission-challenge-card ${selected === index ? "selected" : ""} ${state.challengeDone[index] ? "completed" : ""}"
                onclick="state.selectedChallenge=${index};render()"
              >
                <span>도전 ${String(index + 1).padStart(2, "0")}</span>
              </button>
            `).join("")}
          </div>
          <div class="mission-challenge-actions">
            <button class="btn secondary" ${selected === null ? "disabled" : "onclick=\"go('M4-03')\""}>작성하기</button>
            <button class="btn" ${allDone ? "onclick=\"go('M4-05')\"" : "disabled"}>다음 단계로 이동하기</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderChallengeRecord() {
  const challengeIndex = state.selectedChallenge ?? state.challengeDone.findIndex((done) => !done);
  const targetIndex = challengeIndex >= 0 ? challengeIndex : 0;
  const popup = state.photoPopupOpen ? renderPhotoUploadModal("M4-03") : "";
  const fields = [
    "이 도전을 직접 해본 소감은 어떤가요?",
    "이 도전을 통해 새롭게 알게된 건 무엇이 있나요?",
    "이번 도전 경험을 한 마디로 표현해주세요."
  ];

  return layout(`
    <section class="mission-record-page">
      <div class="mission-record-shell">
        <div class="mission-record-toast">도전 ${targetIndex + 1}을 기록해주세요.</div>
        <div class="mission-record-panel">
          <span class="chip mission-bridge-chip">MISSION 04</span>
          <h1>어떤 도전을 해냈나요?</h1>
          <div class="mission-record-list">
            ${fields.map((question, index) => `
              <div class="mission-record-field">
                <label for="m4-record-${index + 1}">${question}</label>
                <div class="mission-record-box">
                  <textarea id="m4-record-${index + 1}" placeholder="답변을 입력해주세요."></textarea>
                  <div class="mission-record-meta">
                    <span>0/500</span>
                    <strong>텍스트</strong>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mission-record-tip">예시 : 관련 유튜브 5개 봤는데, 생각보다 그 분야가 다양하다는 걸 알게 됐어. 그 중 UX 디자인이 특히 끌렸어!</div>
          <div class="mission-record-photo">
            <h2>사진 업로드(선택)</h2>
            <p>책, 영상 캡처, 체험 현장 사진 등 무엇이든 괜찮아요.</p>
            <div class="mission-record-photo-grid">
              <button class="mission-record-upload-card" onclick="state.photoPopupOpen=true;state.photoPopupCase='empty';render()">
                <span>+</span>
                <strong>사진 업로드</strong>
              </button>
              <button class="mission-record-photo-slot" onclick="state.photoPopupOpen=true;state.photoPopupCase='partial';render()" aria-label="1장 업로드 케이스 보기"></button>
              <button class="mission-record-photo-slot" onclick="state.photoPopupOpen=true;state.photoPopupCase='full';render()" aria-label="3장 업로드 케이스 보기"></button>
              <button class="mission-record-photo-slot" onclick="state.photoPopupOpen=true;state.photoPopupCase='error-size';render()" aria-label="오류 케이스 보기"></button>
            </div>
          </div>
          <div class="mission-record-actions">
            <button class="btn" onclick="state.challengeDone[${targetIndex}]=true;state.selectedChallenge=null;state.photoPopupOpen=false;go('M4-02')">작성 완료하기</button>
          </div>
        </div>
      </div>
      ${popup}
    </section>
  `);
}

function renderPhotoUploadModal(returnScreen) {
  const cases = [
    ["empty", "초기"],
    ["partial", "1장 업로드"],
    ["full", "3장 최대"],
    ["error-size", "용량 초과"],
    ["error-ext", "형식 오류"]
  ];
  const active = state.photoPopupCase || "empty";
  return `
    <div class="photo-upload-backdrop" role="dialog" aria-modal="true" aria-label="사진 업로드 팝업">
      <div class="photo-upload-modal">
        <div class="photo-upload-tabs">
          ${cases.map(([id, label]) => `<button class="${active === id ? "active" : ""}" onclick="state.photoPopupCase='${id}';render()">${label}</button>`).join("")}
        </div>
        ${photoUploadCase(active, returnScreen)}
      </div>
    </div>
  `;
}

function photoUploadCase(type, returnScreen) {
  const isErrorSize = type === "error-size";
  const isErrorExt = type === "error-ext";
  const isError = isErrorSize || isErrorExt;
  const uploadedCount = type === "partial" ? 1 : type === "full" ? 3 : 0;
  const title = type === "full" ? "최대 업로드 수에 도달했어요" : isError ? "파일을 다시 선택해주세요" : uploadedCount ? "사진을 더 추가하거나 클릭해서 선택하세요" : "여기에 사진을 드래그하거나 클릭해서 선택하세요";
  const desc = type === "full"
    ? "3장이 모두 업로드됐습니다. 삭제 후 다시 추가할 수 있어요."
    : isErrorSize
      ? "파일당 10MB 이하인 JPG 또는 PNG 파일을 선택해주세요."
      : isErrorExt
        ? "JPG, PNG 형식만 업로드 가능합니다. GIF, WEBP, PDF 등은 지원하지 않아요."
        : uploadedCount
          ? "JPG, PNG · 10MB 이하 · 최대 3장 (2장 더 추가 가능)"
          : "JPG, PNG 형식 · 파일당 10MB 이하 · 최대 3장";
  const errorText = isErrorSize
    ? "파일 용량 초과 — 10MB 이하의 사진만 업로드할 수 있어요. (선택한 파일: 15.2MB)"
    : isErrorExt
      ? "지원하지 않는 파일 형식 — JPG 또는 PNG 파일만 업로드할 수 있어요. (선택한 파일: .gif)"
      : "";

  return `
    <div class="photo-upload-card">
      <div class="photo-upload-header">
        <div>
          <h3>사진 업로드</h3>
          <p>${type === "full" ? "최대 3장까지 업로드할 수 있어요" : "도전 활동을 기록한 사진을 올려주세요"}</p>
        </div>
        <button class="photo-upload-close" onclick="state.photoPopupOpen=false;render()">×</button>
      </div>
      <div class="photo-upload-body">
        ${isError ? `<div class="photo-upload-error">${errorText}</div>` : ""}
        <div class="photo-drop-zone ${type === "full" ? "disabled" : ""} ${isError ? "error" : ""}">
          <input type="file" accept=".jpg,.jpeg,.png" multiple>
          <span>${type === "full" ? "✓" : isError ? "!" : "+"}</span>
          <strong>${title}</strong>
          <p>${desc}</p>
        </div>
        <div class="photo-upload-tags">
          <span>JPG · PNG</span>
          <span>파일당 10MB 이하</span>
          <span>최대 3장</span>
        </div>
        <div class="photo-upload-counter">
          <span>${uploadedCount} / 3장 업로드됨${type === "full" ? " (최대 도달)" : ""}</span>
          <div>${[0, 1, 2].map((i) => `<i class="${i < uploadedCount ? "filled" : ""}"></i>`).join("")}</div>
        </div>
        <div class="photo-upload-slots">
          ${[0, 1, 2].map((i) => i < uploadedCount ? photoFilledSlot(i) : `<div class="photo-upload-slot-empty"><span>+</span><small>추가</small></div>`).join("")}
        </div>
      </div>
      <div class="photo-upload-footer">
        <button class="btn secondary" onclick="state.photoPopupOpen=false;render()">취소</button>
        <button class="btn" ${uploadedCount === 0 ? "disabled" : `onclick="state.photoPopupOpen=false;go('${returnScreen}')"`}>사진 업로드하기</button>
      </div>
    </div>
  `;
}

function photoFilledSlot(index) {
  const names = ["농장체험_01.jpg", "농장체험_02.jpg", "농장체험_03.jpg"];
  return `<div class="photo-upload-slot-filled shade-${index + 1}"><button>×</button><span>${names[index]}</span></div>`;
}

function renderPhotoPopup(type) {
  return layout(`<section class="section"><div class="container"><span class="chip blue">${type}-03</span><h2>사진 업로드 팝업 케이스</h2><div class="grid three"><div class="card"><h3>업로드 전</h3><div class="photo">파일 선택</div></div><div class="card"><h3>1장 업로드</h3><div class="photo">image_01.png</div></div><div class="card"><h3>최대 3장</h3>${photoGrid()}</div></div><div class="grid two" style="margin-top:22px"><div class="card"><h3>용량 초과 오류</h3><p>10MB 이하 파일만 업로드할 수 있어요.</p></div><div class="card"><h3>파일 형식 오류</h3><p>JPG/PNG 파일만 업로드할 수 있어요.</p></div></div><button class="btn" style="margin-top:24px" onclick="go('${type==="M4"?"M4-03":"M5-02"}')">업로드 완료</button></div></section>`);
}

function renderMissionFourEnd() {
  return layout(`
    <section class="mission-four-end-page">
      <div class="mission-four-end-content">
        <h1>모든 미션을 완료했어요!</h1>
        <div class="mission-four-end-copy">
          <p>이제 진짜 포트폴리오가 완성됐어요.</p>
          <p>MISSION 01~04까지 직접 탐색하고, 만나고, 설계하고 도전한 이야기가 모두 담겨있어요!</p>
          <p>3회차 공유회에서 모두에게 자랑해보세요!</p>
        </div>
        <button class="btn mission-four-end-cta" onclick="go('PF-01')">나의 포트폴리오 확인하러 가기</button>
      </div>
    </section>
  `);
}

function renderSecretWrite() {
  const popup = state.photoPopupOpen ? renderPhotoUploadModal("M5-02") : "";
  const fields = [
    "내가 도전한 활동은 무엇인가요?",
    "언제, 어디서 활동했나요?",
    "이 활동을을 통해 진로에 대해 새롭게 알게 된 것은 무엇인가요?"
  ];

  return layout(`
    <section class="mission-record-page mission-secret-record-page">
      <div class="mission-record-shell">
        <div class="mission-record-toast">시크릿 미션 기록하기</div>
        <div class="mission-record-panel mission-secret-record-panel">
          <span class="chip mission-bridge-chip">SECRET MISSION</span>
          <h1>스스로 찾아서 도전한 진로활동이 있나요?</h1>
          <p class="mission-secret-record-subtitle">MISSION 3에서 정한 3가지 외에 스스로 새롭게 찾아 도전한 활동을 적어주세요.</p>
          <div class="mission-record-list mission-secret-record-list">
            ${fields.map((question, index) => `
              <div class="mission-record-field">
                <label for="m5-record-${index + 1}">${question}</label>
                <div class="mission-record-box">
                  <textarea id="m5-record-${index + 1}" placeholder="답변을 입력해주세요."></textarea>
                  <div class="mission-record-meta">
                    <span>0/500</span>
                    <strong>텍스트</strong>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="mission-record-photo">
            <h2>사진 업로드(선택)</h2>
            <p>책, 영상 캡처, 체험 현장 사진 등 무엇이든 괜찮아요.</p>
            <div class="mission-record-photo-grid">
              <button class="mission-record-upload-card" onclick="state.photoPopupOpen=true;state.photoPopupCase='empty';render()">
                <span>+</span>
                <strong>사진 업로드</strong>
              </button>
              <button class="mission-record-photo-slot" onclick="state.photoPopupOpen=true;state.photoPopupCase='partial';render()" aria-label="1장 업로드 케이스 보기"></button>
              <button class="mission-record-photo-slot" onclick="state.photoPopupOpen=true;state.photoPopupCase='full';render()" aria-label="3장 업로드 케이스 보기"></button>
              <button class="mission-record-photo-slot" onclick="state.photoPopupOpen=true;state.photoPopupCase='error-size';render()" aria-label="오류 케이스 보기"></button>
            </div>
          </div>
          <div class="mission-record-actions">
            <button class="btn" onclick="state.secretDone=true;state.photoPopupOpen=false;go('M5-04')">작성 완료하기</button>
          </div>
          <div class="mission-record-warning">⚠ 잠깐! MISSION 4에서 기록한 활동과 같은 내용이면 승인이 어려울 수 있어요. 진짜 새로운 활동인지 확인해주세요!</div>
        </div>
      </div>
      ${popup}
    </section>
  `);
}

function renderSecretMissionSuccess() {
  return layout(`
    <section class="secret-success-page">
      <div class="secret-success-content">
        <h1>시크릿 미션 제출을 성공했어요!</h1>
        <div class="secret-success-copy">
          <p>시크릿 미션까지 모두 성공했어요.</p>
          <p>MYB팀에서 준비한 리워드를 받아가세요.</p>
        </div>
        <button class="btn secret-success-cta" onclick="go('M5-06')">다음</button>
      </div>
    </section>
  `);
}

function renderSecretMissionFail() {
  return layout(`
    <section class="secret-success-page secret-fail-page">
      <div class="secret-success-content">
        <h1>시크릿 미션 제출을 실패했어요!</h1>
        <div class="secret-success-copy">
          <p>아쉽게도 선착순 마감되었어요.</p>
          <p>다음에 다시 도전해주세요.</p>
        </div>
        <button class="btn secret-success-cta" onclick="go('M5-06')">다음</button>
      </div>
    </section>
  `);
}

function renderAllMissionEnd() {
  return layout(`
    <section class="mission-four-end-page mission-all-end-page">
      <div class="mission-four-end-content mission-all-end-content">
        <h1>모든 미션을 완료했어요!</h1>
        <div class="mission-four-end-copy mission-all-end-copy">
          <p>이제 진짜 포트폴리오가 완성됐어요.</p>
          <p>MISSION 01~05까지 직접 탐색하고, 만나고, 설계하고 도전한 이야기가 모두 담겨있어요!</p>
          <p>3회차 공유회에서 모두에게 자랑해보세요!</p>
        </div>
        <button class="btn mission-four-end-cta mission-all-end-cta" onclick="go('PF-01')">최종 포트폴리오 확인하러 가기</button>
      </div>
    </section>
  `);
}

function renderPortfolioList() {
  const portfolios = Array.from({ length: 12 }, (_, index) => ({
    no: index + 1,
    date: "24.11.22",
    target: index % 2 === 0 ? "PF-02A" : "PF-02B",
  }));

  return layout(`
    <section class="portfolio-list-page">
      <div class="portfolio-list-wrap">
        <h1>내 포트폴리오 리스트</h1>
        <div class="portfolio-card-grid" aria-label="포트폴리오 목록">
          ${portfolios.map((portfolio) => `
            <button class="portfolio-card" onclick="go('${portfolio.target}')" aria-label="사용자의 포트폴리오 ${String(portfolio.no).padStart(2, "0")} 상세 보기">
              <strong>사용자의 포트폴리오 ${String(portfolio.no).padStart(2, "0")}</strong>
              <span><i aria-hidden="true">i</i> 작성 완료 ${portfolio.date}</span>
            </button>
          `).join("")}
        </div>
      </div>
    </section>
  `);
}

function renderPortfolioDetail(hasSecret) {
  return layout(`
    <section class="final-portfolio-page ${hasSecret ? "case-a" : "case-b"}">
      <div class="final-portfolio-shell">
        <h1>나의 진로 카드</h1>
        ${finalPortfolioCareerCard()}

        <div class="third-career-divider">
          <span></span><b>Mission 03 — 나의 답변</b><span></span>
        </div>
        <div class="second-career-toggles">
          ${careerAnswerToggle({
            id: hasSecret ? "pf-a-step02" : "pf-b-step02",
            step: "STEP 02",
            title: "어떤 사람이 되어있을까?",
            count: "질문 2개",
            icon: "🪞",
            open: false,
            content: `
              ${careerQuestionAnswer(1, "나는 어떤 사람이 되어 있을까요?", "사람들이 필요한 것을 직접 만들고 세상에 내놓는 개발자가 되어있을 것 같아요. 코드 한 줄로 누군가의 문제를 해결하는 사람이 되고 싶어요.")}
              ${careerQuestionAnswer(2, "그 이유는 무엇인가요?", "멘토님이 농업 기술로 청년들의 삶을 바꾸는 걸 보고 기술이 삶을 바꿀 수 있다는 걸 느꼈어요.")}
            `
          })}
          ${careerAnswerToggle({
            id: hasSecret ? "pf-a-step03" : "pf-b-step03",
            step: "STEP 03",
            title: "미래의 이력서",
            count: "질문 4개",
            icon: "📄",
            open: false,
            content: `
              ${careerQuestionAnswer(1, "나는 어디로 진학하게 될까요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(2, "어떤 자격증이나 수상 경력을 만들고 싶나요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(3, "꼭 해보고 싶은 경험이나 활동은 무엇인가요?", "작성된 내용이 없어요", true)}
              ${careerQuestionAnswer(4, "어떤 역량이나 스킬을 키우고 싶나요?", "작성된 내용이 없어요", true)}
            `
          })}
          ${careerAnswerToggle({
            id: hasSecret ? "pf-a-step04" : "pf-b-step04",
            step: "STEP 04",
            title: "나이별 인생 여정맵",
            count: "15~20살 6개 여정",
            icon: "🗺",
            open: false,
            content: `
              <div class="career-journey-grid">
                ${[15, 16, 17, 18, 19, 20].map(age => `
                  <div class="career-journey-cell">
                    <span>${age}살</span>
                    <div class="career-answer-box is-empty">작성된 내용이 없어요</div>
                  </div>
                `).join("")}
              </div>
            `
          })}
        </div>

        <div class="third-career-divider">
          <span></span><b>Mission 04 — 나의 도전 기록</b><span></span>
        </div>
        <div class="second-career-toggles">
          ${challengeRecordToggle({
            id: hasSecret ? "pf-a-challenge01" : "pf-b-challenge01",
            step: "도전 01",
            title: "나의 첫 번째 도전",
            count: "후기 3개 · 사진 3장",
            open: true,
            photoCount: 3
          })}
          ${challengeRecordToggle({
            id: hasSecret ? "pf-a-challenge02" : "pf-b-challenge02",
            step: "도전 02",
            title: "나의 두 번째 도전",
            count: "후기 3개 · 사진 1장",
            open: false,
            photoCount: 1
          })}
          ${challengeRecordToggle({
            id: hasSecret ? "pf-a-challenge03" : "pf-b-challenge03",
            step: "도전 03",
            title: "나의 세 번째 도전",
            count: "후기 3개 · 사진 없음",
            open: false,
            photoCount: 0
          })}
        </div>

        ${hasSecret ? secretMissionCompleteToggle() : ""}

        <div class="final-portfolio-action">
          <button class="btn" onclick="go('PF-01')">포트폴리오 목록으로 →</button>
        </div>
      </div>
    </section>
  `);
}

function finalPortfolioCareerCard() {
  const career = topCareer();
  const activity = state.activity || career.activity || "돌보다";
  const field = state.field || career.field || "음식&자연";
  const path = state.path || "창업";
  const job = state.job || recommendedJobs()[0].name;

  return `
    <div class="first-career-card final-portfolio-m1-card">
      <h2>허은영님의 진로 카드</h2>
      <div class="first-career-grid">
        <div class="first-career-item">
          <b>허은영님의 활동</b>
          <strong>${activity}</strong>
          <p>${activityDescriptions[activity]}</p>
        </div>
        <div class="first-career-item">
          <b>허은영님의 관심 분야</b>
          <strong>${field}</strong>
          <p>${fieldDescriptions[field]}</p>
        </div>
        <div class="first-career-item full">
          <b>허은영님의 진로 경로</b>
          <strong>${path}</strong>
        </div>
        <div class="first-career-item full large">
          <b>허은영님이 선택한 직업</b>
          <strong>${job}</strong>
        </div>
      </div>
    </div>
  `;
}

function secretMissionCompleteToggle() {
  return `
    <div class="third-career-divider final-secret-divider">
      <span></span><b>Secret Mission — 나의 시크릿 도전</b><span></span>
    </div>
    <div class="secret-mission-toggle open" id="pf-a-secret">
      <button class="secret-mission-head" onclick="toggleCareerAnswer('pf-a-secret')">
        <span class="secret-mission-icon" aria-hidden="true">✨</span>
        <span class="secret-mission-meta">
          <em>SECRET</em>
          <strong>내가 스스로 찾아서 도전한 진로활동</strong>
          <small>답변 3개 · 사진 2장</small>
        </span>
        <span class="career-answer-arrow">▲</span>
      </button>
      <div class="career-answer-body secret-mission-body">
        <div class="secret-mission-intro">MISSION 03에서 정한 3가지 외에 스스로 새롭게 찾아 도전한 활동을 기록했어요.</div>
        ${secretMissionAnswer(1, "내가 도전한 활동은 무엇인가요?", "오픈소스 농업 데이터 시각화 프로젝트에 참여했어요. 공공데이터를 활용해 작물별 수확량을 지도로 표현하는 작업이었어요.")}
        ${secretMissionAnswer(2, "언제, 어디서 활동했나요?", "2024년 11월, 온라인 해커톤 플랫폼에서 3일간 진행했어요.")}
        ${secretMissionAnswer(3, "이 활동을 통해 진로에 대해 새롭게 알게 된 것은 무엇인가요?", "농업과 기술이 이렇게 가까이 있다는 걸 실감했어요. 데이터를 다루는 게 재밌었고 개발자로서의 방향이 더 선명해진 것 같아요.")}
        ${secretMissionPhotos()}
      </div>
    </div>
  `;
}

function secretMissionAnswer(number, question, answer) {
  return `
    <div class="secret-question-item">
      <div class="secret-question-head">
        <span>${number}</span>
        <strong>${question}</strong>
      </div>
      <div class="secret-answer-box">${answer}</div>
    </div>
  `;
}

function secretMissionPhotos() {
  const photos = [
    ["💻", "해커톤_01.jpg"],
    ["📊", "해커톤_02.jpg"],
    ["🖼", "사진 없음"],
  ];
  return `
    <div class="secret-photo-section">
      <div class="secret-photo-title">사진 기록 <span>2장</span></div>
      <div class="third-career-photo-grid">
        ${photos.map(([icon, name], index) => `
          <div class="secret-photo-slot ${index < 2 ? "filled" : "empty"}">
            <strong>${icon}</strong>
            <small>${name}</small>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderAbout() {
  const activeAboutStep = state.aboutStep || 1;
  const goals = [
    ["나다움 기반<br>진로 인식 형성", "내 흥미와 강점을 기준으로<br>진로를 바라보는 눈을 만듭니다."],
    ["진로 탐색 경험을 통한<br>진로 설계 역량 강화", "54개의 다양한 직무 경험으로<br>나다운 진로를 설계하도록 돕습니다."],
    ["자기주도적<br>진로 판단 및 실행력 확보", "진로를 판단하고 행동으로 옮길 수 있는<br>실행력을 갖출 수 있습니다."],
  ];
  const missions = [
    ["Mission 1", "진로탐색 테스트"],
    ["Mission 2", "멘토 콘텐츠 열람<br>및 멘토링 신청"],
    ["Mission 3", "멘토링 프로그램 진행"],
    ["Mission 4", "진로설계시트 작성"],
  ];
  const programSteps = [
    [1, "STEP 01", "진로탐색 교육", "AI로 관심사에 따른 직무를 추천받고<br>나와 닮은 멘토를 찾습니다."],
    [2, "STEP 02", "멘토링 + 진로설계", "멘토를 만나 직무 이야기를 듣고<br>진로를 스스로 설계해봅니다."],
    [3, "STEP 03", "진로 활동 미션", "진로 계획에 도전하는 미션을<br>달성하면서 진로포트폴리오 완성합니다."],
  ];
  const webFeatures = [
    [1, "AI 진로탐색", "9개 분야 × 6가지 활동 기반 관심사 분석,<br>나의 성향에 딱 맞는 진로유형과 직업을 AI가 추천"],
    [1, "멘토 콘텐츠", "현직자들이 지금까지 만들어온 생생한 커리어 이야기,<br>내가 원하는 꿈을 골라 읽는 재미"],
    [2, "진로설계 시트", "미래의 내 이력서, 나이별 인생 여정맵을<br>직접 그려보는 나만의 진로 그리기"],
    [2, "진로 포트폴리오 자동 생성", "모든 미션의 선택·경험·기록이<br>하나의 완성된 포트폴리오로 자동으로 정리"],
    [3, "미션 & 게이미피케이션", "미션을 하나씩 완료하는 쾌감과<br>미션 속에는 숨겨진 리워드를 받는 쏠쏠함"],
    [3, "AI 챗봇", "Q&A부터 멘토 추천까지<br>궁금한 게 생기면 언제든지 물어볼 수 있는 친구"],
  ];
  const schoolFaqs = [
    ["학교 참여 신청은 어떻게 하나요?", "현재는 파일럿 단계로, 전라남도 진도·완도 지역 중학교를 대상으로 운영 중입니다.<br>향후 참여 학교 확대 시 별도 공지와 신청 절차를 안내해 드릴 예정입니다.<br>관심 있으신 학교는 아래 문의처로 연락 주시기 바랍니다."],
    ["이 프로그램은 수업 시간에 활용할 수 있나요?", "네, 가능합니다. 창의적 체험활동, 진로 교과 시간 등과 연계하여 활용하시기를 권장드립니다.<br>회차별 오프라인 프로그램 외에도, 웹툴 미션은 회차와 회차 사이 기간에 학생이<br>자기주도적으로 수행하도록 설계되어 있습니다."],
    ["프로그램 전체 일정은 어떻게 되나요?", "총 3회차 오프라인 프로그램과 온라인 웹툴 미션이 연계되어 진행됩니다.<br>각 회차 사이 간격은 약 1.5주이며, 전체 프로그램 기간은 약 4~5주입니다.<br>구체적인 일정은 운영팀에서 학교 일정에 맞춰 조율해 드립니다."],
    ["향후 다른 지역 또는 더 많은 학교로 확대될 예정인가요?", "네, 그것이 MYB 멘토링의 궁극적인 목표입니다. 2026년 여름 진도 지역 파일럿을 시작으로,<br>성과 데이터와 사례를 기반으로 전국 인구감소지역 및 소외지역 학교로 단계적으로 확대해 나갈 계획입니다."],
  ];
  const partnerFaqs = [
    ["멘토로 참여하고 싶은데 어떻게 신청하나요?", "멘토는 현재 아모레퍼시픽 임직원 및 외부 현직자를 대상으로 모집하고 있습니다.<br>콘텐츠 기반 멘토와 대면 멘토 두 가지 유형으로 참여하실 수 있습니다.<br>멘토 지원 및 문의는 아래 연락처로 주시면 안내해 드립니다."],
    ["프로그램 관련 협업이나 파트너십 문의는 어디로 하면 되나요?", "교육청, 지자체, 기업 등 협업 관련 문의는 아래 연락처를 통해 주시면 담당자가 안내해 드립니다."],
  ];

  return layout(`
    <section class="about-page">
      <div class="about-visual-hero" aria-label="MYB 소개 대표 이미지">
        <span>MEET YOUR BEAUTY<br>MENTORING</span>
      </div>

      <section class="about-intro">
        <h1>새로운 나의 꿈을 발견하는 순간</h1>
        <p>
          'MEET YOUR BEAUTY(MYB)' 캠페인은 획일적인 아름다움의 기준이 아닌,<br>
          자기 이해를 바탕으로 성장하도록 돕는 프로그램 입니다.<br><br>
          이러한 취지를 바탕으로 청소년의 자기 이해를 돕는 미션과 실제 직무를 경험하는<br>
          현직자 멘토링을 지원하며, 청소년의 건강한 진로 탐색과 성장을 응원합니다.
        </p>
      </section>

      <section class="about-program">
        <h2>MYB 멘토링 프로그램</h2>
        <p class="about-section-copy">진로 탐색부터 멘토링, 포트폴리오 완성까지<br>미션 수행을 통한 3단계 프로그램으로 나다운 진로를 설계를 돕습니다.</p>

        <div class="about-spec-table">
          <div class="about-spec-row">
            <div class="about-spec-label">활동목표</div>
            <div class="about-goal-grid">
              ${goals.map(([title, desc]) => `
                <div class="about-goal-card">
                  <strong>${title}</strong>
                  <p>${desc}</p>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="about-spec-row">
            <div class="about-spec-label">주요활동</div>
            <div class="about-mission-row">
              ${missions.map(([step, title]) => `<div class="about-mission-pill"><span>${step}</span><b>${title}</b></div>`).join("")}
            </div>
          </div>

          <div class="about-spec-row">
            <div class="about-spec-label">프로그램</div>
            <div class="about-step-grid">
              ${programSteps.map(([index, step, title, desc]) => `
                <div class="about-step-card">
                  <span>${step}</span>
                  <strong>${title}</strong>
                  <p>${desc}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <p class="about-apply-copy">아이들이 나다운 진로를 찾을 수 있도록 MYB와 함께 시작해보세요.</p>
        <button class="about-apply-btn" type="button">MYB 멘토링 프로그램 신청하기</button>
      </section>

      <section class="about-webtool">
        <h2>이 과정을 돕는 MYB 온라인 홈페이지</h2>
        <p class="about-section-copy">MYB 온라인 홈페이지는 진로 탐색부터 설계까지, 전 과정을 함께하는 도구입니다.<br>학교에서나, 집에서 어디서든 함께할 수 있습니다.</p>
        <div class="about-orbit">
          ${programSteps.map(([index, step, title, desc]) => `
            <button type="button" class="about-orbit-circle ${activeAboutStep === index ? "active" : ""}" data-about-step="${index}" onmouseenter="setAboutStep(${index})" onfocus="setAboutStep(${index})">
              <span>${step}</span>
              <b>${title}</b>
              <p>${desc}</p>
            </button>
          `).join("")}
        </div>
        <div class="about-feature-grid">
          ${webFeatures.map(([step, title, desc]) => `
            <div class="about-feature-item ${activeAboutStep === step ? "active" : ""}" data-about-step="${step}">
              <strong>${title}</strong>
              <p>${desc}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="about-faq">
        <h2>Q&A</h2>
        <p class="about-section-copy">MYB멘토링은 세상의 모든 청소년들에게 열려있습니다</p>
        ${aboutFaqGroup("학교 선생님 및 교육 기관", schoolFaqs)}
        ${aboutFaqGroup("외부 관계자 및 멘토 지원자", partnerFaqs)}
      </section>
    </section>
  `);
}

function aboutFaqGroup(title, items) {
  return `
    <div class="about-faq-group">
      <h3>${title}</h3>
      ${items.map(([question, answer]) => `
        <article class="about-faq-card">
          <h4>Q. ${question}</h4>
          <p>A. ${answer}</p>
        </article>
      `).join("")}
    </div>
  `;
}

function renderAIPage() {
  state.chatOpen = true;
  return layout(`<section class="section"><div class="container"><h2>AI 튜터 대화 UI</h2><p class="lead" style="margin:0">전체 페이지 FAB에서 열리는 글로벌 오버레이입니다.</p></div></section>`);
}

function renderError(code, title, desc, target, label) {
  return layout(`<section class="section"><div class="container"><div class="result-panel"><h1>${code}</h1><h2>${title}</h2><p class="lead">${desc}</p><button class="btn" style="margin-top:26px" onclick="go('${target}')">${label}</button></div></div></section>`, { hideFab: true });
}

function renderResult(id, title, desc, next, label) {
  const isFieldResult = id === "M1-04";
  const guide = isFieldResult ? "두번째, 나에게 맞는 분야를 찾아주세요!" : "첫번째, 나에게 맞는 꿈의 방향을 찾아보세요!";
  const resultName = isFieldResult ? (state.field || topField()) : (state.activity || topActivity());
  const resultDesc = isFieldResult ? fieldDescriptions[resultName] : activityDescriptions[resultName];
  return layout(`
    <section class="mission-result-page ${isFieldResult ? "stage-two" : "stage-one"}">
      <div class="mission-choice-shell">
        <div class="mission-choice-guide">${guide}</div>
        <div class="mission-stage-indicator" aria-label="Mission 01 단계 진행">
          <span class="stage-dot done">1</span>
          <span class="stage-line"></span>
          <span class="stage-dot ${isFieldResult ? "active" : ""}">2</span>
          <span class="stage-line"></span>
          <span class="stage-dot">3</span>
        </div>
        <div class="mission-result-panel">
          <span class="chip blue mission-choice-chip">MISSION 01</span>
          <h1>${title}</h1>
          <div class="mission-result-card">
            <div class="mission-result-visual" aria-hidden="true">${isFieldResult ? "●" : "◆"}</div>
            <strong>${resultName}</strong>
            <p>${resultDesc || desc}</p>
          </div>
          <div class="mission-choice-actions">
            <button class="btn secondary" disabled>이전</button>
            <button class="btn" onclick="go('${next}')">${label}</button>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderCompletion(title, desc, next, label) {
  return layout(`<section class="section"><div class="container"><div class="result-panel"><span class="chip green">완료</span><h2>${title}</h2><p class="lead">${desc}</p><button class="btn" style="margin-top:28px" onclick="go('${next}')">${label}</button></div></div></section>`);
}

function toggle(title, content, open) {
  return `<div class="toggle"><button onclick="this.parentElement.classList.toggle('is-open'); const c=this.nextElementSibling; c.hidden=!c.hidden">${title}<span>⌄</span></button><div class="toggle-content" ${open ? "" : "hidden"}>${content}</div></div>`;
}

function toggleCareerAnswer(id) {
  const group = document.getElementById(id);
  if (!group) return;
  const body = group.querySelector(".career-answer-body");
  const arrow = group.querySelector(".career-answer-arrow");
  const open = !group.classList.contains("open");
  group.classList.toggle("open", open);
  if (body) body.hidden = !open;
  if (arrow) arrow.textContent = open ? "▲" : "▼";
}

function photoGrid() {
  return `<div class="photo-grid"><div class="photo">사진 01</div><div class="photo">사진 02</div><div class="photo">사진 03</div></div>`;
}

function footer() {
  return `<footer class="footer"><div class="container"><div class="grid two"><div><b>MYB Mentoring</b><p>멘토링 이후, 나의 도전과 기록이 진로 포트폴리오가 됩니다.</p></div><div><b>프로그램/멘토지원/파트너십 문의</b><p>csr@amorepacific.com</p></div></div><p>© 2026 MYB Mentoring. All rights reserved.</p></div></footer>`;
}

function renderChatPanel() {
  return `<aside class="chat-panel"><div class="chat-head"><div><b>MYB AI 튜터</b><br><small>진로 탐색 도우미 · 항상 온라인</small></div><button class="btn secondary" onclick="toggleChat()">닫기</button></div><div class="chat-body">${state.chat.map(m=>`<div class="bubble ${m.sender}">${m.text}</div>`).join("")}<div class="btn-row">${["2차 진로카드는 어떻게 달라?","Mission 03 시작하려면?","멘토는 어떻게 선택해?"].map(q=>`<button class="btn secondary" onclick="askAI('${q}')">${q}</button>`).join("")}</div></div><div class="chat-input"><input id="chatInput" placeholder="진로에 대해 궁금한 것을 물어보세요..." onkeydown="if(event.key==='Enter')sendChat()"><button class="btn" onclick="sendChat()">전송</button></div></aside>`;
}

function toggleChat() {
  state.chatOpen = !state.chatOpen;
  render();
}

function askAI(q) {
  state.chat.push({ sender: "user", text: q });
  state.chat.push({ sender: "bot", text: "현재 화면과 진로 카드 정보를 기준으로 답변드릴게요. 이 프로토타입에서는 RAG 응답 흐름을 예시로 보여줍니다." });
  render();
}

function sendChat() {
  const input = document.querySelector("#chatInput");
  if (!input || !input.value.trim()) return;
  askAI(input.value.trim());
}

function toast(msg) {
  const el = document.createElement("div");
  el.className = "route-debug";
  el.style.left = "50%";
  el.style.transform = "translateX(-50%)";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1800);
}

function screenIndex() {
  return `<div class="screen-index">${screens.map(s => `<a href="#${s}">${s}</a>`).join("")}</div>`;
}

function setAboutStep(step) {
  state.aboutStep = step;
  document.querySelectorAll(".about-orbit-circle").forEach((item) => {
    item.classList.toggle("active", item.dataset.aboutStep === String(step));
  });
  document.querySelectorAll(".about-feature-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.aboutStep === String(step));
  });
}

function render() {
  const screen = currentScreen();
  const route = routes[screen] || routes["CM-01"];
  document.querySelector("#app").innerHTML = route() + `<div class="wide">${screenIndex()}</div>`;
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("hashchange", render);
render();
