import {
  AGENT_PRINCIPLES,
  AI_SECURITY_PARTS,
  AI_SUPPORT,
  AUTOMATIONS,
  AUTOMATION_FIRST,
  SECURITY_TRACKS,
  type CONTACT_INTERESTS,
} from '@/lib/constants';

/**
 * Content for the service pages at /services/[slug].
 *
 * These pages exist so a visitor from a search or an ad lands on the one thing
 * they asked about, with a form on the same page. Edit the copy here.
 *
 * OWNER NOTE: the questions and answers describe how you work. Check each one
 * is true for you before you send traffic to these pages.
 *
 * The order of the pages is the order of priority: AI security, review, and
 * governance leads, then AI implementation and support, then IT support and
 * CRM support. Cyber security is the foundation work behind the lead service.
 *
 * The IT support page covers Microsoft 365 and Google Workspace
 * administration, projects and migrations, general IT, and security. The CRM
 * support page was written from the CRM wording already on the site. Change
 * either here if it is wrong.
 */

export interface ServiceGroup {
  /** Optional anchor, for links such as /services/ai-security#testing. */
  id?: string;
  heading: string;
  intro: string;
  items: readonly { icon: string; title: string; description: string }[];
}

export interface ServicePage {
  slug: string;
  /** Short name used in breadcrumbs and links. */
  name: string;
  eyebrow: string;
  /** Headline in two parts. The second is the highlighted phrase. */
  title: [string, string];
  lead: string;
  metaTitle: string;
  metaDescription: string;
  interest: (typeof CONTACT_INTERESTS)[number];
  /** A large two-tone statement under the hero: the claim, then the support. */
  statement: [string, string];
  groups: ServiceGroup[];
  faqs: { question: string; answer: string }[];
  /** Second button in the page header. Defaults to the AI Readiness Review. */
  secondary?: { label: string; href: string };
  /** Optional extra block after the groups. "security-samples" shows the sample outputs and frameworks. */
  showcase?: 'security-samples';
  /** Article slugs to link at the end of the page. */
  related: string[];
  cta: { title: [string, string]; description: string };
}

