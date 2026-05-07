import {
  Bot,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  FileText,
  Layers,
  LucideIcon,
  MailCheck,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

type CoordinatorTrack = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type AutomationTask = {
  title: string;
  note: string;
  icon: LucideIcon;
};

type WritingHighlight = {
  title: string;
  excerpt: string;
  linkLabel: string;
};

export const navItems = [
  { label: "Platform", href: "#platform" },
  { label: "Systems", href: "#systems" },
  { label: "Writing", href: "#writing" },
  { label: "Careers", href: "#careers" },
];

export const heroStats = [
  { value: "28", label: "active workflows" },
  { value: "11", label: "operating domains" },
  { value: "99.3%", label: "task continuity" },
];

export const coordinatorTracks: CoordinatorTrack[] = [
  {
    title: "Revenue operations",
    description: "Pipeline health, account movement, and contract visibility in one flow.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Execution operations",
    description: "Delivery progress, blockers, and owner signals across every initiative.",
    icon: Workflow,
  },
  {
    title: "Support operations",
    description: "Ticket trend shifts, customer sentiment, and escalation readiness.",
    icon: MessageSquareText,
  },
  {
    title: "Governance operations",
    description: "Permissions, compliance checks, and decision traceability by default.",
    icon: ShieldCheck,
  },
];

export const automationTasks: AutomationTask[] = [
  {
    title: "Prioritize leadership updates",
    note: "Summaries arrive with urgency score and owner recommendation.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Draft stakeholder responses",
    note: "Context-aware drafts reference recent customer and product movement.",
    icon: FileText,
  },
  {
    title: "Trigger follow-up workflows",
    note: "Agents route actions into work queues and keep status synchronized.",
    icon: Bot,
  },
  {
    title: "Audit critical decisions",
    note: "Decision logs include source evidence and confidence notes.",
    icon: MailCheck,
  },
];

export const writingHighlights: WritingHighlight[] = [
  {
    title: "Designing businesses that run with us, not around us",
    excerpt:
      "Why resilient operations need human taste, machine speed, and explicit handoff points.",
    linkLabel: "Read essay",
  },
  {
    title: "Coordination is the product",
    excerpt:
      "A practical pattern for turning isolated AI wins into a unified operating system.",
    linkLabel: "Read brief",
  },
  {
    title: "Interface principles for agentic teams",
    excerpt:
      "The visual and interaction rules we use when software starts acting on intent.",
    linkLabel: "Read notes",
  },
];

export const footerLinks = [
  { label: "Home", href: "#hero" },
  { label: "Platform", href: "#platform" },
  { label: "Writing", href: "#writing" },
  { label: "Careers", href: "#careers" },
  { label: "Privacy", href: "#privacy" },
];

export const careersIntro =
  "We are building systems for teams that operate with clarity under pressure. If this is your craft, let's talk.";

export const systemsPillars = [
  "Signal orchestration across product, revenue, and support",
  "Natural-language workflows with structured approvals",
  "Persistent context shared by humans and agents",
  "Traceable actions and controlled autonomy",
];

export const visualMotif = {
  orbit: "Agent mesh",
  center: "Himalayaz coordinator",
  frame: "Operating context",
  accent: "Action gradient",
};

export const productCallout = {
  eyebrow: "Himalayaz Studio",
  title: "Automate operating rituals with natural language.",
  description:
    "From planning updates to follow-through loops, Himalayaz Studio translates intent into coordinated execution without fragmenting context.",
  cta: "Request Access",
};

export const visionCopy = {
  lead:
    "We imagine a future where launching a serious company no longer requires an oversized operations team on day one.",
  headline:
    "Ambitious builders should be able to shape companies with ideas, judgment, and a dependable operating partner.",
};

export const heroCopy = {
  lead: "Himalayaz builds software for businesses that move with intelligence.",
  headline: "The operating layer for agentic teams in the real world.",
  support:
    "We combine human judgment with orchestrated automation so strategy, execution, and follow-through stay in one system.",
};

export const sectionIcons = {
  sparkle: Sparkles,
  layers: Layers,
};
