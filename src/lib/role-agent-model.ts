type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "campaign-pulse",
    "name": [
      "Weekly campaign pulse",
      "주간 캠페인 점검"
    ],
    "steps": [
      "Every Monday, pull last week's campaign metrics from HubSpot and analytics, flag underperforming channels and propose one fix per blocker.",
      "매주 월요일 허브스팟과 분석 지표에서 지난주 캠페인 성과를 뽑아 부진 채널을 표시하고, 병목마다 개선안 하나를 제안한다."
    ],
    "measurement": [
      "Weekly report with MQLs, demo requests, cost per lead and engagement by channel.",
      "채널별 MQL·데모 신청·리드당 비용·참여율을 담은 주간 리포트."
    ],
    "channels": [
      "analytics",
      "hubspot",
      "slack"
    ]
  },
  {
    "id": "abm-account",
    "name": [
      "ABM account research",
      "ABM 계정 리서치"
    ],
    "steps": [
      "For each target APAC account, summarise industry, learning priorities and a tailored offer before the first touch.",
      "타깃 APAC 계정마다 업종과 학습 우선순위, 맞춤 제안을 정리해 첫 접촉에 활용한다."
    ],
    "measurement": [
      "Accounts reached, replies and meetings booked per 50-account wave.",
      "50개 계정 단위 도달 수, 회신 수, 미팅 예약 수."
    ],
    "channels": [
      "docs",
      "hubspot"
    ]
  },
  {
    "id": "webinar-engine",
    "name": [
      "Webinar to pipeline loop",
      "웨비나 파이프라인 루프"
    ],
    "steps": [
      "Promote the registration page for three weeks, then send attendees a tailored follow-up and demo invite within 24 hours.",
      "등록 페이지를 3주간 홍보한 뒤, 참석자에게 24시간 안에 맞춤 후속 메일과 데모 초대를 보낸다."
    ],
    "measurement": [
      "Registrations, attendance rate, follow-up reply rate and demos booked per webinar.",
      "웨비나별 등록 수, 참석률, 후속 회신률, 예약된 데모 수."
    ],
    "channels": [
      "hubspot",
      "youtube",
      "gmail"
    ]
  },
  {
    "id": "content-localise",
    "name": [
      "Localising global content",
      "글로벌 콘텐츠 현지화"
    ],
    "steps": [
      "Take one global report or blog post, adapt proof points and examples for an APAC market, and publish it with a local call to action.",
      "글로벌 보고서나 블로그 글 하나를 골라 APAC 시장 근거와 사례를 바꿔 현지 행동 유도와 함께 발행한다."
    ],
    "measurement": [
      "Organic sessions, downloads and assisted demo requests per localised asset.",
      "현지화 자산별 오가닉 세션, 다운로드, 지원 데모 신청 수."
    ],
    "channels": [
      "webflow",
      "searchconsole",
      "docs"
    ]
  },
  {
    "id": "lead-quality-review",
    "name": [
      "Sales lead quality review",
      "영업 리드 품질 리뷰"
    ],
    "steps": [
      "Twice a month, review APAC lead quality with Sales, log reasons why leads were accepted or rejected and route fixes into targeting and scoring.",
      "월 2회 영업팀과 APAC 리드 품질을 검토해 수용·반려 사유를 기록하고 타깃팅과 스코어링 수정으로 연결한다."
    ],
    "measurement": [
      "Share of MQLs accepted by Sales and conversion to opportunity.",
      "영업이 수용한 MQL 비율과 기회 전환율."
    ],
    "channels": [
      "hubspot",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "content-localise",
  "weekly-review": "campaign-pulse",
  "apac-baseline": "campaign-pulse",
  "campaign-calendar": "campaign-pulse",
  "messaging-audit": "content-localise",
  "hubspot-tracking": "campaign-pulse",
  "blog-cluster": "content-localise",
  "linkedin-abm": "abm-account",
  "webinar-event": "webinar-engine",
  "apac-newsletter": "campaign-pulse",
  "search-ads": "campaign-pulse",
  "seo-refresh": "content-localise",
  "demo-nurture": "campaign-pulse",
  "customer-stories": "content-localise",
  "sales-review": "lead-quality-review",
  "monthly-report": "campaign-pulse",
  "ai-workflow": "abm-account",
  "demo-page-test": "campaign-pulse",
  "email-ab-test": "campaign-pulse"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
