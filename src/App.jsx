import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const teamMembers = [
  {
    name: "박혜민",
    role: "기획 / 서비스 디자인",
    major: "기업경영 + 소프트웨어",
    intro: "서비스 방향성 설계와 기획을 담당합니다. 다양한 시각으로 아이디어를 연결합니다.",
    skills: ["서비스 기획", "디자인", "게임 로직"],
    level: 27,
    emoji: "🗺️",
  },
  {
    name: "이민우",
    role: "게임 개발",
    major: "소프트웨어",
    intro: "게임 로직 구현과 기술 개발을 담당합니다. 아이디어를 코드로 만들어냅니다.",
    skills: ["게임 로직", "개발"],
    level: 26,
    emoji: "⚔️",
  },
  {
    name: "최종원",
    role: "게임 개발",
    major: "컴퓨터공학",
    intro: "게임 로직 구현과 기술 개발을 담당합니다. 탄탄한 구조로 게임을 완성합니다.",
    skills: ["게임 로직", "개발"],
    level: 288,
    emoji: "🛡️",
  },
];

const contentPreferences = [
  {
    rank: 1,
    name: "탐험",
    icon: "🗺️",
    desc: "헤네시스, 리스항구 — 처음 발을 디뎠을 때의 설렘. 세계를 살아있는 공간으로 느끼게 해준 원동력입니다.",
  },
  {
    rank: 2,
    name: "협동",
    icon: "🤝",
    desc: "파티원과 패턴을 하나씩 해결하며 쌓이는 연대감. 혼자서는 절대 느낄 수 없는 특별한 성취감입니다.",
  },
  {
    rank: 3,
    name: "전투",
    icon: "⚔️",
    desc: "딜 사이클 숙련도, 보스 패턴 파악. 실력이 쌓일수록 더욱 깊어지는 전투의 묘미입니다.",
  },
  {
    rank: 4,
    name: "경쟁",
    icon: "🏆",
    desc: "유저 간 자연스러운 경쟁은 반복 플레이에 강력한 동기를 부여하며 게임의 완성도를 결정합니다.",
  },
  {
    rank: 5,
    name: "성장",
    icon: "📈",
    desc: "이전에는 불가능했던 보스를 격파하며 인정받는 경험. 게임이 줄 수 있는 최고의 성취감입니다.",
  },
  {
    rank: 6,
    name: "수집",
    icon: "💎",
    desc: "플레이를 지속하게 하는 장기적인 목표. 세계와 계속 연결되어 있게 만드는 힘입니다.",
  },
  {
    rank: 7,
    name: "도전",
    icon: "🎯",
    desc: "높은 난이도를 향해 나아가는 과정의 긴장감. 도전은 그 자체로 강력한 동기가 됩니다.",
  },
  {
    rank: 8,
    name: "사냥",
    icon: "🍄",
    desc: "모든 콘텐츠를 지탱하는 기반. 리스항구의 주황버섯에서 시작된 우리의 첫 발걸음입니다.",
  },
];

const gameIdeas = [
  {
    title: "공략형 스토리 게임",
    description:
      "모험을 통해 캐릭터와 관계를 쌓아가며 선택에 따라 엔딩이 달라집니다. 유저의 판단 하나하나가 세계에 흔적을 남기는 경험을 만들어보고 싶습니다.",
    icon: "📖",
    tag: "스토리 · 선택",
  },
  {
    title: "몬스터 시점 게임",
    description:
      "모험가가 아닌 몬스터의 시점에서 플레이하는 역발상 게임. 늘 배경으로만 존재했던 몬스터에게 서사와 감정을 부여해 메이플 세계관을 완전히 다른 각도에서 바라봅니다.",
    icon: "🍄",
    tag: "역발상 · 서사",
  },
  {
    title: "서바이벌 게임",
    description:
      "제한된 규칙 안에서 살아남아야 하는 긴장감 넘치는 게임. 메이플의 친숙한 맵과 캐릭터를 활용하되 전략적 선택이 중심이 되는 구조를 만들어갑니다.",
    icon: "🗡️",
    tag: "서바이벌 · 전략",
  },
];

