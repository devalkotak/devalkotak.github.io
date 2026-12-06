// Homepage copy for the v2 layout. Rule: every fact appears in exactly one
// place on the page. Other sections link to it (#case-*, #journey-*) instead
// of restating it. Numbers come from the resume, project notes or public repos.

export const TOOLS = [
  "Python",
  "Bash",
  "SQL",
  "Node.js",
  "TypeScript",
  "React",
  "PostgreSQL",
  "Flask",
  "Playwright",
  "Git",
  "Linux",
  "Docker",
  "Burp Suite",
  "OWASP ZAP",
  "Postman",
  "Nuclei",
  "Nmap",
  "Wireshark",
  "SIEM",
  "AWS",
  "GCP",
  "Terraform",
  "GitHub Actions",
  "Claude",
  "OpenAI",
  "Gemini",
  "LiteLLM",
];

/**
 * Conversation starters. Where a card already covers the topic the chip
 * jumps to it; the rest are plain labels.
 */
export const ASK_ME_ABOUT: { label: string; href?: string }[] = [
  { label: "Forward Deployed Engineering", href: "#builds" },
  { label: "Full-Stack Development", href: "#build-cabinetos" },
  { label: "Multi-tenant Security", href: "#build-cabinetos" },
  { label: "Agentic Workflows", href: "#how" },
  { label: "API Testing", href: "#journey-jiostar" },
  { label: "Automation", href: "#case-regression" },
  { label: "Compliance", href: "#case-grc" },
  { label: "Cloud Security", href: "#case-iac" },
];

export type JourneyStop = {
  slug: string;
  dates: string;
  place: string;
  role: string;
  now?: boolean;
  /** Short tag for a stop that is neither current nor finished. */
  status?: string;
  workedOn: string;
  learned: string;
  contributed: string;
};

/** Newest first. */
export const JOURNEY: JourneyStop[] = [
  {
    slug: "now",
    dates: "Aug 2026 – now",
    place: "Client builds",
    role: "Independent, working directly with each client",
    now: true,
    workedOn:
      "CabinetOS, OrderMe and AlgoLabs, each built for a client I worked with directly, plus a sales CRM for a steel manufacturer, now being deployed. Alongside: open-source security tools, lab writeups, and the HTB CWES and CPTS paths (in progress, not yet certified).",
    learned:
      "Sitting in the customer’s workflow changes the design. Phones on bad signal and push instead of email came from watching how site teams work, not from a spec.",
    contributed:
      "Three client systems under Builds, and open-source security tools whose READMEs state their limits so anyone can check the claims.",
  },
  {
    slug: "jiostar",
    dates: "Feb – Aug 2026",
    place: "JioStar",
    role: "Cybersecurity Intern",
    workedOn:
      "Security tooling built and deployed: SIEM alert triage, security test automation, an API inventory scanner, a piracy analytics dashboard and a Telegram crawler fleet. Also the quarterly access review workflow, API security testing and VAPT on internal tools.",
    learned:
      "The hard part of an access review is getting hundreds of owners to respond. The code is the easy bit.",
    contributed:
      "Slackbots and Chrome extensions for recurring security chores, an API inventory scanner that maps exposed production endpoints, a Node.js piracy analytics dashboard used by senior stakeholders org-wide, and a multi-agent VAPT/SAST system I contributed to. The case studies under Security work cover the rest.",
  },
  {
    slug: "djsce",
    dates: "Nov 2022 – Jun 2026",
    place: "Dwarkadas J. Sanghvi College of Engineering",
    role: "B.Tech CSE (IoT, Cybersecurity, Blockchain), CGPA 8.01",
    workedOn:
      "Core CS with a security specialization, plus DJS ISACA (Vice President) and DJS Trinity (Co-Chairperson).",
    learned:
      "Designing a CTF challenge teaches the bug better than solving one. You have to know every way it breaks.",
    contributed:
      "Web exploitation and crypto challenges for Breachbytes 2.0 (80+ players), Burp and Wireshark sessions for 80+ students, and co-chairing DJS Trinity, a 3-day fest with 1,000+ attendees a night, a 150+ person team, sponsors, artists and police permissions.",
  },
  {
    slug: "optiverse",
    dates: "Since Mar 2021",
    place: "Optiverse",
    role: "Co-founder, student-led organisation",
    status: "Relaunch in planning",
    workedOn:
      "A global, remote mentorship org for students aged 11 to 17: workshops, two internship programs and NGO partnerships.",
    learned:
      "We never had a budget, only time and attention, and that turned out to be what changed things for the students we spoke to.",
    contributed:
      "250+ members across 18+ countries, 90+ workshops, 150,000+ students reached, and recognition from the Born This Way Foundation.",
  },
];

