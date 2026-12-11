/**
 * The Eternity Registry — single source of truth for every editable string on the site.
 * Public site content defaults. Editing controls are intentionally not exposed in the public build.
 */

export type Block = { h?: string; p: string };

export type Content = {
  org: { name: string; short: string; tagline: string; domain: string };
  links: { payment: string; telegram: string; email: string; briefing: string; briefingMinAmount: number; wallets: { usdtTrc20: string; usdtErc20: string; btc: string; eth: string } };
  hero: {
    eyebrow: string;
    title1: string;
    title2: string;
    subtitle: string;
    cta: string;
    secondary: string;
    status: string[];
  };
  mission: { code: string; title: string; note: string; lead: string; paragraphs: string[]; figure: string };
  benefits: { title: string; text: string }[];
  roadmap: { code: string; title: string; note: string; intro: string };
  phases: { id: string; window: string; title: string; text: string }[];
  tiers: {
    code: string;
    title: string;
    note: string;
    intro: string;
    early: { name: string; desc: string; bullets: string[]; cta: string; hint: string };
    vip: { name: string; desc: string; cta: string; note: string };
  };
  faq: { code: string; title: string; note: string; items: { q: string; a: string }[] };
  footer: { disclaimer: string; rights: string };
  legal: { terms: Block[]; privacy: Block[]; refunds: Block[] };
};