const minwooProjects = [
  {
    period: "2025.02 – 2025.05",
    title: "틈타 - 그룹 일정 관리 웹 애플리케이션",
    type: "캡스톤 디자인 · 백엔드",
    stack: ["Node.js", "MongoDB"],
    image: "/tmta-preview.png",
    points: [
      "소셜 로그인, 회원가입 기능 개발",
      "그룹 게시판 글 등록·수정·삭제 기능 개발",
      "일정 데이터 저장 기능 개발",
    ],
  },
  {
    period: "2024.12 – 2025.03",
    title: "방탈출 통합 플랫폼 개발",
    type: "팀 프로젝트 · 백엔드",
    stack: ["Django", "SQLite"],
    image: "/escape-preview.png",
    points: [
      "로그인, 회원가입, 마이페이지 구현",
      "방탈출 정보 크롤링 진행",
      "검색 및 장르별 필터링 기능 구현",
      "리뷰 저장 기능 구현",
    ],
  },
  {
    period: "2024.03 – 2024.05",
    title: "지식인 플랫폼 개발",
    type: "팀 프로젝트 · 프론트엔드",
    stack: ["React"],
    points: [
      "로그인, 회원가입, 마이페이지 구현",
      "메인 페이지 구현",
      "검색 결과 페이지 구현",
    ],
  },
  {
    period: "2021.09 – 2021.11",
    title: "영화 리뷰 다이어리 앱 개발",
    type: "팀 프로젝트 · Java",
    stack: ["Java"],
    points: [
      "영화 리뷰를 작성하고 보관하는 다이어리 형식 앱",
      "메인 페이지에 작성한 리뷰 목록 구현",
      "영화 API를 활용한 검색 기능 구현",
    ],
  },
];

const hyeminProjects = [
  {
    period: "2026.03 – 2026.05",
    title: "이음 — AI 맞춤형 학습 서비스",
    type: "캡스톤 디자인 · 백엔드",
    stack: ["FastAPI", "AWS"],
    image: "/eeum-preview.png",
    points: [
      "PDF 학습자료 분석 → 지식 그래프 형성 → 맞춤 설명 제공 웹 서비스 개발",
      "파일 업로드·AI 분석·지식 그래프·수준 진단·맞춤 설명·채팅 기능 구현",
      "Amazon EC2 배포, RDS(PostgreSQL) 운영 등 AWS 인프라 전반 담당",
    ],
  },
  {
    period: "2025.05 – 2025.06",
    title: "스네이크 게임 개발",
    type: "팀 프로젝트 · C++",
    stack: ["C++"],
    image: "/snake-preview.png",
    points: [
      "메인 UI 및 메뉴창 구현",
      "맵 디자인 설계 및 스네이크·게이트·아이템 색상 커스터마이징",
      "아이템 생성 비율 및 리셋 기준 로직 설계",
      "스테이지1 공동 개발 참여 및 스테이지4 전담 구현",
    ],
  },
  {
    period: "2025.02",
    title: "교내 동아리 해커톤 · 웹페이지 제작",
    type: "팀 프로젝트 · 프론트엔드",
    stack: ["React", "Figma"],
    image: "/club-preview.png",
    points: [
      "React 기반 프론트엔드 개발 및 Figma UI 디자인 설계",
      "동아리 공식 홈페이지 기획 및 페이지 구조 설계",
      "공지사항 게시·조회·수정·삭제 기능 구현",
      "멤버 조회 페이지 구현",
    ],
  },
  {
    period: "2024.12 – 2025.03",
    title: "방탈출 통합 플랫폼 개발",
    type: "팀 프로젝트 · 프론트엔드",
    stack: ["React", "Figma"],
    image: "/escape-preview.png",
    points: [
      "React 기반 프론트엔드 개발 및 Figma UI/UX 디자인 설계",
      "로그인·회원가입 페이지 구현",
      "방탈출 테마 리뷰 작성 기능 구현",
      "테마별 필터링·랭킹·마이페이지 등 핵심 기능 페이지 구현",
    ],
  },
];