export type ClientBuild = {
  slug: string;
  client: string;
  name: string;
  summary: string;
  status: string;
  built: string;
  secured: string;
  decision: string;
  standing: string;
  stack: string[];
};

export const CLIENT_BUILDS: ClientBuild[] = [
  {
    slug: "cabinetos",
    client: "For an interior design firm in Mumbai",
    name: "CabinetOS",
    summary:
      "A modular operations platform for interior design firms, built for enterprise scale.",
    status: "Pre-launch, private repo",
    built:
      "A core for sign-in, roles and sessions, organisation data, events and a job queue, and modules for the whole job on top of it: leads, quotes and client onboarding, design and drawings, site updates and snags, procurement, workshop production and deliveries, attendance and payroll inputs, accounts and billing, handover and after-sales service. A dev console switches each module on or off per customer, so the next firm needs configuration, not a code fork.",
    secured:
      "Tenant isolation uses PostgreSQL row-level security on every table, with a test per table. The app database role has no RLS bypass, and the tenant is set per transaction so pooled connections never leak it. Sign-in is phone plus a 6-digit MPIN on in-house session code, with HKDF per-purpose keys and presigned direct-to-storage uploads.",
    decision:
      "Every architecture decision is logged, and the big ones came from how site teams work: phones on bad signal, in-app and web push instead of email, revocable private link pages for leads. Each customer gets one install with its own Postgres and bucket. Postgres also runs the queue, search and pub/sub.",
    standing:
      "Built AI-native with the agent pipeline described under How I work.",
    stack: ["TypeScript", "React PWA", "Fastify", "PostgreSQL 16", "Drizzle", "pg-boss", "Vitest", "Playwright"],
  },
  {
    slug: "orderme",
    client: "For a restaurant",
    name: "OrderMe",
    summary:
      "A commission-free restaurant ordering platform.",
    status: "Built, paying client",
    built:
      "Storefront, UPI and Razorpay checkout, kitchen board, rider screen with live tracking, owner admin and reports, WhatsApp alerts, GST invoices, and maps without a paid provider.",
    secured:
      "RBAC for customers, kitchen, riders and owners. Argon2 logins with lockout, a strict Content Security Policy and validated uploads. A route audit script flags any state-changing route that is missing a role check.",
    decision:
      "The restaurant is data: themes, copy and menus come from settings and CSV, so the platform is not hard-coded to one restaurant. Playwright browser tests caught three browser-only bugs, including a CSP violation that silently stopped customisable dishes from being ordered.",
    standing:
      "Deploys on Gunicorn, nginx and systemd, with Alembic migrations and encrypted off-site nightly backups.",
    stack: ["Flask", "Python", "PostgreSQL", "Tailwind", "Alembic", "Playwright"],
  },
  {
    slug: "algolabs",
    client: "For a trading team",
    name: "AlgoLabs",
    summary: "A Python trading system on the Dhan broker API.",
    status: "Built, client project",
    built:
      "Several strategies run through one gateway to the broker. Backtests match TradingView trade for trade.",
    secured:
      "No live order goes out without a human approving it on Telegram.",
    decision:
      "One gateway serves every strategy, so the human approval step is written once and sits in front of all of them.",
    standing: "Built for the trading team.",
    stack: ["Python", "Dhan API", "Telegram"],
  },
];

export type WorkRule = { rule: string; line: string; body: string };

