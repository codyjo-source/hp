export const CENTER_INFO = {
  shortName: '구로푸른학교',
  fullName: '구로푸른학교 지역아동센터',
  slogan: '서로 돕고 함께 나누는 구로푸른학교',
  address: '서울특별시 구로구 구로중앙로26길 25(구로5동 531-4) 2층',
  roadAddressNote: '구로5동 주민센터·거리공원 인근',
  phone: '02-866-0615',
  fax: '02-867-0615',
  adminEmail: 'admin@guropuhak.org',
  legacySiteUrl: 'https://ion.or.kr/26432/content/greet',
  hours: {
    semester: '학기 중 13:00 ~ 20:00 (센터 운영 09:30 ~ 20:00)',
    vacation: '방학 중 09:30 ~ 20:00',
    closed: '토요일 · 일요일 · 법정공휴일 휴관',
  },
  heroImage: '/src/assets/images/hero_classroom_warmth_1796289635541.jpg',
  greetingImage: '/src/assets/images/center_greeting_space_1796289634886.jpg',
} as const;

export interface CorePillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const CORE_PILLARS: CorePillar[] = [
  {
    number: '01',
    title: '안전한 방과 후 보호',
    subtitle: '보호 영역',
    description:
      '학교 수업을 마친 아이들이 안심하고 머물 수 있는 따뜻한 공간에서 일상생활 습관과 건강·안전 관리를 함께 돌봅니다.',
  },
  {
    number: '02',
    title: '기초학습 및 독서 지도',
    subtitle: '교육 영역',
    description:
      '아동별 학습 수준에 맞춘 숙제 지도, 기초 학력 보충, 그림책과 함께하는 독서 활동으로 스스로 배우는 힘을 기릅니다.',
  },
  {
    number: '03',
    title: '정서 지지와 인성 나눔',
    subtitle: '정서지원 영역',
    description:
      '아이 한 명 한 명의 이야기에 귀 기울이며 또래 관계, 자기표현, 공감과 배려를 배우는 마음 돌봄 활동을 이어갑니다.',
  },
  {
    number: '04',
    title: '문화 체험 및 지역사회 연계',
    subtitle: '문화 · 지역연계',
    description:
      '미술·음악·계절 체험 활동은 물론, 지역의 이웃과 자원봉사자·후원 기관이 함께 어우러지는 공동체 돌봄을 실천합니다.',
  },
];

export interface DailyScheduleItem {
  time: string;
  activity: string;
  detail: string;
}

export const DAILY_SCHEDULE: DailyScheduleItem[] = [
  {
    time: '09:30 – 13:00',
    activity: '센터 정비 및 행정·상담',
    detail: '방학 중에는 오전 09:30부터 아동 등원 및 오전 학습·중식 운영',
  },
  {
    time: '13:00 – 15:00',
    activity: '방과 후 등원 및 간식 나눔',
    detail: '출결 확인, 손 씻기 등 위생 지도, 영양 간식 섭취 및 자유 독서',
  },
  {
    time: '15:00 – 17:00',
    activity: '기초학습 · 특기적성 프로그램',
    detail: '학교 숙제 지도, 수준별 국·영·수 기초학습, 미술·공예·인성 교육',
  },
  {
    time: '17:00 – 18:30',
    activity: '따뜻한 저녁 식사 및 쉼',
    detail: '균형 잡힌 영양 석식 제공, 식사 예절 지도 및 자유 놀이 시간',
  },
  {
    time: '18:30 – 20:00',
    activity: '야간 돌봄 및 안전 귀가',
    detail: '개별 보충 활동 및 보호자 연계 안전 귀가 지도',
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: '전화 또는 방문 상담',
    description:
      '전화(02-866-0615)나 센터 방문, 또는 홈페이지 문의로 입소 가능 여부와 운영 시간을 먼저 안내받습니다.',
  },
  {
    step: '02',
    title: '신청서 및 서류 확인',
    description:
      '초·중등 지역사회 아동을 대상으로 우선돌봄 및 일반 이용 기준에 따른 간단한 확인 서류를 안내해 드립니다.',
  },
  {
    step: '03',
    title: '아동 면담 및 적응 기간',
    description:
      '아동과 보호자가 센터 공간을 함께 둘러보고 교사와 인사한 뒤, 편안하게 적응할 수 있도록 돕습니다.',
  },
];

