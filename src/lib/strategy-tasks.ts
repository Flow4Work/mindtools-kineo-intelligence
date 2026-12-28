export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Demand generation",
    "수요 창출"
  ],
  [
    "Pipeline & retention",
    "파이프라인 및 재방문"
  ],
  [
    "Growth operations",
    "성과 운영"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview products and demo flow",
    "ko": "제품·데모 흐름 파악",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Tour platforms, M: Suite and AI Skills Academy.",
      "Follow the Book a demo path from homepage call to action to the contact handoff and note open questions for the manager."
    ],
    "stepsKo": [
      "플랫폼·M: Suite·AI 스킬 아카데미 둘러보기",
      "홈페이지 데모 신청부터 연락처 전달까지 흐름을 따라가고 질문을 정리한다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 5,
    "end": 90,
    "kind": "monitoring",
    "en": "Review APAC campaign metrics weekly",
    "ko": "매주 APAC 캠페인 지표 점검",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Check campaign KPIs and flag blockers each Monday.",
      "Log MQLs, demo requests and spend by channel in the weekly tracker and pick one fix for the week."
    ],
    "stepsKo": [
      "월요일마다 캠페인 KPI와 걸림돌을 점검한다.",
      "채널별 MQL·데모 신청·지출을 주간 트래커에 기록하고 이번 주 개선안 하나를 고른다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "apac-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "apac-baseline",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "research",
    "en": "Baseline APAC funnel metrics",
    "ko": "APAC 퍼널 기준값 정리",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Pull HubSpot lead and pipeline data for APAC markets.",
      "Tag marketing sourced and marketing influenced deals and record current conversion rates as the baseline."
    ],
    "stepsKo": [
      "허브스팟에서 APAC 시장 리드·파이프라인 데이터를 뽑는다.",
      "마케팅 소싱·인플루언스 딜을 표시하고 현재 전환율을 기준값으로 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "campaign-calendar",
    "phase": 0,
    "start": 8,
    "end": 24,
    "kind": "planning",
    "en": "Draft APAC campaign calendar",
    "ko": "APAC 캠페인 일정 초안 작성",
    "channels": [
      "docs"
    ],
    "steps": [
      "List webinars, events and paid pushes by market.",
      "Draft the integrated APAC plan with channels, owners, budgets and delivery dates for stakeholder review."
    ],
    "stepsKo": [
      "시장별 웨비나·이벤트·유료 캠페인을 나열한다.",
      "채널·담당자·예산·일정을 담은 통합 APAC 계획 초안을 만들어 관계자 검토에 올린다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "apac-baseline",
      "messaging-audit"
    ]
  },
  {
    "id": "messaging-audit",
    "phase": 0,
    "start": 6,
    "end": 20,
    "kind": "research",
    "en": "Map APAC messaging gaps",
    "ko": "APAC 메시지 격차 정리",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Compare global messaging with APAC buyer needs.",
      "Review competitor and market notes and list which propositions, proof points and examples need localising."
    ],
    "stepsKo": [
      "글로벌 메시지와 APAC 구매자 요구를 비교한다.",
      "경쟁사·시장 자료를 검토해 현지화가 필요한 제안·근거·사례를 목록으로 정리한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "hubspot-tracking",
    "phase": 0,
    "start": 10,
    "end": 24,
    "kind": "analytics",
    "en": "Set up HubSpot campaign tracking",
    "ko": "허브스팟 캠페인 추적 세팅",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Create campaign properties and UTM naming rules.",
      "Agree one campaign naming convention with Sales and Global Marketing so every APAC activity is attributable."
    ],
    "stepsKo": [
      "캠페인 속성과 UTM 명명 규칙을 만든다.",
      "모든 APAC 활동이 추적되도록 영업·글로벌 마케팅과 캠페인 명명 규칙을 맞춘다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "apac-baseline"
    ]
  },
  {
    "id": "blog-cluster",
    "phase": 1,
    "start": 16,
    "end": 44,
    "kind": "seeding",
    "en": "Seed APAC learning blog posts",
    "ko": "APAC 학습 블로그 글 발행",
    "channels": [
      "searchconsole"
    ],
    "steps": [
      "Publish posts on compliance and manager skills.",
      "Refresh four existing blog or report topics with APAC examples and a clear demo or newsletter call to action."
    ],
    "stepsKo": [
      "컴플라이언스·관리자 역량 주제 글을 발행한다.",
      "기존 블로그·보고서 주제 네 건에 APAC 사례와 데모·뉴스레터 유도를 붙여 새로 낸다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "messaging-audit"
    ]
  },
  {
    "id": "linkedin-abm",
    "phase": 1,
    "start": 14,
    "end": 42,
    "kind": "campaign",
    "en": "Launch APAC ABM pilot campaign",
    "ko": "APAC ABM 파일럿 론칭",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Target 50 named APAC accounts with one offer.",
      "Build the account list with Sales, run one offer across ads and email, and log every touch in HubSpot."
    ],
    "stepsKo": [
      "APAC 타깃 계정 50곳에 단일 제안으로 접근한다.",
      "영업과 계정 리스트를 만들고 광고·이메일로 제안을 전달하며 모든 접점을 허브스팟에 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "messaging-audit",
      "campaign-calendar"
    ]
  },
  {
    "id": "webinar-event",
    "phase": 1,
    "start": 21,
    "end": 38,
    "kind": "event",
    "en": "Run AI upskilling webinar",
    "ko": "AI 업스킬링 웨비나 개최",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Host a webinar with an AI Skills expert.",
      "Promote it to APAC contacts for three weeks, then record the session for on demand follow up."
    ],
    "stepsKo": [
      "AI 스킬즈 전문가와 웨비나를 연다.",
      "3주간 APAC 연락처에 홍보하고 세션을 녹화해 후속 활용에 쓴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "messaging-audit",
      "campaign-calendar"
    ]
  },
  {
    "id": "apac-newsletter",
    "phase": 1,
    "start": 21,
    "end": 90,
    "kind": "campaign",
    "en": "Send APAC demand newsletter",
    "ko": "APAC 뉴스레터 발송",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Email L&D Dispatch highlights to APAC contacts.",
      "Send every two weeks with one regional offer, and clean the list of unsubscribes and bounces after each send."
    ],
    "stepsKo": [
      "APAC 연락처에 L&D 디스패치 하이라이트를 보낸다.",
      "격주로 지역 제안 하나를 담아 발송하고 매회 수신거부·반송을 정리한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "hubspot-tracking",
      "campaign-calendar"
    ],
    "repeatEvery": 14
  },
  {
    "id": "search-ads",
    "phase": 1,
    "start": 26,
    "end": 52,
    "kind": "campaign",
    "en": "Launch APAC search ads",
    "ko": "APAC 검색광고 집행",
    "channels": [
      "googleads",
      "searchconsole"
    ],
    "steps": [
      "Bid on leadership and compliance training terms.",
      "Start with a small budget on three APAC markets and pause keywords with no demo or download after two weeks."
    ],
    "stepsKo": [
      "리더십·컴플라이언스 교육 키워드에 입찰한다.",
      "APAC 3개 시장에 소액으로 시작해 2주 후 전환이 없는 키워드를 중단한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "hubspot-tracking",
      "messaging-audit"
    ]
  },
  {
    "id": "seo-refresh",
    "phase": 1,
    "start": 30,
    "end": 52,
    "kind": "building",
    "en": "Refresh APAC demo landing pages",
    "ko": "APAC 데모 랜딩 페이지 개선",
    "channels": [
      "searchconsole"
    ],
    "steps": [
      "Rewrite demo page copy for APAC buyers.",
      "Add local proof, a clear next step and a short form, then compare demo requests per session before and after."
    ],
    "stepsKo": [
      "데모 페이지 문구를 APAC 구매자에 맞게 고친다.",
      "지역 근거·명확한 다음 행동·짧은 양식을 넣고 개선 전후 세션당 데모 신청을 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "messaging-audit"
    ]
  },
  {
    "id": "demo-nurture",
    "phase": 2,
    "start": 26,
    "end": 44,
    "kind": "conversion",
    "en": "Build demo request nurture",
    "ko": "데모 신청 후속 너처 구축",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Write a five email sequence for demo requests.",
      "Cover a manager skills use case, an AI Skills Academy proof point and a customer story, with a reply call to action."
    ],
    "stepsKo": [
      "데모 신청자를 위한 5통 이메일 시퀀스를 만든다.",
      "관리자 역량 활용 사례, AI 스킬 아카데미 근거, 고객 스토리를 담고 답장을 유도한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "hubspot-tracking",
      "campaign-calendar"
    ]
  },
  {
    "id": "customer-stories",
    "phase": 2,
    "start": 33,
    "end": 58,
    "kind": "documentation",
    "en": "Package APAC customer stories",
    "ko": "APAC 고객 사례 자료 제작",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Turn two client stories into APAC case studies.",
      "Interview Customer Success and the customer for quotes and numbers, and write a one page summary Sales can send."
    ],
    "stepsKo": [
      "고객 스토리 두 건을 APAC 사례로 재구성한다.",
      "고객 성공팀과 고객을 인터뷰해 인용·수치·영업용 1장 요약을 만든다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "sales-review",
    "phase": 2,
    "start": 35,
    "end": 90,
    "kind": "partner",
    "en": "Review lead quality with Sales",
    "ko": "영업팀과 리드 품질 리뷰",
    "channels": [
      "slack"
    ],
    "steps": [
      "Run a biweekly lead quality review with Sales.",
      "Track why APAC leads are accepted or rejected and feed the findings into targeting, scoring and follow up."
    ],
    "stepsKo": [
      "영업팀과 격주로 리드 품질을 검토한다.",
      "APAC 리드가 수용·반려된 사유를 기록해 타깃팅·점수·후속 응대에 반영한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "apac-baseline"
    ],
    "repeatEvery": 14
  },
  {
    "id": "monthly-report",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "analytics",
    "en": "Report APAC results monthly",
    "ko": "APAC 월간 성과 리포트",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Share pipeline and campaign ROI with stakeholders.",
      "Send a one page report covering marketing sourced and influenced pipeline, engagement, lead conversion and spend."
    ],
    "stepsKo": [
      "파이프라인과 캠페인 ROI를 관계자에게 공유한다.",
      "마케팅 소싱·인플루언스 파이프라인, 참여, 리드 전환, 지출을 1장으로 정리해 보낸다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "hubspot-tracking",
      "apac-baseline"
    ],
    "repeatEvery": 30
  },
  {
    "id": "ai-workflow",
    "phase": 3,
    "start": 44,
    "end": 70,
    "kind": "growth",
    "en": "Automate segmentation with AI",
    "ko": "AI 세그먼트 자동화 구축",
    "channels": [
      "claude"
    ],
    "steps": [
      "Use AI to sort APAC leads into buyer segments.",
      "Draft an AI assisted workflow for segment summaries and campaign copy, then check outputs with the team before use."
    ],
    "stepsKo": [
      "AI로 APAC 리드를 구매자 세그먼트로 분류한다.",
      "세그먼트 요약과 캠페인 문안을 AI로 돕는 흐름을 만들고 사용 전 팀이 검수한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "hubspot-tracking",
      "apac-baseline"
    ]
  },
  {
    "id": "demo-page-test",
    "phase": 2,
    "start": 52,
    "end": 72,
    "kind": "testing",
    "en": "Test demo page headline",
    "ko": "데모 페이지 헤드라인 테스트",
    "channels": [],
    "steps": [
      "Test two demo page headlines for four weeks.",
      "Split APAC traffic 50/50 and keep the winner only if lead quality holds with Sales."
    ],
    "stepsKo": [
      "데모 페이지 헤드라인 두 안을 4주간 테스트한다.",
      "APAC 트래픽을 50 대 50으로 나누고 영업 리드 품질이 유지될 때만 승자를 채택한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-refresh"
    ]
  },
  {
    "id": "email-ab-test",
    "phase": 3,
    "start": 44,
    "end": 62,
    "kind": "experiment",
    "en": "Test newsletter subject lines",
    "ko": "뉴스레터 제목 A/B 테스트",
    "channels": [],
    "steps": [
      "Split subject lines across two newsletter sends.",
      "Compare open and click rates by APAC market and reuse the winning pattern in the next sends."
    ],
    "stepsKo": [
      "뉴스레터 두 회차에 제목안을 나눠 발송한다.",
      "APAC 시장별 오픈·클릭률을 비교해 이긴 패턴을 다음 발송에 적용한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "apac-newsletter"
    ]
  },
  {
    "id": "video-stories",
    "phase": 1,
    "start": 40,
    "end": 60,
    "kind": "video",
    "en": "Film APAC customer story videos",
    "ko": "APAC 고객 사례 영상 제작",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Film two short APAC customer story clips.",
      "Cut a 60-second social version and embed it on the regional page."
    ],
    "stepsKo": [
      "APAC 고객 사례 영상을 두 편 촬영한다.",
      "소셜용 60초 버전을 편집해 지역 페이지에 넣는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "customer-stories"
    ]
  }
];