export const HOW_I_WORK: WorkRule[] = [
  {
    rule: "Rule one",
    line: "Learn the business first. The code can wait a week.",
    body: "Who does the work, what slows them down, what they would never give up. Get those right and the design mostly writes itself. A steel firm whose divisions sell alone but share customers got divisions, not tenants, at the centre of its data model, and that call came from listening, not from a framework.",
  },
  {
    rule: "Rule two",
    line: "Security ships in the first commit, not the post-mortem.",
    body: "Every CabinetOS table has row-level security and a test that fails the day someone forgets one. OrderMe runs a script that complains about any route that changes data without asking who you are first.",
  },
  {
    rule: "Rule three",
    line: "My agents write the code. My scripts don’t believe them.",
    body: "Agents drift on long context, claim tests they never ran and will quietly loosen a check to get green. So each one gets a brief listing the only files it may touch, a reviewer that has never seen its work, and a gate that rejects any requirement without a named test. One reviewer caught a zip bomb in an agent-written import, then caught the first fix letting it through anyway.",
  },
];

// The customer-side playbook. Same shape as METHOD_STEPS and CONCEPTS so both
// sides render with MethodFlow. A concept may list no usedIn links.
export const FDE_STEPS: MethodStep[] = [
  {
    title: "Sit with the people doing it",
    body: "Before any spec, I learn the job from the people who do it every day: what they do first, where they wait, what they quietly work around. The workaround is usually the real requirement.",
    concepts: ["Discovery", "Workflow mapping"],
  },
  {
    title: "Name the one constraint",
    body: "Most businesses have one limit that shapes everything else: weak signal on site, a margin eaten by commission, divisions that share customers. The design starts from that limit, not from the feature list.",
    concepts: ["Constraints first", "Discovery"],
  },
  {
    title: "Write the agreement down",
    body: "Specs with numbered acceptance criteria, and a decision log that records why as well as what. Nobody should have to guess why the system works the way it does, including me in six months.",
    concepts: ["Specs & decisions", "Workflow mapping"],
  },
  {
    title: "Build all of it, secured",
    body: "Frontend, backend, data, deploys and backups, built by someone who knows how they fit together. Access control and isolation go in with the first table, not after the first incident.",
    concepts: ["Secure by default", "AI with guardrails"],
  },
  {
    title: "Make customer two a setting",
    body: "If the next customer needs a code fork, the design is wrong. What differs between customers lives in settings, modules and data, so one codebase serves all of them.",
    concepts: ["Config over code", "Constraints first"],
  },
  {
    title: "Hand it over running",
    body: "Runbooks, backups, a note that says where things stand, and people who know how to use it. The goal is a system that gets used every day without me in the room.",
    concepts: ["Adoption", "Config over code"],
  },
];

export const FDE_CONCEPTS: Concept[] = [
  {
    name: "Discovery",
    group: "Understand",
    take: "The workaround is the requirement nobody wrote down.",
    usedIn: [],
    connects: ["Workflow mapping", "Constraints first", "Adoption"],
  },
  {
    name: "Workflow mapping",
    group: "Understand",
    take: "Draw how the work moves today before drawing how it should.",
    usedIn: [{ label: "Quarterly access reviews", href: "#case-uar" }],
    connects: ["Discovery", "Specs & decisions"],
  },
  {
    name: "Constraints first",
    group: "Design",
    take: "One hard limit beats ten nice-to-haves as a design input.",
    usedIn: [{ label: "CabinetOS", href: "#build-cabinetos" }],
    connects: ["Discovery", "Config over code"],
  },
  {
    name: "Specs & decisions",
    group: "Design",
    take: "If the reason is not written down, the next change will undo it.",
    usedIn: [],
    connects: ["Workflow mapping", "AI with guardrails"],
  },
  {
    name: "Config over code",
    group: "Design",
    take: "The second customer is the real test of the first design.",
    usedIn: [{ label: "OrderMe", href: "#build-orderme" }],
    connects: ["Constraints first", "Adoption"],
  },
  {
    name: "Secure by default",
    group: "Build",
    take: "Security added later is a rewrite with a deadline.",
    usedIn: [],
    connects: ["AI with guardrails"],
  },
  {
    name: "AI with guardrails",
    group: "Build",
    take: "Let agents write. Never let them mark their own homework.",
    usedIn: [{ label: "House rule three", href: "#how" }],
    connects: ["Specs & decisions", "Secure by default"],
  },
  {
    name: "Adoption",
    group: "Hand over",
    take: "Shipped is not done. Used every day is done.",
    usedIn: [],
    connects: ["Discovery", "Config over code"],
  },
];


