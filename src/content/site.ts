/**
 * Single source of truth for Exopy's company and product copy.
 *
 * Integrity rule: only facts confirmed by Exopy go here as plain copy.
 * Anything still unknown is a `needed` entry, which renders as a visible
 * "Content needed" block on the page. Replace those with real facts, then delete them.
 */

export const site = {
  name: 'Exopy',
  legalName: 'Exopy', // TODO: confirm registered company name
  description:
    'Exopy builds AI engines that answer from an organization’s own knowledge. RAG Engine and Slack Engine are in development.',
  // TODO: replace with the real inbox. `.example` addresses do not receive mail.
  email: 'hello@exopy.example',
  // TODO: add real profile URLs. Empty entries are not rendered.
  social: [] as { label: string; href: string }[],
  year: new Date().getFullYear(),
};

export const nav = {
  products: [
    {
      href: '/products/rag-engine',
      name: 'RAG Engine',
      note: 'Answers from your documents, with the source',
      flagship: true,
    },
    {
      href: '/products/slack-engine',
      name: 'Slack Engine',
      note: 'An AI agent that works inside Slack',
      flagship: false,
    },
  ],
  main: [
    { href: '/solutions', label: 'Solutions' },
    { href: '/about', label: 'About' },
    { href: '/insights', label: 'Insights' },
    { href: '/careers', label: 'Careers' },
  ],
};

export type Product = {
  slug: 'rag-engine' | 'slack-engine';
  name: string;
  href: string;
  status: string;
  oneLine: string;
  summary: string;
  where: string | null; // null = not confirmed yet
  worksFrom: string;
};

export const products: Record<Product['slug'], Product> = {
  'rag-engine': {
    slug: 'rag-engine',
    name: 'RAG Engine',
    href: '/products/rag-engine',
    status: 'In development',
    oneLine: 'Ask a question. Get an answer from your own documents, with the source attached.',
    summary:
      'RAG Engine uses retrieval-augmented generation: it finds the passages in your organization’s documents that relate to a question, writes an answer from them and shows which document the answer came from.',
    where: null,
    worksFrom: 'Your organization’s documents',
  },
  'slack-engine': {
    slug: 'slack-engine',
    name: 'Slack Engine',
    href: '/products/slack-engine',
    status: 'In development',
    oneLine: 'An AI agent that answers, summarizes and routes requests inside your Slack workspace.',
    summary:
      'Slack Engine works inside Slack. It answers from your organization’s knowledge, turns messages into tickets and tasks, summarizes threads and channels, and sends requests through approval workflows.',
    where: 'Slack channels and threads',
    worksFrom: 'The same knowledge bases as RAG Engine',
  },
};

/** The four documented Slack Engine capabilities. Nothing else is confirmed. */
export const slackCapabilities = [
  {
    title: 'Answers from your knowledge',
    body: 'Mention it in a channel and it answers from the same knowledge bases RAG Engine uses.',
  },
  {
    title: 'Messages into tickets and tasks',
    body: 'A request written in chat becomes a ticket or a task, so it gets tracked and followed up.',
  },
  {
    title: 'Thread and channel summaries',
    body: 'A long thread or a busy channel, summed up for whoever joins late.',
  },
  {
    title: 'Requests through approvals',
    body: 'A request that needs sign-off goes through an approval workflow, to the person who signs it off.',
  },
];

/** Content Exopy still needs to supply, shown as visible blocks where it belongs. */
export const needed = {
  ragCapabilities:
    'Confirmed RAG Engine capabilities beyond sourced answers: supported file types and data sources, how documents are added and updated, languages, deployment options and access controls.',
  ragWhere: 'Where people use RAG Engine (web app, API, embedded widget, other).',
  slackDetails:
    'Which ticketing and task tools Slack Engine connects to, how it is installed in a workspace, and which permissions it asks for.',
  history: 'When and where Exopy was founded, and the milestones so far.',
  team: 'Founders and team members you want to introduce: names, roles, short bios and photographs.',
  careersCulture: 'How the team works day to day: location or remote policy, team size, benefits.',
};

export const useCases = [
  {
    id: 'policy-questions',
    product: 'rag-engine' as const,
    title: 'Policy and handbook questions',
    problem:
      'The answer is written down somewhere: in a handbook, a policy PDF or a wiki page. Finding it takes longer than asking a colleague, so the same questions reach the same people every week.',
    approach:
      'Staff ask RAG Engine in plain language. It answers from the policy documents and names the document it used.',
    value: 'Fewer repeat questions for HR, finance and operations, and answers people can check.',
  },
  {
    id: 'onboarding',
    product: 'rag-engine' as const,
    title: 'Onboarding new staff',
    problem:
      'New starters do not yet know where anything lives, or which of three similar documents is the current one.',
    approach:
      'They ask RAG Engine, and each answer shows the source so they learn where things are kept.',
    value: 'New people find their own answers sooner, with less hand-holding from their team.',
  },
  {
    id: 'support-teams',
    product: 'rag-engine' as const,
    title: 'Support and service teams',
    problem:
      'Support staff answer from product documentation, internal guides and past decisions spread over many files.',
    approach:
      'RAG Engine retrieves the passages that relate to a customer’s question and drafts an answer with its sources, for the agent to check.',
    value: 'Consistent answers grounded in your own documentation, with the source one click away.',
  },
  {
    id: 'answers-in-slack',
    product: 'slack-engine' as const,
    title: 'Answers in the channel',
    problem:
      'Questions get asked in Slack because that is where people already are, and the same few experts answer them.',
    approach:
      'Slack Engine is mentioned in the channel and answers from the organization’s knowledge bases, in the thread.',
    value: 'Experts get their time back and the answer stays in the thread for the next person.',
  },
  {
    id: 'summaries',
    product: 'slack-engine' as const,
    title: 'Catching up on threads',
    problem:
      'Decisions get made in long threads. Anyone who missed them has to scroll back and piece it together.',
    approach: 'Slack Engine summarizes a thread or a channel on request.',
    value: 'People who join late catch up without reading every message.',
  },
  {
    id: 'requests',
    product: 'slack-engine' as const,
    title: 'Requests, tickets and approvals',
    problem:
      'Requests arrive as chat messages. Some need a ticket, some need a manager’s sign-off, and many get lost.',
    approach:
      'Slack Engine turns the message into a ticket or task, and sends requests that need sign-off through an approval workflow.',
    value: 'Requests are tracked, and approvals happen where everyone can see them.',
  },
];

export const principles = [
  {
    title: 'Show the source',
    body: 'An answer you cannot check is a guess. RAG Engine shows the document each answer came from.',
  },
  {
    title: 'Work where people already work',
    body: 'A new tool is one more tab. Slack Engine goes to the channel instead of asking people to come to it.',
  },
  {
    title: 'One knowledge base, more than one engine',
    body: 'Both engines draw on the same knowledge bases, so what you set up once serves both.',
  },
  {
    title: 'Plain about status',
    body: 'Both products are in development. We say so, and we only describe what we have built or committed to building.',
  },
];

export const inquiryTypes = [
  { value: 'rag-engine', label: 'RAG Engine' },
  { value: 'slack-engine', label: 'Slack Engine' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'careers', label: 'Careers' },
  { value: 'press', label: 'Press' },
  { value: 'other', label: 'Something else' },
];