const roadmapVersion = "20261228-mindtools-kineo-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'mindtools-kineo-growth-strategy-v1';
    const revisionKey = 'mindtools-kineo-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Orientation: review the public Mindtools Kineo site, product pages and demo request path to learn what APAC workplace learning buyers are shown.",
    "briefKo": "오리엔테이션: 공개 사이트와 제품 페이지, 데모 신청 경로를 살펴 APAC 직장 학습 구매자에게 무엇을 보여주는지 파악한다.",
    "kpi": "Walkthrough notes shared with manager",
    "kpiKo": "매니저에게 공유한 제품 투어 노트",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "weekly-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A weekly loop that compares campaign results with the APAC baseline and turns them into one action for the coming week.",
    "briefKo": "APAC 기준값과 캠페인 결과를 매주 비교해 다음 주에 실행할 개선안 하나를 정하는 루프.",
    "kpi": "Weekly review held every week; actions closed on time",
    "kpiKo": "주간 리뷰 매주 진행, 개선안 기한 내 완료",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "apac-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Establish the APAC baseline for marketing sourced pipeline, lead conversion and channel mix so later campaign results have a reference point.",
    "briefKo": "마케팅 소싱 파이프라인, 리드 전환율, 채널 구성을 APAC 기준으로 정리해 이후 캠페인 성과의 비교 기준을 만든다.",
    "kpi": "One baseline sheet with MQLs, demo requests, pipeline and conversion by APAC market",
    "kpiKo": "APAC 시장별 MQL·데모 신청·파이프라인·전환율 기준표 1부",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "campaign-calendar": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn regional priorities into one integrated APAC marketing plan covering digital, events, webinars, partnerships, email, social and ABM.",
    "briefKo": "지역 우선순위를 디지털·이벤트·웨비나·파트너십·이메일·소셜·ABM을 아우르는 하나의 통합 APAC 마케팅 계획으로 구체화한다.",
    "kpi": "APAC campaign calendar approved with a budget per campaign",
    "kpiKo": "캠페인별 예산이 포함된 APAC 캘린더 승인",
    "gate": "Regional marketing plan approved by Global Marketing",
    "gateKo": "글로벌 마케팅의 지역 마케팅 계획 승인",
    "url": "/"
  },
  "messaging-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Audit global campaign messaging and content against APAC market and cultural requirements, and agree the priority gaps with regional stakeholders.",
    "briefKo": "글로벌 캠페인 메시지와 콘텐츠를 APAC 시장·문화 요건에 비춰 점검하고 지역 관계자와 우선 격차를 합의한다.",
    "kpi": "Prioritised list of localisation gaps signed off by regional leads",
    "kpiKo": "지역 리드가 합의한 현지화 격차 우선순위 목록",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "hubspot-tracking": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Configure HubSpot campaign properties, UTM conventions and dashboards so every APAC activity is tied to leads and pipeline.",
    "briefKo": "허브스팟 캠페인 속성, UTM 규칙, 대시보드를 세팅해 모든 APAC 활동을 리드·파이프라인과 연결한다.",
    "kpi": "Every live APAC campaign carries a UTM set and a HubSpot campaign",
    "kpiKo": "운영 중인 APAC 캠페인 전건에 UTM 세트와 허브스팟 캠페인 연결",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "blog-cluster": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build organic demand in APAC by seeding a small cluster of practical learning articles that answer buyer questions before the demo.",
    "briefKo": "데모 전 구매자 질문에 답하는 실무형 학습 글을 소규모로 발행해 APAC 오가닉 수요를 만든다.",
    "kpi": "Organic APAC sessions and assisted demo requests from seeded posts",
    "kpiKo": "발행 글에서 나온 APAC 오가닉 세션·지원 데모 신청",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "linkedin-abm": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a first account based marketing pilot for a small set of named APAC accounts, aligned with Sales on the account list and offer.",
    "briefKo": "소수 지정 APAC 계정을 대상으로 영업과 계정 리스트·제안을 맞춘 첫 ABM 파일럿을 운영한다.",
    "kpi": "Meetings booked and pipeline from the 50 pilot accounts",
    "kpiKo": "파일럿 50개 계정에서 나온 미팅·파이프라인",
    "gate": "Account list and offer agreed with APAC Sales",
    "gateKo": "APAC 영업과 계정 리스트·제안 합의",
    "url": "/market-research/channels"
  },
  "webinar-event": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Deliver one APAC webinar on AI upskilling, tied to the AI Skills Academy, from promotion to registration and attendance reporting.",
    "briefKo": "AI 스킬 아카데미와 연결되는 AI 업스킬링 웨비나를 홍보부터 등록·참석 리포트까지 운영한다.",
    "kpi": "Registrations, attendance rate and demos requested after the webinar",
    "kpiKo": "등록 수, 참석률, 웨비나 이후 데모 신청",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "apac-newsletter": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a biweekly APAC demand newsletter that repackages the L&D Dispatch content with one clear next step for regional buyers.",
    "briefKo": "L&D 디스패치 콘텐츠를 다시 묶어 지역 구매자를 위한 다음 행동 하나를 담아 격주로 발송한다.",
    "kpi": "Open rate, click rate and demo requests per send",
    "kpiKo": "발송별 오픈율·클릭률·데모 신청",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "search-ads": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test paid search demand for leadership and compliance training terms in APAC markets and send traffic to campaign landing pages.",
    "briefKo": "APAC 시장에서 리더십·컴플라이언스 교육 키워드의 검색 수요를 시험하고 캠페인 랜딩 페이지로 유입시킨다.",
    "kpi": "Cost per demo request and cost per qualified lead by market",
    "kpiKo": "시장별 데모 신청·적합 리드당 비용",
    "gate": "Budget approved for the paid search pilot",
    "gateKo": "검색광고 파일럿 예산 승인",
    "url": "/market-research/search"
  },
  "seo-refresh": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Rework the demo landing pages used by APAC campaign traffic so the value for workplace learning buyers is clear above the fold.",
    "briefKo": "APAC 캠페인 유입에 맞춰 데모 랜딩 페이지 첫 화면에서 직장 학습 구매자에게 가치가 분명히 보이게 개선한다.",
    "kpi": "Demo request rate per session on APAC landing pages",
    "kpiKo": "APAC 랜딩 페이지 세션당 데모 신청률",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "demo-nurture": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Set up a nurture sequence that keeps demo requesters and report readers warm until a Sales conversation starts.",
    "briefKo": "데모 신청자와 보고서 열람 고객이 영업 대화가 시작될 때까지 관심을 이어 가도록 너처 시퀀스를 세팅한다.",
    "kpi": "Reply rate and demo completion rate per email in the sequence",
    "kpiKo": "시퀀스 이메일별 회신율·데모 완료율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "customer-stories": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Work with Customer Success to turn existing client stories into short APAC references, testimonials and case studies for campaigns.",
    "briefKo": "고객 성공팀과 협업해 기존 고객 스토리를 캠페인에 쓸 짧은 APAC 레퍼런스·후기·사례로 정리한다.",
    "kpi": "Two story assets approved by the customer and used in one campaign",
    "kpiKo": "고객 승인을 받아 캠페인 한 건에 활용한 사례 자료 2건",
    "gate": "Customer approval for quotes and logo use",
    "gateKo": "인용·로고 사용에 대한 고객 승인",
    "url": "/market-research/competitors"
  },
  "sales-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Partner with APAC Sales every two weeks to review lead quality, campaign performance and ways to improve conversion.",
    "briefKo": "APAC 영업과 격주로 리드 품질과 캠페인 성과, 전환 개선안을 함께 검토한다.",
    "kpi": "Share of APAC MQLs accepted by Sales and conversion to opportunity",
    "kpiKo": "영업이 수용한 APAC MQL 비율과 기회 전환율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "monthly-report": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Produce the regular regional marketing report for key stakeholders and turn the numbers into clear recommendations.",
    "briefKo": "주요 관계자를 위한 정기 지역 마케팅 리포트를 만들고 수치를 명확한 권고로 바꾼다.",
    "kpi": "Monthly report delivered by the agreed date and recommendations acted on",
    "kpiKo": "월간 리포트 기한 내 발송, 권고안 실행",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "ai-workflow": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Put AI enabled tools to work on audience segmentation, campaign analysis and content development to cut manual campaign admin.",
    "briefKo": "AI 도구로 오디언스 세그먼트 분류, 캠페인 분석, 콘텐츠 초안 작성을 도와 반복 업무 시간을 줄인다.",
    "kpi": "Hours saved per campaign and number of segments used in live sends",
    "kpiKo": "캠페인당 절감 시간, 실제 발송에 쓰인 세그먼트 수",
    "gate": "Data use and AI output checks reviewed with the team",
    "gateKo": "데이터 사용·AI 결과 검수 방식 팀 검토",
    "url": "/"
  },
  "demo-page-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run the first structured A/B test on the demo landing page to improve engagement and demo conversion.",
    "briefKo": "데모 랜딩 페이지에서 참여와 데모 전환을 높이는 첫 구조화 A/B 테스트를 진행한다.",
    "kpi": "Lift in demo request rate with no drop in Sales accepted leads",
    "kpiKo": "영업 수용 리드 감소 없이 데모 신청률 상승",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "email-ab-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test subject line and offer variants in the APAC newsletter to lift engagement and clicks through to demo pages.",
    "briefKo": "APAC 뉴스레터의 제목과 제안 변형을 시험해 참여와 데모 페이지 클릭을 높인다.",
    "kpi": "Open rate and click rate lift on the winning variant",
    "kpiKo": "승자 안의 오픈율·클릭률 상승폭",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "video-stories": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Film short APAC customer story videos from the testimonials gathered in the customer-stories task and publish them on YouTube and the regional page.",
    "briefKo": "고객 사례 수집 태스크에서 모은 후기를 바탕으로 APAC 고객 사례 영상을 짧게 촬영해 유튜브와 지역 페이지에 게시한다.",
    "kpi": "2 customer story videos published",
    "kpiKo": "고객 사례 영상 2편 게시",
    "gate": "",
    "gateKo": "",
    "url": "/"
  }
};