export type CaseStudy = {
  slug: string;
  tag: string;
  title: string;
  /** The headline number, shown once on the card's title row. */
  metric: {
    value: number;
    from?: number;
    suffix?: string;
    display?: string;
    label: string;
  };
  source: "employer" | "repo";
  problem: string;
  did: string;
  approach: string;
  outcome: string;
  stack: string[];
  link?: { href: string; label: string };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "uar",
    tag: "Access governance at JioStar",
    title: "Quarterly access reviews across the org",
    metric: { value: 6000, suffix: "+", label: "users, 650+ apps" },
    source: "employer",
    problem:
      "Access reviews had to run every quarter across every application, and each app had its own owner.",
    did: "Built the UAR workflow end to end: reminders, reviewer approvals, evidence collection and fulfillment tracking.",
    approach:
      "Designed it with the GRC team and app owners before writing code, so the process matched how reviews really get signed off.",
    outcome:
      "Designed and built for org-wide rollout, with evidence captured inside the flow instead of chased afterwards.",
    stack: ["Python", "Workflow automation", "IAM", "GRC"],
  },
  {
    slug: "regression",
    tag: "Test automation at JioStar",
    title: "Security regression tests on demand",
    metric: { value: 20, display: "2h → 20s", label: "per test case" },
    source: "employer",
    problem:
      "Writing a security regression test case by hand was slow, so retesting fixed issues happened rarely.",
    did: "Shipped a regression testing engine, integrated with Jira and GitHub, that automates security test-case creation.",
    approach:
      "Started from where findings already lived, Jira, and plugged into the repos the teams already used.",
    outcome:
      "Regression testing became a standing capability instead of a manual one-off.",
    stack: ["Python", "Jira API", "GitHub API"],
  },
  {
    slug: "telegram",
    tag: "Threat intel at JioStar",
    title: "Finding piracy leaks without scrolling Telegram",
    metric: { value: 282, label: "confirmed threats" },
    source: "employer",
    problem:
      "Piracy leaks get shared in Telegram channels, and finding them meant someone searching by hand.",
    did: "Built a persistent crawler fleet that passively monitors channels and flags piracy intelligence.",
    approach:
      "Passive collection only, paced to stay inside Telegram’s rate limits, with filtering tuned so the output was confirmed threats, not raw keyword matches.",
    outcome:
      "167,000+ messages scanned in 5 days across 3 runs, with nobody searching by hand.",
    stack: ["Python", "Telegram API", "Threat intelligence"],
  },
  {
    slug: "siem",
    tag: "Detection at JioStar",
    title: "Cutting SIEM noise before an analyst sees it",
    metric: { value: 100, suffix: "+", label: "alert definitions" },
    source: "employer",
    problem:
      "DLP and InfraSec alerts arrived mixed in with false positives, and analysts sorted them by hand.",
    did: "Designed a triage layer over the existing SIEM that classifies alerts automatically and filters out false positives.",
    approach:
      "Built on top of the existing SIEM and its alert definitions instead of replacing either.",
    outcome:
      "Less noise reaches the analyst queue before a real alert surfaces.",
    stack: ["Python", "SIEM", "DLP", "Alert tuning"],
  },
  {
    slug: "reachability",
    tag: "AppSec tooling, open source",
    title: "Which CVEs can actually reach you?",
    metric: { value: 6, display: "6 / 7", label: "self-found threats fixed" },
    source: "repo",
    problem:
      "Dependency scanners list every advisory. Most point at code the application never calls, and triage time goes to the wrong ones.",
    did: "Built a CLI and GitHub Action that ranks advisories by static reachability from HTTP routes and CLI entry points, with OSV and CISA KEV data.",
    approach:
      "AST import graph plus route detection, SARIF and JSON output for code scanning, then a STRIDE threat model of the tool itself.",
    outcome:
      "Three threats confirmed by actually running them, every fix pinned by a regression test, and the one accepted risk documented with reasons.",
    stack: ["Python", "AST", "OSV", "CISA KEV", "SARIF", "STRIDE"],
    link: {
      href: "https://github.com/devalkotak/Reachability-CVE-Triage",
      label: "Read the repo",
    },
  },
  {
    slug: "iac",
    tag: "Cloud security, open source",
    title: "Catching AWS misconfigs before deploy",
    metric: { value: 23, display: "23 / 23", label: "tests passing" },
    source: "repo",
    problem:
      "The misconfigurations in my AWS assessment were found by hand, after the infrastructure was already live.",
    did: "Wrote a Terraform scanner that checks CIS AWS Foundations v3.0.0 controls with a PASS, FAIL or UNKNOWN result.",
    approach:
      "Recreated the assessed environment in Terraform and tested against it, so every result had a known right answer.",
    outcome:
      "Reproduced 2 real findings from the manual assessment and confirmed 3 true negatives. CI green.",
    stack: ["Python", "Terraform", "HCL", "CIS AWS"],
    link: {
      href: "https://github.com/devalkotak/IaC-Misconfig-Scanner",
      label: "Read the repo",
    },
  },
  {
    slug: "grc",
    tag: "GRC, open source",
    title: "A risk register built on real infrastructure",
    metric: { value: 21, from: 18, display: "18 → 21", label: "risks to controls" },
    source: "repo",
    problem:
      "Most risk assessment samples describe imaginary systems, so nothing in them can be checked.",
    did: "Stood up EC2, S3, IAM and a VPC on AWS, inventoried it, and mapped every risk to CIS and ISO 27001 controls.",
    approach:
      "A documented 3×3 matrix for every rating, redacted CLI evidence and screenshots indexed by SHA-256 hash, and scope decisions labelled as scope, not risk acceptance.",
    outcome:
      "Every rating reproduces and every evidence citation resolves. The resources were torn down afterwards.",
    stack: ["AWS", "CIS AWS v3.0.0", "ISO 27001", "Risk register"],
    link: {
      href: "https://github.com/devalkotak/GRC-AWS-Lab",
      label: "Read the repo",
    },
  },
];

