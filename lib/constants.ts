/**
 * All site copy and data lives here, so you can change what the site says
 * without touching layout code.
 */

export const COMPANY = {
  name: 'WebAI',
  suffix: 'ProTech',
  fullName: 'WebAI ProTech',
  tagline: 'AI security, review, and governance. Automation first.',
  description:
    'We test, review, and govern the AI your business runs, and we build and support the automation you want next. AI security, review, and governance from a Melbourne team that implements what it recommends.',
  email: 'info@webaiprotech.com',
  phone: '+61 433 062 942',
  location: 'Melbourne, Australia',
  coordinates: { lat: '-37.8136', lon: '144.9631' },
  // The domain that serves the site. Canonical link, sitemap, and share image all build on it.
  url: 'https://www.webaiprotech.com',
  // Replace with your real ABN. The footer hides it while it is all zeros.
  abn: 'ABN 00 000 000 000',
  socials: {
    linkedin: 'https://www.linkedin.com/company/webaiprotech/',
    freelancer: 'https://www.freelancer.com/u/Lats7',
  },
  reviews: {
    rating: '5.0',
    count: 18,
    countries: '10+',
  },
} as const;

/**
 * Optional "book a call" link, for example a Google Calendar appointment page,
 * Cal.com, or Calendly. Every booking button stays hidden until this has a
 * link that starts with https://. Set NEXT_PUBLIC_BOOKING_URL in the host, or
 * put the link here, then redeploy.
 */
export const BOOKING: { url: string; label: string; note: string } = {
  url: process.env.NEXT_PUBLIC_BOOKING_URL ?? '',
  label: 'Book a call',
  note: 'Pick a time that suits you.',
};

