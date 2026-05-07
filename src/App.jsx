import React from "react";
import { motion } from "framer-motion";
import tmImg from "./assets/tm.png";
import baImg from "./assets/bang.png";

const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl ${className}`}>{children}</div>
);

const CardContent = ({ className = "", children }) => (
  <div className={className}>{children}</div>
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const securityProjects = [
  {
    title: "공격 분류 모델 개발",
    period: "2026.01 – 2026.02",
    type: "개인 프로젝트",
    stack: ["Python", "LightGBM", "CICIDS2017"],
    summary:
      "정상 트래픽과 DDoS, DoS, Portscan, Botnet 등 다양한 공격 유형을 분류하는 다중 분류 모델을 개발했습니다.",
    points: [
      "정상/공격 유형별 피처 분포 차이를 KS-test로 비교하여 유의미한 네트워크 피처 선별",
      "라벨 정규화, 결측치 처리, 라벨 불균형 완화 등 학습 데이터 전처리 수행",
      "LightGBM 기반 모델을 학습하며 네트워크 플로우 기반 이상 징후 탐지 경험 축적",
    ],
    icon: "🛡️",
  },
  {
    title: "암호화 트래픽 분석",
    period: "2025.12 – 2026.01",
    type: "팀 프로젝트",
    stack: ["Python", "LightGBM", "CSTNET TLS 1.3", "Feature Engineering"],
    summary:
      "CSTNET TLS 1.3 데이터셋을 활용해 암호화된 네트워크 트래픽에서 애플리케이션을 식별하는 모델을 개발했습니다.",
    points: [
      "Packet Length Sequence, Direction Sequence, Inter-Arrival Time 기반 feature engineering 수행",
      "패킷 길이 통계, 송수신 비율 등 네트워크 흐름 특징을 추출하여 입력 데이터 구성",
      "Payload를 직접 확인하기 어려운 암호화 환경에서도 트래픽 패턴 기반 분석 경험 확보",
    ],
    icon: "🌐",
  },
  {
    title: "Web Crawler 프로젝트",
    period: "2025.11",
    type: "개인 프로젝트",
    stack: ["Python", "Selenium"],
    summary:
      "트래픽 수집 및 웹 요청 흐름 이해를 목적으로 자동화 기반 데이터 수집 환경을 구축했습니다.",
    points: [
      "Yahoo Sports의 스포츠 카테고리 및 뉴스 페이지를 자동 탐색하는 크롤러 개발",
      "랜덤 카테고리 선택, News 탭 이동, 페이지 스크롤, 기사 URL 수집 및 본문 접근 로직 구현",
      "동적 웹 페이지에서 필요한 요소를 안정적으로 탐색하기 위한 대기 조건과 예외 처리 구성",
    ],
    icon: "🔎",
  },
];

const devProjects = [
  {
    title: "그룹 일정 관리 웹 애플리케이션",
    period: "2025.02 – 2025.05",
    stack: "Node.js, MongoDB",
    image: tmImg,
    description:
      "소셜 로그인, 회원가입, 그룹 게시판, 일정 데이터 저장 기능을 담당했습니다.",
  },
  {
    title: "방탈출 통합 플랫폼",
    period: "2024.12 – 2025.03",
    stack: "Django, SQLite",
    image: baImg,
    description:
      "데이터베이스 구축, 로그인/회원가입, 마이페이지, 정보 크롤링, 검색 및 필터링, 리뷰 저장 기능을 구현했습니다.",
  },
  {
    title: "지식인 플랫폼",
    period: "2024.03 – 2024.05",
    stack: "React",
    description:
      "회원 관련 페이지, 메인 페이지, 검색 결과 페이지 등 프론트엔드 기능을 개발했습니다.",
  },
  {
    title: "영화 리뷰 다이어리 앱",
    period: "2021.09 – 2021.11",
    stack: "Java",
    description:
      "영화 API를 활용한 검색 기능과 사용자가 작성한 리뷰를 보관하는 메인 페이지를 구현했습니다.",
  },
];

const skills = [
  {
    name: "Security Data Analysis",
    items: [
      "Network Flow",
      "Traffic Pattern",
      "Feature Engineering"
    ],
  },
  {
    name: "Programming",
    items: ["Python", "C++", "JavaScript"],
  },
  {
    name: "Framework",
    items: ["React", "Django", "Node.js", "PyTorch"],
  },
  {
    name: "Tools & DB",
    items: ["SQL", "MongoDB", "SQLite", "Git", "GitHub", "Figma"],
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute top-96 -left-32 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute bottom-20 right-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto max-w-6xl px-5 py-10 md:px-8">
        <nav className="mb-12 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-cyan-300">
              매가존클라우드 Portfolio
            </p>
            <h1 className="text-xl font-semibold tracking-tight">이민우</h1>
          </div>

          <div className="flex flex-wrap gap-2 text-sm text-slate-300">
            

            <a
              href="https://github.com/lmw6996"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 hover:bg-white/10"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/lmw6996/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 hover:bg-white/10"
            >
              LinkedIn
            </a>
          </div>
        </nav>

        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-16 grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:items-center"
        >
          {/* 왼쪽: 내 소개 카드 */}
          <Card className="order-2 border border-white/10 bg-white/5 shadow-2xl shadow-cyan-950/40 backdrop-blur md:order-1">
            <CardContent className="p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl bg-cyan-400/15 p-3 text-2xl text-cyan-300">
                  🛡️
                </div>
                <div>
                  <p className="text-sm text-slate-400">Target Role</p>
                  <h3 className="text-xl font-semibold text-white">
                    Security Monitoring
                  </h3>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
                  <p className="mb-1 text-slate-400">Education</p>
                  <p className="font-medium text-white">
                    국민대학교 소프트웨어학부
                  </p>
                  <p>2020.03 – 2026.08 예정</p>
                  <p>학점 4.03 / 4.5</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
                  <p className="mb-1 text-slate-400">Research Activity</p>
                  <p className="font-medium text-white">
                    국민대학교 정보보호 연구실
                  </p>
                  <p> 2025.11 – 2026.02 </p>
                  <p>트래픽 분석 및 공격 분류 프로젝트</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
                  <p className="mb-1 text-slate-400">Certificate</p>
                  <p className="font-medium text-white">SQLD</p>
                  <p>한국데이터산업진흥원</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 오른쪽: 큰 소개 문구 */}
          <div className="order-1 md:order-2">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              보안 침해사고 모니터링(보안관제) 지원 포트폴리오
            </div>

            <h2 className="mb-5 text-4xl font-bold leading-tight md:text-6xl">
             보안 이벤트를 분석하고,<br />
             침해 가능성을 빠르게 <br />
             판단합니다.
            </h2>

            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              국민대학교 소프트웨어학부에서 소프트웨어를 전공하며,
              정보보호 연구실에서 웹 크롤링, 암호화 트래픽 분석,
              정상/공격 트래픽 분류 프로젝트를 수행했습니다. 보안 이벤트를
              단순 결과가 아닌 네트워크 패턴과 피처 관점에서 해석하는 역량을
              키워왔습니다.
            </p>
          </div>
        </motion.section>

        <section className="mb-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-cyan-300">
              Core Security Projects
            </p>
            <h2 className="text-3xl font-bold">
              보안관제와 직접 연결되는 프로젝트
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {securityProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <Card className="h-full border border-white/10 bg-white/5 backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.07]">
                  <CardContent className="flex h-full flex-col p-6">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div className="rounded-2xl bg-cyan-400/15 p-3 text-2xl text-cyan-300">
                        {project.icon}
                      </div>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                        {project.type}
                      </span>
                    </div>

                    <p className="mb-2 text-sm text-slate-400">
                      {project.period}
                    </p>
                    <h3 className="mb-3 text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mb-5 text-sm leading-6 text-slate-300">
                      {project.summary}
                    </p>

                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-auto space-y-3 text-sm leading-6 text-slate-300">
                      {project.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span className="mt-1 text-cyan-300">✓</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="mb-2 text-sm font-medium text-cyan-300">
              Security Fit
            </p>
            <h2 className="mb-4 text-3xl font-bold">
              보안관제 직무와의 연결점
            </h2>
            <p className="leading-7 text-slate-300">
              보안관제 업무는 다양한 이벤트 속에서 이상 징후를 빠르게 구분하고 대응하는 일입니다. 
              Wireshark를 활용한 패킷 캡처 경험을 통해 네트워크 흐름을 이해하고, 
              트래픽 분석과 공격 분류 프로젝트를 수행하며 보안 데이터를 기반으로 이상 징후를 해석하는 경험을 쌓았습니다. 
              이를 바탕으로 관제 업무에서 제 역량을 더욱 키워나가고자 합니다.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: "Network Flow Analysis",
                text: "정상/공격 트래픽의 피처 분포와 흐름 패턴을 비교하며 공격 판단 기준을 탐색했습니다.",
              },
              {
                title: "Data Preprocessing",
                text: "라벨 정리, 결측치 처리, 불균형 완화 등 보안 데이터 분석을 위한 전처리 과정을 수행했습니다.",
              },
              {
                title: "Mindset",
                text: "작은 이상도 놓치지 않고 원인을 끝까지 확인하는 꼼꼼함을 갖추고 있습니다.",
              },
              {
                title: "Trust & Growth",
                text: "보안관제는 팀 단위의 정확한 소통과 인수인계가 중요한 업무이므로 서로의 부족한 부분을 보완하며 안정적인 대응에 기여하겠습니다.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
              >
                <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-6 text-slate-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <p className="mb-2 text-sm font-medium text-cyan-300">
            Additional Development Projects
          </p>
          <h2 className="mb-6 text-3xl font-bold">서비스 개발 경험</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {devProjects.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
              >
               {project.image && (
                 <img
                  src={project.image}
                  alt={project.title}
                  className="mb-4 h-44 w-full rounded-xl object-contain bg-slate-900"
                 />
                )}
                <div className="mb-3">
                  <p className="text-sm text-slate-400">{project.period}</p>
                  <h3 className="text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
                <p className="mb-2 text-sm text-cyan-200">{project.stack}</p>
                <p className="text-sm leading-6 text-slate-300">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <p className="mb-2 text-sm font-medium text-cyan-300">Skills</p>
          <h2 className="mb-6 text-3xl font-bold">기술 역량</h2>

          <div className="grid gap-4 md:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <h3 className="mb-4 font-semibold text-white">{skill.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
          <p className="mb-2 text-lg font-semibold text-white">
            이민우 · Security Monitoring Portfolio
          </p>
          <p className="mb-5 text-sm text-slate-400">
            보안 데이터를 분석하고, 고객 환경에 맞는 안정적인 대응 역량을
            쌓아가겠습니다.
          </p>
          <div className="flex justify-center gap-3 text-sm text-slate-300">
            <a href="mailto:lmw6996@naver.com" className="hover:text-cyan-300">
              lmw6996@naver.com
            </a>
            <span className="text-slate-600">|</span>
            <a
              href="https://github.com/lmw6996"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-300"
            >
              github.com/lmw6996
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}