const jongwonProjects = [
  {
    period: "2026.03 – 2026.05",
    title: "StudyMate — AI 기반 학습 도우미 웹 서비스",
    type: "캡스톤 디자인 · 풀스택",
    stack: ["Python", "Flask", "Firebase"],
    image: "/studymate-preview.png",
    points: [
      "PDF·이미지 업로드 시 AI 요약 및 퀴즈 자동 생성 파이프라인 구현",
      "에빙하우스 망각곡선 기반 복습 우선순위(Urgency Score) 알고리즘 설계",
      "Hallucination 방어를 위한 AI 응답 JSON 유효성 검사 미들웨어 개발",
      "오답 데이터 기반 약점 키워드 추적 및 맞춤형 복습 큐 자동 생성",
    ],
  },
  {
    period: "2026.03 – 2026.05",
    title: "TCP 소켓 기반 멀티플레이어 텍스트 파티 레이드 게임",
    type: "개인 프로젝트 · 백엔드",
    stack: ["Python"],
    points: [
      "TCP 소켓 기반 서버-클라이언트 구조의 실시간 멀티플레이어 게임 개발",
      "직업(전사·궁수 등) 선택 및 직업별 스킬 시스템 구현",
      "멀티스레딩 적용으로 다수 클라이언트 동시 접속 및 병렬 처리 구현",
      "클라이언트 강제 종료 시 서버 안정성 유지를 위한 예외 처리 적용",
    ],
  },
];

const teamStrengths = [
  { icon: "💬", title: "유연한 소통", desc: "어떤 상황에서도 빠르게 조율하며 최선의 방향을 찾아냅니다." },
  { icon: "🔥", title: "강한 추진력", desc: "한번 정한 방향은 끝까지 밀어붙여 완성도 있는 결과물을 만듭니다." },
  { icon: "🌐", title: "다양한 시각", desc: "서로 다른 전공의 강점이 풍부하고 창의적인 아이디어로 이어집니다." },
  { icon: "🎮", title: "끈끈한 팀워크", desc: "함께 게임을 즐겨온 시간이 자연스러운 신뢰와 팀워크로 이어졌습니다." },
];

const skills = [
  { category: "기획 / 디자인", items: ["서비스 기획", "UX 설계", "Figma"] },
  { category: "언어 / 프레임워크", items: ["Python", "JavaScript", "Java", "C++", "React", "Node.js", "FastAPI", "Flask", "Django"] },
  { category: "DB / 인프라", items: ["MongoDB", "PostgreSQL", "SQLite", "Firebase", "AWS"] },
  { category: "협업 도구", items: ["Git", "GitHub", "Discord", "Slack", "Notion"] },
];