export type MethodStep = {
  title: string;
  body: string;
  concepts: string[];
};

export const METHOD_STEPS: MethodStep[] = [
  {
    title: "Map the surface",
    body: "Before testing anything, I list what is exposed: endpoints, dependencies, identities, infrastructure. You cannot defend what you have not counted.",
    concepts: ["Attack surface", "Threat modeling", "Cloud posture"],
  },
  {
    title: "Find the weak spot",
    body: "Manual testing for what scanners cannot judge, like broken authorization and business logic. Scanners for breadth: injection, misconfiguration and known CVEs.",
    concepts: ["Web & API testing", "Attack surface"],
  },
  {
    title: "Prove it is real",
    body: "I confirm a finding before I report it. If I cannot reproduce it, the report says so and marks the confidence instead of presenting a guess as fact.",
    concepts: ["Web & API testing"],
  },
  {
    title: "Rank what matters",
    body: "Severity alone does not set the order. Reachability, exposure and known exploitation (CISA KEV) reorder the queue, and an unreachable critical drops down the list, not off it.",
    concepts: ["Reachability"],
  },
  {
    title: "Fix it with the owner",
    body: "The team that owns the system ships the fix. My job is making that easy: clear steps, a test, and evidence.",
    concepts: ["Access governance", "Automation"],
  },
  {
    title: "Retest and automate",
    body: "If I had to check it by hand once, the next check runs itself in CI or on a schedule. What cannot be prevented should at least be detected.",
    concepts: ["Automation", "Reachability", "Cloud posture", "Detection"],
  },
];

export type Concept = {
  name: string;
  group: string;
  take: string;
  /** Links to where the work is described. No facts are restated here. */
  usedIn: { label: string; href: string }[];
  /** Must be symmetric: if A lists B, B lists A. */
  connects: string[];
};