export const defaultContent: Content = {
  org: {
    name: "THE ETERNITY REGISTRY",
    short: "ETERNITY REGISTRY",
    tagline: "Independent · Open R&D Initiative",
    domain: "GLOBAL ACCESS",
  },
  links: {
    payment: "#",
    telegram: "",
    email: "",
    briefing: "",
    briefingMinAmount: 1000,
    wallets: { usdtTrc20: "", usdtErc20: "", btc: "", eth: "" },
  },
  hero: {
    eyebrow: "Independent · Open R&D Initiative · Est. 2026",
    title1: "The biology of aging,",
    title2: "translated into time.",
    subtitle:
      "The $1 Risk vs. Infinite Reward. Join the Sovereign Blueprint.",
    cta: "Unlock Manifesto & Early Access",
    secondary: "View research roadmap",
    status: ["PHASE 01: ACTIVE • OPEN R&D INITIATIVE • GLOBAL ACCESS"],
  },
  mission: {
    code: "01 / Mission",
    title: "Our Mission",
    note: "Independent • Open R&D Initiative",
    lead:
      "We are building a long-horizon, openly reported research program around one question: how much healthy life can a person actually have?",
    paragraphs: [
      "Aging is not a single failure. It is a coordinated drift — in cellular repair, metabolic signalling, protein quality control and immune surveillance — that accumulates for decades before it is ever diagnosed. We treat it as an engineering problem with a biological substrate.",
      "The initiative is designed to map research questions across these mechanisms and make its methods, assumptions and findings transparent as work progresses. We do not sell miracles; we distinguish established evidence from hypotheses and publish limitations alongside results.",
      "This page is the public starting point for the initiative. Its scope, methods and deliverables will be updated as the research framework develops.",
      "If you believe the most important dataset of this century is the one describing how we age, you are already part of the intended audience. Choose an access level below, or simply follow the work.",
    ],
    figure: "Research visualization · cellular network structure",
  },
  benefits: [
    {
      title: "Early Access",
      text: "First access to research notes, pre-publication drafts and program updates before they are released publicly.",
    },
    {
      title: "Research Updates",
      text: "A regular, honest cadence of laboratory and field updates — including results that did not replicate.",
    },
    {
      title: "Founding Community",
      text: "A growing circle of early participants and patrons contributing feedback as the research agenda develops.",
    },
  ],
  roadmap: {
    code: "02 / Roadmap",
    title: "Research Roadmap",
    note: "Three phases · public deliverables",
    intro:
      "Three phases, each with a public deliverable. Dates are targets rather than promises — we publish slippage as readily as progress.",
  },
  phases: [
    {
      id: "Phase 01",
      window: "2026 Q4 – 2027 Q1",
      title: "Foundation",
      text: "Independent computational forecasting & cross-species genomic mapping framework. Initial research questions, methods, data governance and a transparent evidence base.",
    },
    {
      id: "Phase 02",
      window: "2027 Q2 – Q4",
      title: "Development",
      text: "Development of the research direction, formation of academic and industrial partnerships, and publication of interim results for external review.",
    },
    {
      id: "Phase 03",
      window: "2028+",
      title: "Expansion",
      text: "Expansion of the project: new research initiatives across additional biological pathways and growth of the international participant community.",
    },
  ],
  tiers: {
    code: "03 / Access",
    title: "Choose Your Access Level",
    note: "Two levels · one-time contribution",
    intro: "Two ways to participate. Both fund research directly; neither purchases a health outcome.",
    early: {
      name: "Early Access",
      desc: "Choose a contribution amount from $1. Your participation is recorded in the project registry, with access terms described transparently at checkout.",
      bullets: [
        "Permanent slot in the offline Eternity Registry database",
        "Transferable Legacy Clause for your heirs",
        "Lifetime priority access to our computational protocols & technology releases",
      ],
      cta: "Continue with Card",
      hint: "One-time contribution · minimum $1 · checkout subject to configured payment gateway.",
    },
    vip: {
      name: "Founding Patron & Angel Briefing",
      desc: "Direct 1-on-1 briefing on our 5-year computational modeling timeline & unpublished simulation data.",
      cta: "Request Private Briefing",
      note: "Minimum level of participation: $1,000+",
    },
  },
  faq: {
    code: "04 / FAQ",
    title: "Frequently Asked Questions",
    note: "Editable · four entries",
    items: [
      {
        q: "What exactly do I receive with Early Access?",
        a: "You immediately receive the downloadable PDF edition of our Manifesto, your official Founding Backer certificate, a permanent slot in the offline Eternity Registry database, activation of the transferable Legacy Clause for your heirs, and lifetime priority access to our computational protocols and future technology releases on par with our core team. It is a one-time contribution and is never renewed automatically.",
      },
      {
        q: "Is this a contribution, a subscription, or a payment for services?",
        a: "It is a one-time contribution, not a subscription and not a purchase of services. Contributions fund ongoing research and grant access to non-public material. No health outcome, treatment or medical advice is offered or implied in exchange for any access level.",
      },
      {
        q: "Can I change my access level later?",
        a: "Yes. Early-access participants can move to the Founding Patron level at any time by contacting us, and the difference in contribution is applied to the new level.",
      },
      {
        q: "How are my data and payment handled?",
        a: "Payments are processed by an external payment gateway; The Eternity Registry never stores card details. Personal data is used only to deliver access and research updates, in accordance with our Privacy Policy.",
      },
    ],
  },
  footer: {
    disclaimer:
      "The Eternity Registry publishes research and educational material. Nothing on this site constitutes medical advice, diagnosis or treatment, and no result described here is guaranteed. Contributions fund research and access to non-public material only.",
    rights: "© 2026 The Eternity Registry. All rights reserved.",
  },
  legal: {
    terms: [
      {
        h: "1. Acceptance of Terms",
        p: "By accessing this website (the “Site”) or participating in any The Eternity Registry program, you agree to be bound by these Terms of Service. If you do not agree to them, please do not use the Site or any access level described on it.",
      },
      {
        h: "2. Description of Service",
        p: "The Eternity Registry publishes research, educational material and non-public briefings relating to the biology of aging. The Site provides information about our mission, research roadmap and access levels. Nothing offered through the Site is a medical service, diagnosis, treatment or clinical recommendation.",
      },
      {
        h: "3. Access Levels",
        p: "Early Access and Founding Patron levels grant access to non-public material, updates and community channels as described at the time of confirmation. Access is personal, non-transferable and valid for the period stated in the confirmation e-mail.",
      },
      {
        h: "4. Contributions and Payments",
        p: "Contributions are processed by an external payment gateway. By submitting a payment you confirm that you are authorised to use the selected payment method and that the information you provide is accurate. Prices are stated in United States dollars unless otherwise indicated.",
      },
      {
        h: "5. Intellectual Property",
        p: "All content on the Site, including texts, graphics, research notes and trademarks, belongs to The Eternity Registry or its licensors. You may view and print material for personal, non-commercial use. Redistribution or republication requires prior written consent.",
      },
      {
        h: "6. Acceptable Use",
        p: "You agree not to misuse the Site, to attempt unauthorised access, to extract content at scale, or to use the material to provide medical advice or commercial health services without permission.",
      },
      {
        h: "7. Disclaimers",
        p: "The Site and all research material are provided “as is”, without warranties of any kind. We do not warrant that content is complete, current or free of error, or that access will be uninterrupted or error-free.",
      },
      {
        h: "8. Limitation of Liability",
        p: "To the maximum extent permitted by law, The Eternity Registry shall not be liable for any indirect, incidental or consequential damages arising from use of the Site or from participation in any program.",
      },
      {
        h: "9. Governing Law",
        p: "These Terms are governed by the laws applicable at the registered seat of The Eternity Registry, without regard to conflict-of-law rules. The courts at that seat shall have exclusive jurisdiction.",
      },
      {
        h: "10. Changes and Contact",
        p: "We may update these Terms from time to time; the latest version is always published on this page. Questions regarding these Terms may be sent to the contact channel provided at checkout.",
      },
    ],
    privacy: [
      {
        h: "1. Information We Collect",
        p: "We collect information you provide directly — your e-mail address, access level and any message you send us — and technical data such as browser type, device and approximate location derived from standard server logs.",
      },
      {
        h: "2. How We Use Information",
        p: "We use your information to deliver access to non-public material, to send research updates you have requested, to respond to enquiries and to maintain the security and performance of the Site.",
      },
      {
        h: "3. Payments",
        p: "Payments are handled by an external payment gateway. We receive confirmation of the transaction and the amount only; we do not collect, store or process card numbers or bank credentials on our own systems.",
      },
      {
        h: "4. Cookies",
        p: "The Site uses only essential cookies required for basic operation and, where enabled, anonymous analytics that do not identify you personally. You may disable cookies in your browser at any time.",
      },
      {
        h: "5. Sharing of Data",
        p: "We do not sell personal data. We share it only with service providers who process it on our behalf under contract, or where disclosure is required by applicable law.",
      },
      {
        h: "6. Retention",
        p: "We keep personal data for as long as your access remains active or as long as necessary to comply with legal obligations, after which it is deleted or anonymised.",
      },
      {
        h: "7. Your Rights",
        p: "You may request access to, correction of or deletion of your personal data at any time by writing to the contact channel provided at checkout. We respond within the period required by applicable data-protection law.",
      },
      {
        h: "8. Security and Changes",
        p: "We apply appropriate technical and organisational measures to protect your data. We may update this policy from time to time; the latest version is always published on this page.",
      },
      {
        h: "9. Contact",
        p: "Data-protection enquiries: the contact channel provided at checkout.",
      },
    ],
    refunds: [
      {
        h: "1. Delivery of Digital Access",
        p: "Access is digital and is delivered immediately upon successful confirmation of your contribution: the manifesto, research digest and confirmation e-mail are made available to the e-mail address used at checkout.",
      },
      {
        h: "2. Refund Window",
        p: "Early-access contributions may be requested for a full refund within 14 calendar days of confirmation, provided that non-public material has not been substantially downloaded or shared.",
      },
      {
        h: "3. How to Request a Refund",
        p: "Send your request to the contact channel provided at checkout from the e-mail address used at checkout, stating the amount and date of the contribution. We acknowledge every request within two business days.",
      },
      {
        h: "4. Non-refundable Items",
        p: "Contributions already applied to a completed private briefing, and amounts contributed in excess of a stated access level without prior agreement, are non-refundable to the extent permitted by law.",
      },
      {
        h: "5. Patron Briefings",
        p: "Founding Patron briefings may be rescheduled without charge with at least 48 hours' notice. Cancellations made later than that may be refunded at our discretion, less any costs already incurred.",
      },
      {
        h: "6. Processing Times",
        p: "Approved refunds are returned to the original payment method within 5–10 business days. Processing times depend on your bank or card issuer and may vary by country.",
      },
      {
        h: "7. Currency and Contact",
        p: "All amounts are processed in United States dollars; any currency conversion costs are borne by the payer. Refund questions: the contact channel provided at checkout.",
      },
    ],
  },
};

