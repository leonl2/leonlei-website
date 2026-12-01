// Public resume. This repo is public, so keep internal metrics, phone number,
// and anything not meant for a public audience out of this file.

export type Bullet = { label?: string; text: string };

export type Role = {
  title: string;
  org: string;
  location: string;
  period: string;
  bullets: Bullet[];
};

export const resume = {
  name: "Leon Lei",
  contact: [
    { label: "leonlei.com", href: "https://leonlei.com" },
    { label: "leon_lei@alumni.brown.edu", href: "mailto:leon_lei@alumni.brown.edu" },
    { label: "linkedin.com/in/leon-lei", href: "https://linkedin.com/in/leon-lei" },
  ],
  summary:
    "Software engineer with 6 years at Amazon building distributed and real-time systems, with a background in AI and full-stack product engineering. Seeking to apply production engineering expertise to AI infrastructure and safety.",

  experience: [
    {
      title: "Software Development Engineer II (L5)",
      org: "Amazon.com",
      location: "Seattle, WA",
      period: "Jul 2020 – Present",
      bullets: [
        {
          label: "Real-Time Messaging",
          text: "Designed and built the WebSocket service behind live driver tracking for Amazon's ultra-fast deliveries, from spec and data model through production launch.",
        },
        {
          label: "Service Modernization",
          text: "Leading the rebuild of a legacy monolith into TypeScript around an AI-centric engine that regenerates its own logic; built the shadow-traffic parity pipeline validating it against production (97% parity).",
        },
        {
          label: "API Optimization",
          text: "Identified and shipped a 10 ms p90 latency reduction on a high-traffic API, with multimillion-dollar annualized revenue impact.",
        },
        {
          label: "COE Leadership",
          text: "Selected to lead a cross-org Correction of Error after a high-visibility escalation; drove fixes across 4 partner teams, presented to VP/SVP forums, and won the org's Illuminate & Clarify award.",
        },
        {
          label: "Reliability Mechanisms",
          text: "Built a build-time lint gate that makes a recurring class of alarm defect unbuildable team-wide; led chaos engineering adoption.",
        },
        {
          label: "AI Tooling & Operations",
          text: "Built an AI agent harness with Slack integration for orchestrating coding work from any device, shared with the team months before an official equivalent was adopted; as ticket goal captain, drove ticket-process changes that, with AI-assisted workflows, helped cut team MTTR from 24.3 to 7.3 days.",
        },
        {
          label: "Mentorship & Code Review",
          text: "Mentored an intern (return offer) and 3 engineers, all promoted to L5; reviewed 750+ CRs in the past year.",
        },
      ],
    },
    {
      title: "Head Teaching Assistant",
      org: "Brown University – Computer Science",
      location: "Providence, RI",
      period: "Aug 2018 – May 2020",
      bullets: [
        {
          text: "HTA for Artificial Intelligence (Fall 2019): led 18 TAs supporting 142 students; reworked course materials and achieved the highest Critical Review score in the course's history (3.97, up from 2.92).",
        },
        { text: "TA for Modern Web Apps (Spring 2019 & 2020) and Artificial Intelligence (Fall 2018)." },
      ],
    },
    {
      title: "Software Engineer Intern",
      org: "Amazon.com",
      location: "Seattle, WA",
      period: "May – Aug 2019",
      bullets: [
        {
          text: "Designed and shipped an internal debugging tool for rapid API snapshot access, still used by the team for on-call and testing 6+ years later.",
        },
      ],
    },
    {
      title: "Data Science Intern",
      org: "Roche (Genentech)",
      location: "New York, NY",
      period: "May – Aug 2018",
      bullets: [
        {
          text: "Built an interactive patient journey visualization (R Shiny, D3.js) and XGBoost tree visualizations; sped up R data processing by up to 40x.",
        },
      ],
    },
  ] satisfies Role[],

  education: {
    school: "Brown University",
    degree: "B.S. + M.S. in Computer Science (Concurrent)",
    period: "2016 – 2020",
    honors: "Published co-author, Symposium on Geometry Processing 2021 | Elected to Sigma Xi",
    coursework:
      "Artificial Intelligence, Deep Learning, Machine Learning, Computer Vision, Computer Graphics, Computer Systems, Programming Languages, Software Engineering, Algorithms, Data Science, Linear Algebra",
  },

  skills: [
    { label: "Languages", text: "Java, Python, TypeScript, JavaScript, C, C++ | Web: React, Node.js, HTML/CSS" },
    { label: "Data & Infra", text: "DynamoDB, SQL, AWS (Lambda, ECS/Fargate, SQS/SNS, API Gateway, EventBridge, CloudWatch, S3, CDK), WebSockets" },
    { label: "Practices", text: "Distributed systems, real-time systems, chaos engineering, observability, CI/CD, AI-assisted development (agentic tooling)" },
  ],

  projects: [
    { label: "Roominoes (SGP 2021)", text: "Co-authored peer-reviewed research on ML-based 3D room-to-floor-plan assembly." },
    { label: "Startup MVP (2023)", text: "Built the full-stack MVP for a science-based wellness startup; accepted into StartX and secured funding." },
    { label: "Visual Computing Lab (2019–2020)", text: "Optimization and mesh editing research (CVXPY, C++, Python)." },
    { label: "NSF REU, University of Miami (2017)", text: "Auditory and positional data processing (C#, MATLAB)." },
  ],
};