export type ProgramCategory = 'all' | 'care' | 'education' | 'culture' | 'community';

export interface ProgramItem {
  id: string;
  code: string;
  category: Exclude<ProgramCategory, 'all'>;
  categoryLabel: string;
  title: string;
  schedule: string;
  target: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
}

export const PROGRAM_CATEGORIES: { id: ProgramCategory; label: string }[] = [
  { id: 'all', label: '전체 프로그램' },
  { id: 'care', label: '보호 · 급식' },
  { id: 'education', label: '기초학습 · 교육' },
  { id: 'culture', label: '문화 · 정서지원' },
  { id: 'community', label: '지역연계 · 자립' },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'creative-learning',
    code: '01',
    category: 'education',
    categoryLabel: '기초학습 · 교육',
    title: '기초학습 및 독서·숙제 지도',
    schedule: '매주 월–금 · 15:00 ~ 16:30',
    target: '초등 · 중등 이용 아동',
    summary:
      '학교 과제와 교과 기초를 교사가 일대일로 살피며, 그림책과 문학 도서를 통해 스스로 읽고 생각하는 습관을 기릅니다.',
    highlights: [
      '아동별 진도에 맞춘 국어·수학 기초 보충',
      '매일 학교 알림장 및 과제 완수 점검',
      '그림책 낭독 및 생각 나누기 독후 활동',
    ],
    image: '/src/assets/images/program_creative_learning_1796289635287.jpg',
    imageAlt: '나무 책상 위 어린이 공책과 수채화 도구, 그림책이 놓여 있는 학습 공간',
  },
  {
    id: 'meal-care',
    code: '02',
    category: 'care',
    categoryLabel: '보호 · 급식',
    title: '생활교육 및 균형 급·간식 지원',
    schedule: '매일 운영 · 간식 14:30 / 석식 17:30',
    target: '센터 이용 아동 전원',
    summary:
      '성장기 아이들에게 필요한 따뜻한 식사와 제철 간식을 매일 정성껏 준비하며, 위생·안전·바른 생활 습관을 함께 익힙니다.',
    highlights: [
      '학기 중 석식 및 방학 중 중·석식 제공',
      '정기 아동학대 예방·교통안전·재난대피 교육',
      '스스로 정리하고 인사하는 생활 예절 지도',
    ],
    image: '/src/assets/images/program_community_sharing_1796289638294.jpg',
    imageAlt: '따뜻한 햇살이 드는 공동체 식탁 위에 제철 과일과 간식이 정갈하게 준비된 모습',
  },
  {
    id: 'character-emotion',
    code: '03',
    category: 'culture',
    categoryLabel: '문화 · 정서지원',
    title: '아동인성교육 및 마음 나눔 프로그램',
    schedule: '주 1회 · 16:30 ~ 17:30',
    target: '전 연령 집단 활동',
    summary:
      '감정 표현 놀이와 협동 활동을 통해 자신의 마음을 건강하게 말하고, 친구의 다름을 존중하는 인성을 키웁니다.',
    highlights: [
      '또래 갈등 해결과 경청·공감 훈련',
      '생일 축하 모임 및 계절별 공동체 잔치',
      '보호자 연계 정기 아동 정서 상담',
    ],
  },
  {
    id: 'culture-arts',
    code: '04',
    category: 'culture',
    categoryLabel: '문화 · 정서지원',
    title: '문화예술·창의 공예 및 계절 체험',
    schedule: '격주 수·금 · 특별 나들이',
    target: '초등 · 중등 전체',
    summary:
      '미술, 종이접기, 음악 활동과 더불어 주말·방학 기간의 박물관·자연 탐방으로 아이들의 시야와 감수성을 넓힙니다.',
    highlights: [
      '손으로 만들고 표현하는 창의 미술·공예',
      '여름·겨울 방학 특별 현장 체험 학습',
      '연말 작은 발표회 및 작품 전시 나눔',
    ],
  },
  {
    id: 'independence-support',
    code: '05',
    category: 'community',
    categoryLabel: '지역연계 · 자립',
    title: '아동자립지원 및 경제·진로 탐색',
    schedule: '월 2회 · 고학년 및 중등부',
    target: '초등 고학년 · 중학생',
    summary:
      '고학년과 청소년 아이들이 스스로 일상을 계획하고 용돈 관리, 진로 탐색, 건강한 디지털 시민 의식을 배우도록 돕습니다.',
    highlights: [
      '기초 경제 교육 및 계획 세우기 연습',
      '중학생 맞춤형 학습 멘토링 연계',
      '진로 체험 및 자기 주도 프로젝트',
    ],
  },
  {
    id: 'community-network',
    code: '06',
    category: 'community',
    categoryLabel: '지역연계 · 자립',
    title: '지역사회 연계 및 이웃 돌봄 네트워크',
    schedule: '연중 상시 협력',
    target: '아동 가정 및 지역 이웃',
    summary:
      '구로구 지역 학교, 복지관, 자원봉사자와 후원자들이 한마음으로 참여해 아이들을 위한 든든한 마을 울타리를 만듭니다.',
    highlights: [
      '지역 대학생·이웃 재능기부 학습 멘토링',
      '관내 초·중학교 및 구로구청 복지 연계',
      '명절·절기 이웃 나눔 및 후원 물품 전달',
    ],
  },
];