const track = (id: (typeof SECURITY_TRACKS)[number]['id']) => SECURITY_TRACKS.find((item) => item.id === id)!;

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'ai-security',
    name: 'AI security, review, and governance',
    eyebrow: 'AI security, review, and governance',
    title: ['AI security, review, and governance,', 'before someone else tests it for you.'],
    lead: 'If you run Copilot, a chatbot, or an agent, it can read and act on your behalf. We test what it can be talked into, review what it can reach, and put the rules in place that keep it useful and safe.',
    metaTitle: 'AI security, review, and governance',
    metaDescription:
      'AI security testing, AI reviews, and AI governance for Australian businesses. Prompt injection, data leakage, and agent permissions, checked by a security engineer.',
    interest: 'AI security and governance',
    statement: [
      'We build agents, so we know how they break.',
      'That is the difference between testing an AI system from a checklist and testing it the way an attacker would.',
    ],
    groups: AI_SECURITY_PARTS.map((part) => ({
      id: part.id,
      heading: part.heading,
      intro: part.intro,
      items: part.items,
    })),
    faqs: [
      {
        question: 'What is the difference between a test and a review?',
        answer:
          'A test attacks a system that already exists, to see what it can be made to do. A review looks at how AI is set up: what it can reach, who approves what, and which rules are written down. Most businesses start with a review, because it costs less and tells you what is worth testing.',
      },
      {
        question: 'What is prompt injection?',
        answer:
          'It is when text an AI system reads contains instructions that the system follows. The text might be typed by a user, or hidden in an email, document, or web page the system processes. If the system can also take actions, such as sending email or reading files, an attacker can use it to do those things. No model fully prevents it, so the defence is in how the system is designed.',
      },
      {
        question: 'We only use Copilot or ChatGPT. Is this relevant to us?',
        answer:
          'Yes, though the work is different. The main risks are staff putting sensitive information into tools that should not have it, and assistants surfacing files that were shared too widely. A data and access review and a clear usage policy deal with both.',
      },
      {
        question: 'Can you test an agent or chatbot that someone else built?',
        answer:
          'Yes. Tell us what it can access and what it is allowed to do, and we will scope a test. You get a written report of what we could make it do, how serious each finding is, and how to fix it.',
      },
      {
        question: 'How is this different from a normal penetration test?',
        answer:
          'A normal test looks for flaws in code and configuration. An AI system adds a new one: it can be persuaded. We test whether crafted input can make it reveal data, ignore its rules, or misuse the tools it has, using the OWASP Top 10 for LLM Applications as the reference.',
      },
      {
        question: 'Do we need an AI governance framework?',
        answer:
          'Most small businesses need three things first: a list of approved tools, a one-page usage policy, and an owner. Frameworks such as the NIST AI Risk Management Framework and ISO/IEC 42001 matter when customers or regulators start asking for them. We can align you to either when that time comes.',
      },
    ],
    related: ['prompt-injection-explained', 'one-page-ai-usage-policy'],
    cta: {
      title: ['Tell us what your AI', 'can reach.'],
      description:
        'Name the tools you run and what they have access to. We will tell you what is worth testing and what can wait.',
    },
  },

  {
    slug: 'ai-implementation-support',
    name: 'AI implementation and support',
    eyebrow: 'AI implementation and support',
    title: ['AI implementation and support,', 'automation first.'],
    lead: 'We automate the routine steps first, add AI only where the work needs reading or judgement, and stay on to run what we build. Each build is scoped, tested, and reviewed before it goes live.',
    metaTitle: 'AI implementation and support, Melbourne',
    metaDescription:
      'AI implementation and support for Australian businesses. Automation first, AI agents where judgement is needed, and ongoing support after launch.',
    interest: 'AI implementation',
    secondary: { label: 'Savings calculator', href: '/tools/automation-savings-calculator' },
    statement: [
      'Most work does not need AI. It needs automating.',
      'So we start with plain automation, add an agent only where the job needs judgement, and put every build through the same tests we run on other people’s systems.',
    ],
    groups: [
      {
        heading: 'The automation-first strategy',
        intro: 'Four steps, in this order, on every build. The order is what keeps cost and risk down.',
        items: AUTOMATION_FIRST,
      },
      {
        id: 'automation',
        heading: 'What we automate',
        intro:
          'Plain automation costs less to run, is easier to test, and does the same thing every time. This is where most builds start.',
        items: AUTOMATIONS,
      },
      {
        heading: 'Agents, built to pass review',
        intro:
          'An agent can plan, call your systems, and complete a task from start to end. Four rules are built into every one from the first day.',
        items: AGENT_PRINCIPLES,
      },
      {
        id: 'support',
        heading: 'Support after launch',
        intro:
          'AI systems drift as models, data, and staff change. We stay on to keep them working, or hand over cleanly if you would rather run it yourself.',
        items: AI_SUPPORT,
      },
    ],
    faqs: [
      {
        question: 'How do we know it will save money?',
        answer:
          'Before we build anything, we work out how many hours the task takes now and what the automation will cost to build and run. You see both numbers. If they do not stack up, we will say so, and sometimes the right answer is a simpler fix.',
      },
      {
        question: 'Does building it securely slow things down?',
        answer:
          'No. The controls are part of the design from the first diagram, so there is no separate security review to wait for at the end. It also means fewer surprises when a customer or an insurer asks how the system works.',
      },
      {
        question: 'What does support after launch include?',
        answer:
          'Monitoring what the system does and what it costs, rerunning the tests when the model or your data changes, and making changes as your business does. You choose ongoing support or a handover, and you can change your mind later.',
      },
      {
        question: 'What is the difference between an AI agent and automation?',
        answer:
          'Automation follows fixed steps: when this happens, do that. An agent is given a goal and works out the steps itself, choosing which tools to call along the way. Automation is cheaper and more predictable, so we use it wherever the steps are known. We use an agent where the work needs judgement, such as reading a messy document or deciding how to route an enquiry.',
      },
      {
        question: 'How do you stop an agent doing something it should not?',
        answer:
          'Four ways. It gets only the access its job needs, and read-only unless there is a reason to write. Irreversible or high-value actions wait for a named person to approve them. It is tested against adversarial inputs before launch and after every change. And every prompt, tool call, and decision is logged, so you can audit a run or replay it.',
      },
      {
        question: 'Where does our data go?',
        answer:
          'That depends on the model and hosting chosen for your build, and it is one of the first things we settle. We design so the least possible data leaves your environment, and we tell you exactly where it goes before you approve the work.',
      },
      {
        question: 'Which AI models and tools do you use?',
        answer:
          'We choose the model and tooling to fit the job, your data requirements, and what your team can maintain. We explain the choice and the alternatives in the design, and we avoid locking you into anything you cannot run without us.',
      },
      {
        question: 'What does a build cost?',
        answer:
          'It depends on scope. A focused automation between two systems is a much smaller job than an agent that works across several. We scope each build and give you a price in writing before any work starts.',
      },
    ],
    related: ['what-to-automate-first', 'agent-access-least-privilege'],
    cta: {
      title: ['Tell us what you want', 'off your plate.'],
      description:
        'Describe the task that eats your team’s time. We will tell you whether it needs an agent, plain automation, or neither.',
    },
  },
  {
    slug: 'it-support',
    name: 'IT support',
    eyebrow: 'IT support',
    title: ['IT support that keeps', 'the business moving.'],
    lead: 'We look after Microsoft 365 and Google Workspace, run your IT projects and migrations, handle general IT, and set security up properly from the start. Take it as a monthly plan or one job at a time.',
    metaTitle: 'IT support for small business, Melbourne',
    metaDescription:
      'IT support for Australian small businesses: Microsoft 365 and Google Workspace admin, migrations and projects, and security built in. Monthly or by the job.',
    interest: 'IT support',
    statement: [
      'Good IT is the kind you stop noticing.',
      'Accounts that work, files where people expect them, and nothing that depends on one person’s memory. It is also what makes AI and automation possible later.',
    ],
    groups: [
      {
        heading: 'Microsoft 365 and Google Workspace',
        intro: 'The day-to-day administration that keeps accounts, email, and files in order.',
        items: [
          {
            icon: 'UserCheck',
            title: 'Accounts and licences',
            description:
              'Starters set up on day one, leavers removed the day they go, and no licences paid for that nobody uses.',
          },
          {
            icon: 'Inbox',
            title: 'Email and domains',
            description:
              'Mailboxes, shared inboxes, and the records that keep your email out of spam folders.',
          },
          {
            icon: 'Layers',
            title: 'Files and sharing',
            description:
              'Shared drives and sites organised so people find things, with access that matches who should see what.',
          },
          {
            icon: 'Gauge',
            title: 'Tenant health',
            description:
              'Settings reviewed against a secure baseline, and every change written down so the setup is never a mystery.',
          },
        ],
      },
      {
        heading: 'Projects and migrations',
        intro: 'One-off jobs with a start, an end, and a scope agreed in writing.',
        items: [
          {
            icon: 'ArrowRightLeft',
            title: 'Email and cloud migrations',
            description:
              'Moving to Microsoft 365 or Google Workspace, or between them, planned so staff keep working through the change.',
          },
          {
            icon: 'Wrench',
            title: 'New business setup',
            description:
              'Domains, email, accounts, and file storage set up properly the first time, ready for your first hire.',
          },
          {
            icon: 'Repeat',
            title: 'Onboarding and offboarding',
            description:
              'A process that runs the same way for every starter and leaver, so access is granted and removed on time.',
          },
          {
            icon: 'Database',
            title: 'Backups',
            description:
              'Backups for the cloud data your provider does not protect for you, tested so you know a restore works.',
          },
        ],
      },
      {
        heading: 'Security, set up from the start',
        intro:
          'The work is led by a cyber security engineer, so the secure setup is the default one. It does not add steps for your staff or weeks to the job.',
        items: [
          {
            icon: 'Fingerprint',
            title: 'Sign-in protection',
            description: 'Multi-factor authentication for every account, with stronger rules for administrators.',
          },
          {
            icon: 'ShieldCheck',
            title: 'Email protection',
            description:
              'Phishing and impersonation filters turned on and tuned, plus the records that stop others sending as you.',
          },
          {
            icon: 'KeyRound',
            title: 'Least access',
            description: 'Admin rights kept to the few who need them, and sharing defaults that start out safe.',
          },
          {
            icon: 'Bot',
            title: 'Ready for AI',
            description:
              'Sharing and permissions tidy enough that an assistant such as Copilot can be switched on without surprises.',
          },
        ],
      },
      {
        heading: 'How we work',
        intro: 'Two ways to buy it, and one way of working.',
        items: [
          {
            icon: 'CalendarCheck',
            title: 'Monthly plan',
            description:
              'Ongoing care from someone who knows your setup: changes, reviews, and problems dealt with.',
          },
          {
            icon: 'ListChecks',
            title: 'One job at a time',
            description: 'A migration, a clean-up, or a new setup, scoped and priced in writing before we start.',
          },
          {
            icon: 'MapPin',
            title: 'Remote first',
            description:
              'Most work is done remotely, which keeps it quick and keeps the cost down. Site visits are available when a job needs one.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What counts as general IT?',
        answer:
          'The everyday work that keeps a small business running: accounts, email, files, licences, and the changes that come up when people join, leave, or change roles. If you need something outside that, ask. We will say plainly whether we do it.',
      },
      {
        question: 'Can we start with one job and move to a plan later?',
        answer:
          'Yes. A single job is a good way to see how we work. If you want ongoing care afterwards, the monthly plan picks up from what we already know about your setup.',
      },
      {
        question: 'Do you come on site?',
        answer:
          'When a job needs it. Most of the work is done remotely, which keeps it quick and keeps the cost down. We are based in Melbourne.',
      },
      {
        question: 'We already have an IT provider. Can you still help?',
        answer:
          'Yes. We can take a single project, review the security of your setup, or build automation on top of what they manage. We write everything up so they can keep running it.',
      },
      {
        question: 'How does IT support connect to AI and automation?',
        answer:
          'Tidy accounts, permissions, and data are what make automation possible. Once we know your systems, we can see which manual jobs are worth automating and which are not. Some routine IT tasks, such as onboarding a new starter, can be automated too.',
      },
      {
        question: 'What does it cost?',
        answer:
          'It depends on the size of your team and what you want covered. Either way, you get a price in writing before anything starts.',
      },
    ],
    related: ['copilot-oversharing-checklist', 'one-page-ai-usage-policy'],
    cta: {
      title: ['Tell us what is', 'getting in the way.'],
      description:
        'A messy tenant, a migration you keep putting off, or nobody looking after IT at all. Say where things stand and we will tell you what we would do first.',
    },
  },
  {
    slug: 'crm-support',
    name: 'CRM support',
    eyebrow: 'CRM support',
    title: ['CRM support for a system', 'your team wants to use.'],
    lead: 'Most CRM problems are data and process problems. We fix those first, then automate the follow-up work so the pipeline stays current without anyone chasing it. Our Salesforce work runs from day-to-day administration to full migrations, and we work with other major platforms too.',
    metaTitle: 'CRM support and administration, Melbourne',
    metaDescription:
      'CRM support for Australian businesses: Salesforce administration, data clean-up and migration, integrations, and pipeline automation from a Melbourne team.',
    interest: 'CRM support',
    statement: [
      'A CRM is only as good as the data in it.',
      'When records are duplicated, stages mean different things to different people, and updates depend on memory, nobody trusts the reports. We fix the data and the process, then automate the upkeep.',
    ],
    groups: [
      {
        heading: 'Administration and clean-up',
        intro: 'The ongoing care that keeps a CRM matching how you sell.',
        items: [
          {
            icon: 'UserCheck',
            title: 'Day-to-day administration',
            description: 'Users, fields, layouts, and permissions kept in order as the team and the process change.',
          },
          {
            icon: 'Database',
            title: 'Data clean-up',
            description: 'Duplicates merged, stages redefined, and required fields that mean something.',
          },
          {
            icon: 'Gauge',
            title: 'Dashboards and health checks',
            description: 'Reports your team trusts, and a regular check that the data still supports them.',
          },
        ],
      },
      {
        heading: 'Projects',
        intro: 'One-off jobs with a scope agreed in writing.',
        items: [
          {
            icon: 'Wrench',
            title: 'Implementation and configuration',
            description: 'A new CRM set up around your sales process, not the other way round.',
          },
          {
            icon: 'ArrowRightLeft',
            title: 'Data migration',
            description: 'Moving from spreadsheets or another CRM, with the history intact.',
          },
          {
            icon: 'Plug',
            title: 'Integrations',
            description: 'Email, phone, and accounting connected, so details are entered once.',
          },
        ],
      },
      {
        heading: 'Automation and AI',
        intro:
          'Once the data is sound, the upkeep can run itself. Anything that reaches a customer still waits for a person.',
        items: [
          {
            icon: 'Workflow',
            title: 'Pipeline automation',
            description: 'Follow-ups, reminders, and stage changes that happen without anyone chasing them.',
          },
          {
            icon: 'Bot',
            title: 'AI lead scoring and call notes',
            description: 'Leads ranked, calls summarised, and next steps drafted for a person to approve.',
          },
          {
            icon: 'GraduationCap',
            title: 'Training',
            description: 'Short, practical sessions so the team uses what was built.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which CRMs do you work with?',
        answer:
          'Most of our CRM work is in Salesforce, from day-to-day administration to full migrations. We also work with other major platforms. Tell us what you run and we will say plainly whether we are the right fit.',
      },
      {
        question: 'Our CRM is a mess. Where do you start?',
        answer:
          'With the data and the process, not with new features. We agree what each stage means, clean up duplicates, and remove fields nobody uses. Automation comes after that, because automating a mess gives you a faster mess.',
      },
      {
        question: 'Can you add AI to our CRM?',
        answer:
          'Yes, where it helps: scoring leads, summarising calls, and drafting follow-ups. A person approves anything that goes to a customer, and the AI sees only the records it needs.',
      },
      {
        question: 'Do we need a new CRM?',
        answer:
          'Usually not. Most problems come from how the system is set up and used, and those can be fixed in place. If a move is the right answer, we will say so and plan the migration.',
      },
      {
        question: 'How does this connect to your AI security work?',
        answer:
          'A CRM holds customer data, so any AI or automation attached to it gets the same review as everything else we build: least access, approval for anything sent to a customer, and a log of what it did.',
      },
    ],
    related: ['what-to-automate-first', 'automation-payback'],
    cta: {
      title: ['Tell us what your CRM', 'is not doing for you.'],
      description:
        'Bad data, a pipeline nobody trusts, or follow-ups that depend on memory. Say what is wrong and we will tell you what we would fix first.',
    },
  },
  {
    slug: 'cyber-security',
    name: 'Cyber security',
    eyebrow: 'Cyber security',
    title: ['Cyber security you can prove,', 'not just claim.'],
    lead: 'Hands-on engineering to harden and monitor your environment, and the governance to show customers, insurers, and auditors that it works. From a practising security engineer, not a reseller.',
    metaTitle: 'Cyber security and governance, Melbourne',
    metaDescription:
      'Security engineering and governance for Australian businesses: Microsoft 365 hardening, detection, Essential Eight and ASD Essentials, ISO 27001 readiness.',
    interest: 'Cyber security',
    statement: [
      'Most small businesses do not need more security products.',
      'They need the ones they already own configured properly, someone watching, and evidence they can hand to whoever asks.',
    ],
    groups: [
      { heading: track('technical').heading, intro: track('technical').intro, items: track('technical').items },
      { heading: track('governance').heading, intro: track('governance').intro, items: track('governance').items },
    ],
    faqs: [
      {
        question: 'Is the Essential Eight still worth working on?',
        answer:
          'ASD is replacing the Essential Eight with its Essentials series, and the Essential Eight stays in place during the changeover. We assess against the Essential Eight today and map the result to the Essentials, so the work you do now is not wasted.',
      },
      {
        question: 'We are a small business. Where should we start?',
        answer:
          'Usually with identity and email, because that is where most incidents begin: multi-factor authentication on every account, admin rights cut back, and Microsoft 365 or Google Workspace configured to a secure baseline. After that, backups you have tested and a short plan for what to do when something goes wrong.',
      },
      {
        question: 'Can you work alongside our existing IT provider?',
        answer:
          'Yes. Many clients keep their IT provider for day-to-day support and bring us in for the security design, the assessment, or the governance work. We write findings so your provider can act on them.',
      },
      {
        question: 'Do we need ISO 27001?',
        answer:
          'Only if a customer, tender, or regulator asks for it, or you sell to organisations that expect it. It is a real commitment. If nobody is asking yet, a smaller set of well-run controls and clear evidence often answers the same questions for far less effort. We will tell you which applies.',
      },
      {
        question: 'What do we get at the end of an assessment?',
        answer:
          'A written report in plain language: what we found, how serious each finding is, what to fix first, and roughly what each fix involves. You own it, and you can act on it with us, with your IT provider, or yourselves.',
      },
    ],
    showcase: 'security-samples',
    related: ['copilot-oversharing-checklist', 'one-page-ai-usage-policy'],
    cta: {
      title: ['Tell us what you need', 'to prove.'],
      description:
        'A customer questionnaire, an insurer’s form, an audit, or a nagging feeling. Say what prompted this and we will tell you the shortest path.',
    },
  },
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