export default function App() {
  return (
    <div className="min-h-screen bg-amber-50 text-slate-800">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-300/40 blur-3xl" />
        <div className="absolute top-96 -left-32 h-80 w-80 rounded-full bg-amber-300/40 blur-3xl" />
        <div className="absolute bottom-20 right-0 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl" />
      </div>

      <main className="relative mx-auto max-w-6xl px-5 py-10 md:px-8">

        {/* Nav */}
        <nav className="mb-12 rounded-2xl border-2 border-orange-200 bg-white/80 p-4 shadow-lg shadow-orange-100 backdrop-blur">
          <p className="text-sm font-medium text-orange-500">🍄 2026 메커톤</p>
          <h1 className="text-xl font-bold tracking-tight">팀명 : 리스출신</h1>
          <p className="mt-0.5 text-xs text-slate-400">박혜민 모험가 · 이민우 모험가 · 최종원 모험가</p>
        </nav>

        {/* Hero */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-orange-300 bg-orange-100 px-4 py-2 text-sm font-medium text-orange-600">
            🍄 메이플스토리 해커톤 지원 포트폴리오
          </div>
          <h2 className="mb-6 text-5xl font-bold leading-tight text-slate-800 md:text-6xl">
            우리팀을 소개합니다
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-500">
            서로 다른 학교와 전공이지만 게임을 좋아한다는 공통점으로 뭉쳤습니다.
            <br />메이플스토리처럼 오래 기억될 게임을 함께 만들어보고자 합니다.
          </p>
        </motion.section>

        {/* Team Info + Stats */}
        <section className="mb-16 grid gap-6 md:grid-cols-[1fr_1.2fr]">
          <div className="rounded-3xl border-2 border-orange-200 bg-white p-6 shadow-lg shadow-orange-100">
            <p className="mb-2 text-xl font-bold text-orange-500">지원 동기</p>
            <div className="space-y-3 text-sm">
              <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                <p className="mb-1 text-xs text-slate-400">팀명의 의미</p>
                <p className="font-medium text-slate-700">
                  리스항구는 처음 발을 내딛는 곳입니다. 저희도 게임 개발이라는 새로운 세계 앞에 막 도착한 신입 모험가처럼, 설레고 풋풋한 마음으로 이 해커톤에 뛰어들었습니다.
                </p>
              </div>
              <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                <p className="mb-1 text-xs text-slate-400">도전 이유</p>
                <p className="font-medium text-slate-700">
                  졸업을 앞두고 학생일 때만 할 수 있는 도전을 친구들과 함께 하고 싶었습니다.
                </p>
              </div>
              <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                <p className="mb-1 text-xs text-slate-400">목표</p>
                <p className="font-medium text-slate-700">
                  메이플스토리처럼 사용자에게 오래 기억될 의미 있는 게임을 만들고 싶습니다.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border-2 border-orange-200 bg-white p-6 shadow-lg shadow-orange-100">
            <p className="mb-2 text-xl font-bold text-orange-500">팀의 강점</p>
            <div className="flex-1 grid grid-cols-2 gap-3">
              {teamStrengths.map((s) => (
                <div key={s.title} className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                  <div className="mb-2 text-2xl">{s.icon}</div>
                  <p className="mb-1 text-sm font-bold text-slate-800">{s.title}</p>
                  <p className="text-xs leading-5 text-slate-500">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Members */}
        <section className="mb-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-orange-500">Our Team</p>
            <h2 className="text-3xl font-bold">팀원 소개</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <div className="h-full rounded-2xl border-2 border-orange-200 bg-white p-6 shadow-md shadow-orange-100 transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-200">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-3xl">{member.emoji}</span>
                    <span className="rounded-full border border-orange-300 bg-orange-100 px-2 py-1 text-xs font-bold text-orange-600">
                      Lv.{member.level}
                    </span>
                  </div>
                  <p className="mb-0.5 text-xs font-medium text-orange-400">{member.role}</p>
                  <h3 className="mb-1 text-lg font-bold text-slate-800">{member.name}</h3>
                  <p className="mb-3 text-xs text-slate-400">{member.major}</p>
                  <p className="mb-4 text-sm leading-6 text-slate-500">{member.intro}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-orange-200 bg-orange-50 px-2 py-1 text-xs text-orange-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Minwoo Projects */}
        <section className="mb-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-orange-500">Projects</p>
            <h2 className="text-3xl font-bold">이민우 · 개발 프로젝트</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {minwooProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="h-full rounded-2xl border-2 border-orange-200 bg-white p-6 shadow-md shadow-orange-50">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <p className="text-xs text-slate-400">{project.period}</p>
                    <span className="rounded-full border border-orange-200 bg-orange-50 px-2 py-1 text-xs text-orange-500 whitespace-nowrap">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-slate-800">{project.title}</h3>
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="mb-4 w-full rounded-xl border border-orange-100 object-contain"
                    />
                  )}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span key={s} className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-600">
                        {s}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-2">
                    {project.points.map((pt) => (
                      <li key={pt} className="flex gap-2 text-sm text-slate-500">
                        <span className="mt-0.5 text-orange-400">✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Hyemin Projects */}
        <section className="mb-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-orange-500">Projects</p>
            <h2 className="text-3xl font-bold">박혜민 · 개발 프로젝트</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {hyeminProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="h-full rounded-2xl border-2 border-orange-200 bg-white p-6 shadow-md shadow-orange-50">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <p className="text-xs text-slate-400">{project.period}</p>
                    <span className="rounded-full border border-orange-200 bg-orange-50 px-2 py-1 text-xs text-orange-500 whitespace-nowrap">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-slate-800">{project.title}</h3>
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="mb-4 w-full rounded-xl border border-orange-100 object-contain"
                    />
                  )}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span key={s} className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-600">
                        {s}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-2">
                    {project.points.map((pt) => (
                      <li key={pt} className="flex gap-2 text-sm text-slate-500">
                        <span className="mt-0.5 text-orange-400">✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Jongwon Projects */}
        <section className="mb-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-orange-500">Projects</p>
            <h2 className="text-3xl font-bold">최종원 · 개발 프로젝트</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {jongwonProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="h-full rounded-2xl border-2 border-orange-200 bg-white p-6 shadow-md shadow-orange-50">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <p className="text-xs text-slate-400">{project.period}</p>
                    <span className="rounded-full border border-orange-200 bg-orange-50 px-2 py-1 text-xs text-orange-500 whitespace-nowrap">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-slate-800">{project.title}</h3>
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="mb-4 w-full rounded-xl border border-orange-100 object-contain"
                    />
                  )}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span key={s} className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-600">
                        {s}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-2">
                    {project.points.map((pt) => (
                      <li key={pt} className="flex gap-2 text-sm text-slate-500">
                        <span className="mt-0.5 text-orange-400">✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Content Preferences */}
        <section className="mb-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-orange-500">선호 게임 콘텐츠</p>
            <h2 className="mb-2 text-3xl font-bold">우리가 좋아하는 게임의 순서</h2>
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-orange-500">
              {contentPreferences.map((item, i) => (
                <React.Fragment key={item.name}>
                  <span className="rounded-full border-2 border-orange-300 bg-orange-100 px-3 py-1">
                    {item.name}
                  </span>
                  {i < contentPreferences.length - 1 && (
                    <span className="text-orange-300">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {contentPreferences.map((item, index) => (
              <motion.div
                key={item.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="h-full rounded-2xl border-2 border-orange-200 bg-white p-5 shadow-md shadow-orange-50 transition hover:-translate-y-1 hover:border-orange-400">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                      {item.rank}
                    </span>
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-bold text-slate-800">{item.name}</span>
                  </div>
                  <p className="text-xs leading-5 text-slate-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Game Ideas */}
        <section className="mb-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-orange-500">메커톤 도전 아이디어</p>
            <h2 className="mb-2 text-3xl font-bold">이 세계를 다른 시선으로</h2>
            <p className="text-slate-500">
              메이플스토리 IP의 친숙함을 기반으로, 플레이어가 기존과 다른 방식으로 세계에 개입하는 경험을 만들어보고 싶습니다.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {gameIdeas.map((idea, index) => (
              <motion.div
                key={idea.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <div className="h-full rounded-2xl border-2 border-orange-200 bg-white p-6 shadow-md shadow-orange-50 transition hover:-translate-y-1 hover:border-orange-400">
                  <div className="mb-4 flex items-start justify-between gap-2">
                    <div className="w-fit rounded-xl bg-orange-100 p-3 text-2xl">
                      {idea.icon}
                    </div>
                    <span className="rounded-full border border-orange-200 bg-orange-50 px-2 py-1 text-xs text-orange-500">
                      {idea.tag}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-800">{idea.title}</h3>
                  <p className="text-sm leading-6 text-slate-500">{idea.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-16">
          <p className="mb-2 text-sm font-medium text-orange-500">Skills</p>
          <h2 className="mb-6 text-3xl font-bold">기술 스택</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {skills.map((stack) => (
              <div
                key={stack.category}
                className="rounded-2xl border-2 border-orange-200 bg-white p-5 shadow-md shadow-orange-50"
              >
                <h3 className="mb-4 font-bold text-slate-800">{stack.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs text-orange-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="rounded-3xl border-2 border-orange-200 bg-white p-6 text-center shadow-lg shadow-orange-100">
          <div className="mb-2 text-3xl">🍄</div>
          <p className="mb-2 text-lg font-bold text-slate-800">리스출신 · 메이플스토리 해커톤</p>
          <p className="mb-5 text-sm text-slate-400">
            메이플스토리처럼, 사용자에게 오래 기억될 의미 있는 게임을 만들겠습니다.
          </p>
        </footer>
      </main>
    </div>
  );
}