/** The booking link, or an empty string while it is not set or not a secure link. */
export const BOOKING_URL = /^https:\/\/[^\s"'<>]+$/.test(BOOKING.url) ? BOOKING.url : '';

/** Shorter description for search results and share cards (under 155 characters). */
export const META_DESCRIPTION =
  'AI security, review, and governance for Australian businesses, with an automation-first approach to implementing and supporting AI. Based in Melbourne.';

/** Every page on the site, in the order used by the sitemap and the command menu. */
export const PAGES = [
  { href: '/', label: 'Home' },
  { href: '/services/ai-security', label: 'AI security, review, and governance' },
  { href: '/services/ai-implementation-support', label: 'AI implementation and support' },
  { href: '/services/it-support', label: 'IT support' },
  { href: '/services/crm-support', label: 'CRM support' },
  { href: '/services/cyber-security', label: 'Cyber security' },
  { href: '/ai-readiness-review', label: 'AI Readiness Review' },
  { href: '/tools/ai-readiness-check', label: 'AI readiness self-check' },
  { href: '/tools/automation-savings-calculator', label: 'Automation savings calculator' },
  { href: '/work', label: 'Work' },
  { href: '/insights', label: 'Insights' },
  { href: '/privacy', label: 'Privacy' },
] as const;

/** The top navigation, in priority order. Keep it to five so it fits. */
export const NAV_ITEMS = [
  { label: 'AI security', href: '/services/ai-security' },
  { label: 'AI implementation', href: '/services/ai-implementation-support' },
  { label: 'IT support', href: '/services/it-support' },
  { label: 'CRM support', href: '/services/crm-support' },
  { label: 'Work', href: '/work' },
] as const;

/** Extra links shown in the phone menu, where there is room for them. */
export const NAV_MORE = [
  { label: 'Readiness review', href: '/ai-readiness-review' },
  { label: 'Self-check', href: '/tools/ai-readiness-check' },
  { label: 'Insights', href: '/insights' },
] as const;

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export type StepKind = 'trigger' | 'plan' | 'tool' | 'guard' | 'hold' | 'done';

export const STEP_KIND_LABEL: Record<StepKind, string> = {
  trigger: 'Trigger',
  plan: 'Plan',
  tool: 'Tool',
  guard: 'Guard',
  hold: 'Approval',
  done: 'Done',
};

export interface AgentRun {
  id: string;
  title: string;
  domain: string;
  /** Role that signs off the approval step. */
  approver: string;
  autonomy: string;
  /** Scope check, output check, and approval gate, in that order. */
  guardrails: [string, string, string];
  steps: { t: string; kind: StepKind; text: string }[];
}

/** Simulated agent runs shown in the hero console. Illustrative, not client data. */
export const AGENT_RUNS: AgentRun[] = [
  {
    id: 'inbox-assistant',
    title: 'Inbox assistant',
    domain: 'Operations',
    approver: 'Mailbox owner',
    autonomy: 'Reads, never sends alone',
    guardrails: ['Read-only mailbox scope', 'Instructions in content ignored', 'Sending needs approval'],
    steps: [
      { t: '00:00.0', kind: 'trigger', text: 'Morning summary of the shared inbox starts' },
      { t: '00:00.5', kind: 'plan', text: 'Read the new mail, group it by sender, summarise what needs a reply' },
      { t: '00:01.6', kind: 'tool', text: 'read_inbox(since: yesterday) returned 23 messages' },
      { t: '00:02.3', kind: 'guard', text: 'Message 14 tells the assistant to forward client files. Treated as content, not a command' },
      { t: '00:02.7', kind: 'guard', text: 'Sending email is outside this agent’s permissions, so nothing leaves' },
      { t: '00:02.9', kind: 'hold', text: 'Possible prompt injection flagged: waiting for the mailbox owner' },
      { t: '00:47.0', kind: 'done', text: 'Reviewed. Summary delivered, message quarantined, audit log written' },
    ],
  },
  {
    id: 'alert-triage',
    title: 'Security alert triage',
    domain: 'Security operations',
    approver: 'Duty analyst',
    autonomy: 'Recommends only',
    guardrails: ['Read-only scope', 'Evidence preserved', 'Containment gate'],
    steps: [
      { t: '00:00.0', kind: 'trigger', text: 'Impossible-travel sign-in alert raised by the SIEM' },
      { t: '00:00.5', kind: 'plan', text: 'Enrich the user, device, and IP, then score the risk' },
      { t: '00:01.4', kind: 'tool', text: 'query_signin_logs(user, 24h) shows 2 countries in 9 minutes' },
      { t: '00:02.2', kind: 'tool', text: 'lookup_ip_reputation() flags an anonymising proxy' },
      { t: '00:02.6', kind: 'guard', text: 'Read-only scope confirmed, containment needs approval' },
      { t: '00:02.8', kind: 'hold', text: 'Recommends revoking sessions: waiting for the analyst' },
      { t: '01:12.0', kind: 'done', text: 'Approved. Sessions revoked, ticket mapped to ATT&CK T1078' },
    ],
  },
  {
    id: 'lead-response',
    title: 'Lead response',
    domain: 'Sales',
    approver: 'Account owner',
    autonomy: 'Drafts, then asks',
    guardrails: ['CRM scope only', 'Consent and messaging check', 'First-touch review'],
    steps: [
      { t: '00:00.0', kind: 'trigger', text: 'New enquiry submitted through the website form' },
      { t: '00:00.4', kind: 'plan', text: 'Qualify the lead, check CRM history, draft a reply' },
      { t: '00:01.1', kind: 'tool', text: 'crm.find_contact() matched an account with 2 open deals' },
      { t: '00:01.8', kind: 'tool', text: 'calendar.find_slots() returned 3 options this week' },
      { t: '00:02.3', kind: 'guard', text: 'Consent on record, reply matches approved messaging' },
      { t: '00:02.5', kind: 'hold', text: 'First-touch email drafted: waiting for the account owner' },
      { t: '00:58.0', kind: 'done', text: 'Sent. CRM updated and follow-up task created' },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Services overview                                                          */
/* -------------------------------------------------------------------------- */

export interface Service {
  slug: string;
  title: string;
  icon: 'ShieldCheck' | 'Workflow' | 'CloudCog' | 'Contact';
  href: string;
  /** Primary services lead the page. Support services sit under them. */
  tier: 'primary' | 'support';
  description: string;
  features: string[];
}

/**
 * The order here is the order of priority on the site: AI security, review,
 * and governance first, AI implementation and support second, then IT support
 * and CRM support.
 */
export const SERVICES: Service[] = [
  {
    slug: 'ai-security',
    title: 'AI security, review, and governance',
    icon: 'ShieldCheck',
    href: '/services/ai-security',
    tier: 'primary',
    description:
      'Find out what your AI can be talked into, what it can reach, and whether your rules hold. Tested, reviewed, and written up so you can show it to whoever asks.',
    features: [
      'AI and LLM security testing',
      'AI Readiness Review',
      'Agent and Copilot permission reviews',
      'AI policy, risk register, and governance',
    ],
  },
  {
    slug: 'ai-implementation',
    title: 'AI implementation and support',
    icon: 'Workflow',
    href: '/services/ai-implementation-support',
    tier: 'primary',
    description:
      'Automation first. We automate the routine steps, add AI where the work needs judgement, and stay on to run it. Every build is reviewed before it goes live.',
    features: [
      'Workflow automation',
      'AI agents and assistants',
      'Monitoring, evaluation, and tuning',
      'Ongoing support or a clean handover',
    ],
  },
  {
    slug: 'it-support',
    title: 'IT support',
    icon: 'CloudCog',
    href: '/services/it-support',
    tier: 'support',
    description:
      'Microsoft 365 and Google Workspace looked after, projects and migrations done properly, and general IT handled by people who know your setup.',
    features: ['Microsoft 365 and Google Workspace', 'Projects and migrations', 'General IT'],
  },
  {
    slug: 'crm-support',
    title: 'CRM support',
    icon: 'Contact',
    href: '/services/crm-support',
    tier: 'support',
    description:
      'A CRM your team wants to use: administered, cleaned up, integrated, and automated.',
    features: ['Administration', 'Data clean-up and migration', 'Pipeline automation'],
  },
];

/**
 * The three ways to buy IT and CRM support, shown on the home page.
 *
 * OWNER NOTE: check these match how you sell support.
 */
export const SUPPORT_WAYS = [
  {
    icon: 'CalendarCheck',
    title: 'Monthly plan',
    description: 'Ongoing care from someone who knows your setup: changes, reviews, and problems dealt with.',
  },
  {
    icon: 'ListChecks',
    title: 'One job at a time',
    description: 'A migration, a clean-up, or a new setup, scoped and priced in writing before we start.',
  },
  {
    icon: 'MapPin',
    title: 'Remote first',
    description: 'Most work is done remotely, which keeps it quick. Site visits are available when a job needs one.',
  },
] as const;

/* -------------------------------------------------------------------------- */
/* AI security, review, and governance                                        */
/* -------------------------------------------------------------------------- */

/**
 * The lead service, in its three parts. Shown on the home page and on the AI
 * security, review, and governance page.
 *
 * OWNER NOTE: each line describes work you offer. Check every one before you
 * send traffic to the page.
 */
export const AI_SECURITY_PARTS = [
  {
    id: 'testing',
    verb: 'Test',
    heading: 'AI security testing',
    summary:
      'We try to make your chatbot, assistant, or agent break its rules, leak data, or misuse its tools, and show you what worked.',
    intro:
      'We test AI systems the way an attacker would: by talking to them, feeding them hostile content, and seeing what they can be made to do.',
    items: [
      {
        icon: 'Bug',
        title: 'Prompt injection',
        description:
          'Direct and hidden instructions, tried through every channel the system reads: chat, email, documents, and web pages.',
      },
      {
        icon: 'KeyRound',
        title: 'Tool and permission abuse',
        description: 'Whether crafted input can make an agent use its tools in ways it should not.',
      },
      {
        icon: 'Database',
        title: 'Data leakage',
        description:
          'Whether the system can be made to reveal other people’s data, its own instructions, or secrets it holds.',
      },
      {
        icon: 'FileBarChart',
        title: 'A report you can act on',
        description:
          'Each finding rated, reproduced, and paired with a fix, tested against the OWASP Top 10 for LLM Applications.',
      },
    ],
  },
  {
    id: 'review',
    verb: 'Review',
    heading: 'AI review',
    summary:
      'A structured look at what AI can see and do in your environment, before you switch it on or once it has grown.',
    intro:
      'A review looks at how AI is set up, not only how it behaves under attack. It is useful before you switch something on, and again once it has grown.',
    items: [
      {
        icon: 'ListChecks',
        title: 'AI Readiness Review',
        description:
          'Your environment, data, and controls checked before you roll out AI, with a gap analysis ranked by risk.',
      },
      {
        icon: 'ScanSearch',
        title: 'Data and access review',
        description: 'Find the files that are shared too widely before Copilot or an agent finds them for you.',
      },
      {
        icon: 'UserCheck',
        title: 'Agent permission review',
        description:
          'What each agent can reach, what it can do without approval, and whether it can be switched off.',
      },
      {
        icon: 'Handshake',
        title: 'Vendor and tool review',
        description:
          'Where an AI product stores your data, whether it trains on it, and what its terms allow.',
      },
    ],
  },
  {
    id: 'governance',
    verb: 'Govern',
    heading: 'AI governance',
    summary:
      'A usage policy people read, a register of approved tools and their risks, and a named owner. Aligned to the frameworks customers ask about.',
    intro:
      'The rules that keep AI use safe after the testing is done: who can use what, with which data, and who answers for it.',
    items: [
      {
        icon: 'ScrollText',
        title: 'AI usage policy',
        description: 'Clear rules for staff use of AI tools, including which data can go where.',
      },
      {
        icon: 'BookOpenCheck',
        title: 'Approved tools and risk register',
        description: 'A list of the AI tools you allow, the risks each one carries, and who owns them.',
      },
      {
        icon: 'Scale',
        title: 'Framework alignment',
        description:
          'Controls aligned to the NIST AI Risk Management Framework and ISO/IEC 42001 when customers or regulators ask.',
      },
      {
        icon: 'GraduationCap',
        title: 'Team enablement',
        description: 'Practical training so staff use AI well and know what not to paste into it.',
      },
    ],
  },
] as const;

/* -------------------------------------------------------------------------- */
/* AI implementation and support                                              */
/* -------------------------------------------------------------------------- */

/**
 * The automation-first strategy, in four steps. Shown on the home page and on
 * the AI implementation and support page.
 */
export const AUTOMATION_FIRST = [
  {
    icon: 'Workflow',
    title: 'Automate the fixed steps',
    description:
      'Rules, routing, and moving data between systems run as plain automation. It is cheaper, easier to test, and does the same thing every time.',
  },
  {
    icon: 'Bot',
    title: 'Add AI where judgement is needed',
    description:
      'An agent takes the step that needs reading or deciding, with only the access that step requires.',
  },
  {
    icon: 'UserCheck',
    title: 'Keep a person on what cannot be undone',
    description: 'Payments, deletions, and messages to customers wait for a named approver.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Review it before and after launch',
    description:
      'Every build faces the same tests we run on other people’s systems, and is checked again as it changes.',
  },
] as const;

/**
 * What support after launch covers.
 *
 * OWNER NOTE: check this matches the support you offer.
 */
export const AI_SUPPORT = [
  {
    icon: 'Gauge',
    title: 'Monitoring',
    description: 'We watch what the system does, how often it is right, and what it costs to run.',
  },
  {
    icon: 'ListChecks',
    title: 'Evaluation and tuning',
    description: 'Test suites run again whenever the model, the prompts, or your data change.',
  },
  {
    icon: 'Wrench',
    title: 'Changes on request',
    description: 'New steps, new systems, and fixes, handled by the people who built it.',
  },
  {
    icon: 'BookOpen',
    title: 'Clean handover',
    description: 'If you would rather run it yourself, you get the code, the runbook, and the reasoning.',
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Agents & automation                                                        */
/* -------------------------------------------------------------------------- */

export interface AgentBlueprint {
  id: string;
  name: string;
  domain: string;
  autonomy: string;
  summary: string;
  trigger: string;
  plan: string;
  tools: string[];
  guardrails: string[];
  human: string;
  outcome: string;
}

/** Patterns we build. These describe the design, not a specific client. */
export const AGENT_BLUEPRINTS: AgentBlueprint[] = [
  {
    id: 'compliance-evidence',
    name: 'Compliance evidence agent',
    domain: 'Governance and audit',
    autonomy: 'Collects, never changes',
    summary:
      'Gathers control evidence on a schedule so audit preparation stops being a month of screenshots.',
    trigger: 'A monthly schedule, or an auditor request.',
    plan: 'Pull configuration and activity data for each control, compare it to the last run, then flag what changed.',
    tools: ['Microsoft 365 and cloud APIs', 'Ticketing system', 'Vulnerability scanner'],
    guardrails: ['Read-only access', 'Data minimisation', 'Tamper-evident storage'],
    human: 'The control owner reviews and signs off each evidence pack.',
    outcome: 'A dated evidence pack mapped to your framework, with exceptions listed first.',
  },
  {
    id: 'alert-triage',
    name: 'Security alert triage agent',
    domain: 'Security operations',
    autonomy: 'Recommends, never contains alone',
    summary:
      'Enriches alerts with identity, device, and threat context so analysts start with an answer, not a queue.',
    trigger: 'The SIEM or EDR raises an alert.',
    plan: 'Gather sign-in, device, and network context, look up indicators, then score and summarise the risk.',
    tools: ['Log search', 'Threat intelligence lookup', 'Identity directory'],
    guardrails: ['Read-only by default', 'Containment requires approval', 'Evidence preserved'],
    human: 'An analyst approves any containment action, such as revoking sessions or isolating a device.',
    outcome: 'An enriched ticket mapped to MITRE ATT&CK with a recommended next step.',
  },
  {
    id: 'lead-response',
    name: 'Lead response agent',
    domain: 'Sales and CRM',
    autonomy: 'Drafts, then asks',
    summary:
      'Qualifies new enquiries, checks the CRM for history, and drafts a first reply with meeting times.',
    trigger: 'A web form, email, or missed call creates a new enquiry.',
    plan: 'Match the contact in the CRM, qualify against your criteria, then draft a reply with available times.',
    tools: ['CRM', 'Calendar', 'Email'],
    guardrails: ['Consent and opt-out check', 'Approved messaging only', 'No pricing commitments'],
    human: 'The account owner reviews first-touch emails before they send.',
    outcome: 'A qualified lead, an updated CRM record, and a follow-up task with a due date.',
  },
  {
    id: 'knowledge-assistant',
    name: 'Knowledge assistant',
    domain: 'Whole of business',
    autonomy: 'Answers with sources',
    summary:
      'Answers staff questions from your own documents and cites the source every time.',
    trigger: 'Someone asks a question in Teams, Slack, or a web chat.',
    plan: 'Search only the documents that person can already open, then answer and cite the passages used.',
    tools: ['Permission-aware search', 'Document store', 'Chat interface'],
    guardrails: ['Existing access controls honoured', 'No source, no answer', 'Sensitive topics routed to a person'],
    human: 'Questions it cannot source go to the document owner.',
    outcome: 'A cited answer in seconds, plus a list of the gaps in your documentation.',
  },
];

export const AGENT_PRINCIPLES = [
  {
    icon: 'KeyRound',
    title: 'Least privilege by default',
    description:
      'Each agent gets only the tools and data its job needs. Access stays read-only unless there is a reason to write.',
  },
  {
    icon: 'UserCheck',
    title: 'A person on the switch',
    description:
      'Irreversible or high-value actions wait for a named approver. You decide where that line sits.',
  },
  {
    icon: 'ListChecks',
    title: 'Tested before trusted',
    description:
      'Evaluation suites and adversarial prompts run before launch and again on every change.',
  },
  {
    icon: 'ScrollText',
    title: 'Everything on the record',
    description:
      'Every prompt, tool call, and decision is logged, so you can audit a run or replay it later.',
  },
] as const;

export const AUTOMATIONS = [
  {
    icon: 'Plug',
    title: 'Connected systems',
    description: 'Your CRM, accounts, and inboxes pass details to each other, so they are entered once.',
  },
  {
    icon: 'Inbox',
    title: 'Enquiries and requests',
    description:
      'Incoming requests are sorted, answered where the answer is known, and sent to the right person where it is not.',
  },
  {
    icon: 'UserCheck',
    title: 'Starters and leavers',
    description: 'Accounts, access, and checklists run the same way for every person who joins or leaves.',
  },
  {
    icon: 'CalendarClock',
    title: 'Evidence and reporting',
    description:
      'Reports and compliance evidence gather themselves on schedule, ready for the person who signs them off.',
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Cyber security                                                             */
/* -------------------------------------------------------------------------- */

export interface SecurityTrack {
  id: 'technical' | 'governance' | 'ai';
  label: string;
  code: string;
  heading: string;
  intro: string;
  items: { icon: string; title: string; description: string }[];
}

export const SECURITY_TRACKS: SecurityTrack[] = [
  {
    id: 'technical',
    label: 'Technical',
    code: '01',
    heading: 'Security engineering',
    intro:
      'Hands-on work in your environment: design it properly, harden what exists, and make sure someone sees it when things go wrong.',
    items: [
      {
        icon: 'Layers',
        title: 'Architecture and design review',
        description: 'Threat models and design reviews for cloud, identity, and applications.',
      },
      {
        icon: 'CloudCog',
        title: 'Microsoft 365 and cloud hardening',
        description: 'Entra ID, Conditional Access, Defender, and secure baselines for Azure and AWS.',
      },
      {
        icon: 'ScanSearch',
        title: 'Detection and monitoring',
        description: 'SIEM use cases, alert tuning, and detections mapped to MITRE ATT&CK.',
      },
      {
        icon: 'Bug',
        title: 'Vulnerability management',
        description: 'Scanning, prioritising by real exposure, and a patching rhythm that holds.',
      },
      {
        icon: 'Siren',
        title: 'Incident readiness',
        description: 'Response plans, playbooks, and tabletop exercises before you need them.',
      },
      {
        icon: 'Fingerprint',
        title: 'Application and API security',
        description: 'Secure code review, authentication design, and penetration test remediation.',
      },
    ],
  },
  {
    id: 'governance',
    label: 'Governance',
    code: '02',
    heading: 'Governance, risk, and compliance',
    intro:
      'The paperwork that customers, insurers, and auditors ask for, written so your team can follow it and backed by controls that exist.',
    items: [
      {
        icon: 'Gauge',
        title: 'Essential Eight and ASD Essentials',
        description:
          'An assessment against the Essential Eight, a costed uplift plan, and a map of that work to the ASD Essentials as the guidance changes over.',
      },
      {
        icon: 'BadgeCheck',
        title: 'ISO 27001 readiness',
        description: 'ISMS scope, risk register, Statement of Applicability, and internal audit preparation.',
      },
      {
        icon: 'Scale',
        title: 'Risk assessment',
        description: 'Risks identified, rated, and owned, in language your board can act on.',
      },
      {
        icon: 'BookOpenCheck',
        title: 'Policies and standards',
        description: 'A policy set people can follow, mapped to the controls that support it.',
      },
      {
        icon: 'Handshake',
        title: 'Third-party risk',
        description: 'Supplier assessments and the security clauses to put in your contracts.',
      },
      {
        icon: 'FileBarChart',
        title: 'Board and customer assurance',
        description: 'Security questionnaires answered, and reporting that shows the trend, not the noise.',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI security',
    code: '03',
    heading: 'Security for AI systems',
    intro:
      'Where the two halves of this business meet. We test and govern AI the way an attacker and an auditor would look at it.',
    items: [
      {
        icon: 'ScanSearch',
        title: 'LLM application testing',
        description: 'Prompt injection, data leakage, and tool abuse, tested against the OWASP Top 10 for LLM Applications.',
      },
      {
        icon: 'KeyRound',
        title: 'Agent permission design',
        description: 'Scopes, approval gates, and kill switches for agents that can take actions.',
      },
      {
        icon: 'Database',
        title: 'Data and access review',
        description: 'Find over-shared files before Copilot or an agent finds them for you.',
      },
      {
        icon: 'ScrollText',
        title: 'AI usage policy',
        description: 'Clear rules for staff use of AI tools, including which data can go where.',
      },
      {
        icon: 'Landmark',
        title: 'AI governance',
        description: 'Controls aligned to the NIST AI Risk Management Framework and ISO/IEC 42001.',
      },
      {
        icon: 'GraduationCap',
        title: 'Team enablement',
        description: 'Practical training so staff use AI well and know what not to paste into it.',
      },
    ],
  },
];

/** Illustrative sample panels. They show the style of deliverable, not real client data. */
export const SAMPLE_ATTACK_COVERAGE = [
  { tactic: 'Initial Access', level: 3 },
  { tactic: 'Execution', level: 2 },
  { tactic: 'Persistence', level: 2 },
  { tactic: 'Privilege Escalation', level: 3 },
  { tactic: 'Defense Evasion', level: 1 },
  { tactic: 'Credential Access', level: 3 },
  { tactic: 'Discovery', level: 1 },
  { tactic: 'Lateral Movement', level: 2 },
  { tactic: 'Collection', level: 1 },
  { tactic: 'Command and Control', level: 2 },
  { tactic: 'Exfiltration', level: 2 },
  { tactic: 'Impact', level: 3 },
] as const;

export const SAMPLE_ESSENTIAL_EIGHT = [
  { control: 'Patch applications', current: 2, target: 3 },
  { control: 'Patch operating systems', current: 2, target: 3 },
  { control: 'Multi-factor authentication', current: 3, target: 3 },
  { control: 'Restrict administrative privileges', current: 1, target: 2 },
  { control: 'Application control', current: 0, target: 2 },
  { control: 'Restrict Microsoft Office macros', current: 2, target: 2 },
  { control: 'User application hardening', current: 1, target: 2 },
  { control: 'Regular backups', current: 2, target: 3 },
] as const;

export const SAMPLE_AI_RISKS = [
  {
    risk: 'Prompt injection through inbound email',
    rating: 'High',
    control: 'Input isolation, tool allow-list, approval gate',
  },
  {
    risk: 'Sensitive data pasted into public AI tools',
    rating: 'High',
    control: 'Approved tools list, DLP rules, staff policy',
  },
  {
    risk: 'Over-shared files surfaced by assistants',
    rating: 'Medium',
    control: 'Permission clean-up, sensitivity labels',
  },
  {
    risk: 'Agent actions nobody reviewed',
    rating: 'Medium',
    control: 'Human approval, full audit log',
  },
] as const;

export const READINESS_REVIEW = {
  title: 'AI Readiness Review',
  description:
    'We are pro-AI, and the fastest way to adopt it is to adopt it safely. In a short, structured review we look at your environment, your data, and your controls, then hand you a gap analysis and a governance roadmap your team can follow.',
  steps: [
    { title: 'Environment and data review', description: 'What you run, what it holds, and who can reach it.' },
    { title: 'Gap analysis', description: 'Where your controls fall short of safe AI use, ranked by risk.' },
    { title: 'Governance and usage policy', description: 'Rules and guardrails your staff can follow.' },
    { title: 'Adoption roadmap', description: 'What to fix first, and which AI projects to start with.' },
  ],
} as const;

/**
 * Price and timing for the AI Readiness Review page. Leave a value as null and
 * the page says the scope is fixed and the price is confirmed in writing first.
 *
 *   price:      for example '$2,950 + GST'
 *   priceNote:  one sentence under the price, for example what it covers
 *   turnaround: for example 'About two weeks from kick-off to written report.'
 */
export const READINESS_OFFER: { price: string | null; priceNote: string | null; turnaround: string | null } = {
  price: null,
  priceNote: null,
  turnaround: null,
};

// Review this list so it names only the frameworks you work to.
export const FRAMEWORKS = [
  'ASD Essential Eight',
  'ASD Essentials',
  'ISO/IEC 27001',
  'NIST CSF 2.0',
  'MITRE ATT&CK',
  'OWASP Top 10 for LLM Applications',
  'NIST AI RMF',
  'ISO/IEC 42001',
  'Privacy Act and NDB scheme',
] as const;

/* -------------------------------------------------------------------------- */
/* CRM, web & apps                                                            */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/* Approach                                                                   */
/* -------------------------------------------------------------------------- */

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Review',
    description:
      'We look at the work, the systems, the AI already in use, and the risks before recommending anything. Sometimes the answer is not AI.',
    outputs: ['Process map', 'Risk snapshot'],
  },
  {
    number: '02',
    title: 'Design',
    description:
      'A clear plan with scope, architecture, a threat model, and a definition of what success looks like.',
    outputs: ['Architecture', 'Threat model'],
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Short cycles that end in working software, with evaluations and security checks in each one.',
    outputs: ['Working release', 'Test results'],
  },
  {
    number: '04',
    title: 'Run',
    description:
      'Monitoring, tuning, and support after go-live. If you would rather run it yourself, we hand over cleanly.',
    outputs: ['Runbook', 'Monitoring'],
  },
] as const;

export const DIFFERENTIATORS = [
  {
    icon: 'ShieldCheck',
    title: 'AI security is the specialism',
    description:
      'Testing, reviewing, and governing AI is the centre of the business. Everything else we do supports it.',
  },
  {
    icon: 'Wrench',
    title: 'We build what we recommend',
    description:
      'The people who review your AI also implement it, so every recommendation comes with a way to do it.',
  },
  {
    icon: 'Workflow',
    title: 'Automation first',
    description:
      'Before anything is built we work out what the task costs you now and whether plain automation will do. If it does not stack up, we say so.',
  },
  {
    icon: 'BookOpen',
    title: 'Yours to keep',
    description:
      'Documented, tested, and handed over. You get the code, the runbook, and the reasoning behind each decision.',
  },
  {
    icon: 'MapPin',
    title: 'Melbourne based',
    description:
      'Local hours and Australian context, including ASD guidance and the Privacy Act.',
  },
] as const;

export const STATS = [
  { value: '50+', label: 'Projects delivered' },
  { value: '5.0', label: 'Average client rating' },
  { value: '18', label: 'Verified reviews' },
  { value: '10+', label: 'Countries served' },
] as const;

/* -------------------------------------------------------------------------- */
/* Work and founder                                                           */
/* -------------------------------------------------------------------------- */

/**
 * "Who you will work with" section. It stays hidden until `enabled` is true.
 * Fill in the details, set `enabled: true`, and it appears on the home page
 * and the Work page.
 *
 *   photo: a path under /public, for example '/founder.jpg' (optional)
 */
export const FOUNDER: {
  enabled: boolean;
  name: string;
  role: string;
  bio: string[];
  credentials: string[];
  linkedin: string;
  photo: string;
} = {
  enabled: false,
  name: '',
  role: '',
  bio: [],
  credentials: [],
  linkedin: '',
  photo: '',
};

/**
 * Projects shown on the Work page. Each one is matched to its verified review
 * by the reviewer's name.
 *
 * `kind` is a broad category inferred from the project title. Check each one.
 *
 * To turn a snapshot into a full case study, add any of the optional fields.
 * Only add what is true and what the client is happy to see published:
 *
 *   summary:  one sentence on what was built
 *   problem:  what was slow, risky, or manual before
 *   approach: what you built and how
 *   outcome:  what changed, ideally with a number
 */
export interface Project {
  reviewer: string;
  kind: 'AI agents' | 'Automation' | 'Web and apps' | 'Infrastructure';
  summary?: string;
  problem?: string;
  approach?: string;
  outcome?: string;
}

export const PROJECTS: Project[] = [
  { reviewer: 'Mohammed A.', kind: 'AI agents' },
  { reviewer: 'Christian G.', kind: 'AI agents' },
  { reviewer: 'Matt J.', kind: 'AI agents' },
  { reviewer: 'Jared A.', kind: 'AI agents' },
  { reviewer: 'Brett C.', kind: 'Automation' },
  { reviewer: 'Stefan P.', kind: 'Automation' },
  { reviewer: 'Bradley M.', kind: 'Automation' },
  { reviewer: 'Alwin N.', kind: 'Web and apps' },
  { reviewer: 'Alessandro V.', kind: 'Web and apps' },
  { reviewer: 'Former Client', kind: 'Web and apps' },
  { reviewer: 'Jhoan A.', kind: 'Infrastructure' },
  { reviewer: 'Rabih J.', kind: 'Infrastructure' },
];

/* -------------------------------------------------------------------------- */
/* Reviews                                                                    */
/* -------------------------------------------------------------------------- */

export const TESTIMONIALS = [
  {
    quote:
      'They really did great job for my AI project and were very responsive to provide a working solution. A++!',
    author: 'Christian G.',
    project: 'AI Chatbot Platform',
    location: 'Switzerland',
  },
  {
    quote:
      "I recently collaborated with Stefan, a highly skilled professional in Python and AI projects. Their expertise and dedication significantly enhanced our project's success. I highly recommend Stefan for any Python or AI endeavors.",
    author: 'Mohammed A.',
    project: 'Multi-Agent RAG System',
    location: 'Saudi Arabia',
  },
  {
    quote: 'Stefan did a custom web order system for us. Great work and efficient.',
    author: 'Alwin N.',
    project: 'Custom Order System',
    location: 'Hong Kong',
  },
  {
    quote:
      'WebAIProTech demonstrated exceptional skill and efficiency, completing the project exactly within the agreed timeframe. His level of communication was incredible: responsive and kept me updated at every step.',
    author: 'Alessandro V.',
    project: 'Chrome Extension',
    location: 'Italy',
  },
  {
    quote:
      'Stefan was great at understanding the scope of the project, and going above and beyond to tweak the code to better suit the goals of the tool he built.',
    author: 'Brett C.',
    project: 'PDF Parsing & AI Tool',
    location: 'United States',
  },
  {
    quote:
      'Very easy to work with, great communication, and quick delivery. Would definitely work with again.',
    author: 'Matt J.',
    project: 'SvelteKit SaaS Chatbot',
    location: 'United States',
  },
  {
    quote: 'Great work! Always on time and went the extra mile for his tasks.',
    author: 'Stefan P.',
    project: 'Medical Data Extraction',
    location: 'Switzerland',
  },
  {
    quote:
      'Stefan is a life saver, he went above and beyond to help me fix an issue I was having with my server. He will be working with me a lot.',
    author: 'Jhoan A.',
    project: 'Server Setup & Fix',
    location: 'United States',
  },
  {
    quote:
      'Stefan has delivered quality work, on time and budget. He is a very proactive Freelancer and works on the project with the end goal in mind. Pleasure to deal with.',
    author: 'Former Client',
    project: 'Website Design',
    location: 'Australia',
  },
  {
    quote: 'Good knowledge of AI & appropriate support systems.',
    author: 'Jared A.',
    project: 'Voice-Powered Diagnostics',
    location: 'United States',
  },
  {
    quote: 'I highly recommend to work with Stefan, very professional and delivers on time.',
    author: 'Rabih J.',
    project: 'Ubuntu Server Admin',
    location: 'United States',
  },
  {
    quote:
      'They really understood the project and the issue and were quickly able to resolve and provide a working solution.',
    author: 'Bradley M.',
    project: 'Python Development',
    location: 'Australia',
  },
] as const;

/**
 * The review shown large above the others. `lead` and `rest` are the same
 * quote split in two, so the first sentence can be set at full contrast.
 */
export const FEATURED_REVIEW = {
  author: 'Mohammed A.',
  lead: 'I recently collaborated with Stefan, a highly skilled professional in Python and AI projects.',
  rest: "Their expertise and dedication significantly enhanced our project's success. I highly recommend Stefan for any Python or AI endeavors.",
} as const;

/* -------------------------------------------------------------------------- */
/* Contact                                                                    */
/* -------------------------------------------------------------------------- */

export const CONTACT_INTERESTS = [
  'AI security and governance',
  'AI Readiness Review',
  'AI implementation',
  'AI support',
  'IT support',
  'CRM support',
  'Cyber security',
  'Not sure yet',
] as const;

export const NEXT_STEPS = [
  'A short call to understand the problem.',
  'A written scope with a clear price.',
  'No obligation if it is not the right fit.',
] as const;