// Array order sets group order and card order within each group.
export const CONCEPTS: Concept[] = [
  {
    name: "Threat modeling",
    group: "Design & risk",
    take: "Model the tool, not just the app it protects.",
    usedIn: [{ label: "Which CVEs can actually reach you?", href: "#case-reachability" }],
    connects: ["Attack surface", "Reachability"],
  },
  {
    name: "Attack surface",
    group: "Design & risk",
    take: "The endpoint nobody listed is the one that gets hit.",
    usedIn: [{ label: "API inventory scanner, JioStar", href: "#journey-jiostar" }],
    connects: ["Threat modeling", "Web & API testing"],
  },
  {
    name: "Web & API testing",
    group: "Testing & triage",
    take: "Authorization bugs hide in the boring endpoints.",
    usedIn: [
      { label: "VAPT on internal tools, JioStar", href: "#journey-jiostar" },
      { label: "Lab writeups", href: "/blog" },
    ],
    connects: ["Attack surface", "Detection"],
  },
  {
    name: "Reachability",
    group: "Testing & triage",
    take: "A CVE in the lockfile is a clue, not a finding.",
    usedIn: [{ label: "Which CVEs can actually reach you?", href: "#case-reachability" }],
    connects: ["Threat modeling", "Automation"],
  },
  {
    name: "Access governance",
    group: "Defense",
    take: "Least privilege drifts. Access reviews pull it back.",
    usedIn: [{ label: "Quarterly access reviews", href: "#case-uar" }],
    connects: ["Cloud posture", "Automation"],
  },
  {
    name: "Cloud posture",
    group: "Defense",
    take: "Catch it in the Terraform, not the incident.",
    usedIn: [
      { label: "AWS misconfigs before deploy", href: "#case-iac" },
      { label: "Risk register on real infra", href: "#case-grc" },
    ],
    connects: ["Access governance", "Automation"],
  },
  {
    name: "Detection",
    group: "Defense",
    take: "If no one acts on an alert, it is noise with a timestamp.",
    usedIn: [{ label: "Cutting SIEM noise", href: "#case-siem" }],
    connects: ["Web & API testing", "Automation"],
  },
  {
    name: "Automation",
    group: "Build",
    take: "Fix the process first, then make it run itself.",
    usedIn: [
      { label: "Regression tests on demand", href: "#case-regression" },
      { label: "Quarterly access reviews", href: "#case-uar" },
    ],
    connects: ["Reachability", "Access governance", "Cloud posture", "Detection"],
  },
];

export type Hobby = {
  slug: string;
  kicker: string;
  title: string;
  body: string;
  /** Sets the card size. Listed largest first so the grid tapers. */
  size: "lead" | "mid" | "small";
  /** Not shown on the card; extra words the command palette matches. */
  keywords?: string[];
  link?: { href: string; label: string };
};

export const HOBBIES: Hobby[] = [
  {
    slug: "music",
    kicker: "Music",
    title: "Strings, vocals and rhythm",
    body: "I play guitar, sing, and keep time on whatever percussion is in reach. The part I enjoy most happens before anyone plays a note: shaping the setlist, so a room’s energy builds, breathes and lands exactly where it should.",
    size: "lead",
    keywords: ["guitar", "vocals", "percussion", "setlists"],
  },
  {
    slug: "sports",
    kicker: "Sports",
    title: "Anything with a team and a scoreline",
    body: "Football, badminton, volleyball and cricket for the noise and the strategy. When the ground is closed, Valorant: the same teamwork, worse posture.",
    size: "mid",
    keywords: ["football", "badminton", "volleyball", "cricket", "valorant"],
  },
  {
    slug: "community",
    kicker: "Giving back",
    title: "Community outreach",
    body: "I organize donation drives and do the slow part properly: finding the people who need the donations most, then showing up in person. Through Optiverse, that often means an afternoon running self-awareness sessions with students, not just a handover.",
    size: "mid",
  },
  {
    slug: "systems",
    kicker: "Systems",
    title: "A second brain in Notion",
    body: "Everything I work on, read or plan flows into a Notion system I built, so nothing that passes through gets lost.",
    size: "small",
  },
  {
    slug: "markets",
    kicker: "Markets",
    title: "Reading the tape",
    body: "Charts, strategies and a paper-trading bot that runs end to end without ever placing a real order.",
    size: "small",
    link: {
      href: "https://github.com/devalkotak/SMACrossoverStrategy-DhanAPI",
      label: "The bot",
    },
  },
  {
    slug: "agentic",
    kicker: "Building",
    title: "Small tools for people I know",
    body: "When someone close to me has a nagging problem, I build a quick full-stack or agent-driven fix for it.",
    size: "small",
    link: { href: "https://github.com/devalkotak/Reel-Resource-Logger", label: "One example" },
  },
  {
    slug: "travel",
    kicker: "Travel",
    title: "Always one trip ahead",
    body: "New places, new food, new perspective. I am usually planning the next trip before I have unpacked from the last.",
    size: "small",
    keywords: ["trips", "places"],
  },
];