export const GREETING_PARAGRAPHS = [
  '안녕하십니까. 서로 돕고 함께 나누는 구로푸른학교 지역아동센터를 찾아주신 아이들과 학부모님, 그리고 지역의 든든한 이웃 여러분께 따뜻한 인사를 전합니다.',
  '우리 센터는 방과 후 돌봄이 필요한 지역사회 아동과 청소년들이 안전하고 편안한 울타리 안에서 환하게 웃고, 배움의 즐거움을 누리며 건강하게 자라날 수 있도록 매일 문을 열고 있습니다.',
  '아이 한 명이 자라는 데에는 온 마을의 관심과 정성이 필요합니다. 구로푸른학교는 단순히 머물다 가는 공간을 넘어, 따뜻한 한 끼의 밥상을 함께 나누고, 차근차근 기초학습을 익히며, 서로의 마음을 보듬어 주는 공동체 배움터가 되고자 합니다.',
  '앞으로도 아이들의 눈높이에서 먼저 귀 기울이고, 가정과 학교, 지역사회가 서로 돕고 함께 나누는 건강한 돌봄을 이어가겠습니다. 변함없는 관심과 따뜻한 동행을 부탁드립니다.',
];

export interface QuickTransitOrigin {
  id: string;
  label: string;
  searchQuery: string;
  lineInfo: string;
}

export const QUICK_TRANSIT_ORIGINS: QuickTransitOrigin[] = [
  {
    id: 'guro-station',
    label: '구로역 (1호선)',
    searchQuery: '서울 구로역 1호선',
    lineInfo: '1호선 구로역 남부·북부 출구 방면',
  },
  {
    id: 'sindorim-station',
    label: '신도림역 (1·2호선)',
    searchQuery: '서울 신도림역',
    lineInfo: '1·2호선 환승역 방면',
  },
  {
    id: 'daerim-station',
    label: '대림역 (2·7호선)',
    searchQuery: '서울 대림역',
    lineInfo: '2·7호선 대림역 구로구청 방면',
  },
  {
    id: 'namguro-station',
    label: '남구로역 (7호선)',
    searchQuery: '서울 남구로역 7호선',
    lineInfo: '7호선 남구로역 거리공원 방면',
  },
];

export const TRANSIT_GUIDES = [
  {
    mode: '지하철 이용 시',
    items: [
      '1호선 구로역 하차 후 구로역사거리·구로중앙로 방면 도보 또는 마을버스 이용',
      '2·7호선 대림역 하차 후 구로구청·거리공원 방면 도보 약 12~15분 또는 버스 환승',
      '7호선 남구로역 하차 후 영림중학교·구로5동 방면 이동',
    ],
  },
  {
    mode: '버스 이용 시',
    items: [
      '인근 정류장: 거리공원 · 구로도서관 · 영림중학교 · 구로구청 정류장 하차',
      '마을버스 구로09번 등 구로5동 경유 노선 이용 후 구로중앙로26길 방면 도보 3분',
    ],
  },
  {
    mode: '방문 및 주차 안내',
    items: [
      '주소: 서울특별시 구로구 구로중앙로26길 25(구로5동 531-4) 2층',
      '골목 내 주차 공간이 협소하므로 가급적 대중교통 이용을 권장하며, 차량 방문 시 사전 전화 문의(02-866-0615)를 부탁드립니다.',
    ],
  },
];