const KEY = "eternity-registry.content.v1";

export function loadContent(): Content {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultContent;
    const parsed = JSON.parse(raw) as Content;
    if (!parsed || typeof parsed !== "object" || !parsed.org) return defaultContent;
    return {
      ...defaultContent,
      ...parsed,
      links: {
        ...defaultContent.links,
        ...parsed.links,
        wallets: { ...defaultContent.links.wallets, ...(parsed.links?.wallets || {}) },
      },
    };
  } catch {
    return defaultContent;
  }
}

export function saveContent(c: Content) {
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    /* storage unavailable — session-only editing */
  }
}

export function clearContent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

export function getPath(obj: unknown, path: string): string {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur == null) return "";
    cur = (cur as Record<string, unknown>)[p];
  }
  return typeof cur === "string" ? cur : "";
}

export function setPath<T>(obj: T, path: string, value: string): T {
  const parts = path.split(".");
  const root: unknown = Array.isArray(obj) ? [...obj] : { ...(obj as object) };
  let cur = root as Record<string, unknown>;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    const next = cur[k];
    cur[k] = Array.isArray(next) ? [...next] : { ...(next as object) };
    cur = cur[k] as Record<string, unknown>;
  }
  cur[parts[parts.length - 1]] = value;
  return root as T;
}
