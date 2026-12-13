/** Deep-research post sections & FAQs: Private Offline AI (4GB-12GB RAM) vs Cloud AI APIs. */
import { nanCAiExhibits } from "@/lib/blog-exhibits-nan-c-ai";
import type { BlogFaq, BlogSection } from "@/lib/blog-data";

export const nanCAiFaqs: readonly BlogFaq[] = [
  {
    question: "Can offline local AI run on a normal 4GB to 12GB RAM transport-office computer?",
    answer:
      "Yes. ZAFTYS's NAN-C local small-LLM baseline is engineered to run on everyday 4GB-12GB RAM office hardware for structured dispatch prep and local document workflows without requiring expensive cloud GPUs.",
  },
  {
    question: "Are there any AI token limits on $0 Solo ZAFTYS TMS?",
    answer:
      "No. Local NAN-C AI is unlimited and free forever inside $0 Solo Domestic and International EXIM TMS (no BYOK, 0 cloud AI credits), and core dispatch, LR/EXIM printing, trip ledgers, and ePOD remain 100% operational. Team ($79/$179/mo) and Enterprise ($399/$649/mo) unlock monthly Managed Cloud AI credits and Bring Your Own Key (BYOK).",
  },
  {
    question: "Why should Indian transporters avoid uploading rate cards to public cloud AI?",
    answer:
      "Freight rate cards, party GSTINs, and broker margins are a transport agency's core trade secret. Local-first processing keeps commercial pricing data inside your own office machine.",
  },
  {
    question: "How can I test ZAFTYS's zero-upload local approach right now?",
    answer:
      "All 14 tools in /free-tools (including the LR / Bilty PDF Maker and Trip Profit Calculator) run 100% locally in your browser with zero login and zero server upload.",
  },
];

export const nanCAiSections: readonly BlogSection[] = [
  {
    heading: "Why cloud-only AI fails at Indian transport nagars & weighbridges",
    paragraphs: [
      "Most 'AI for logistics' pitches assume continuous fiber internet, unlimited SaaS budgets, and shippers happy to stream their confidential customer rate cards to external servers. Walk into a real Indian Transport Nagar or a remote factory weighbridge and all three assumptions break: 4G drops mid-shift, per-token OCR bills spike in peak season, and no agency wants its party freight margins sitting on third-party AI logs.",
      "That is why ZAFTYS built **NAN-C** ([/nan-c](/nan-c)) around a local-first architecture: an unlimited free local running small-LLM on everyday **4GB-12GB RAM** hardware inside $0 Solo Domestic & EXIM TMS, paired with **Managed Cloud AI Credits** and **BYOK (Bring Your Own Key)** on Team ($79/$179/mo) and Enterprise.",
    ],
    exhibits: nanCAiExhibits["Why cloud-only AI fails at Indian transport nagars & weighbridges"],
  },
  {
    heading: "Four everyday transport office workflows powered by local AI",
    paragraphs: [
      "Instead of generic chatbots, practical trucking AI solves four repetitive bottlenecks: parsing WhatsApp indents into trip drafts, reading LR/POD scans, supporting bilingual Hindi/English voice on [TranZfort](/network/tranzfort), and flagging unbilled detention.",
    ],
    exhibits: nanCAiExhibits["Four everyday transport office workflows powered by local AI"],
  },
  {
    heading: "Pricing Fairness Guarantee & BYOK: zero forced AI lock-in",
    paragraphs: [
      "Software should never hold daily dispatch hostage to an AI credit meter. Inside [ZAFTYS TMS](/zaftys-tms) ([/pricing](/pricing)), core LR generation, dual-ledger accounting, and ePOD workflows stay **100% usable at ₹0 AI spend** - and teams that want heavy cloud reasoning can bring their own API key with zero markup.",
    ],
  },
  {
    heading: "Local-first proof today: 14 zero-upload browser tools",
    paragraphs: [
      "You do not have to take local-first privacy on faith. Try our [Free Online LR / Bilty PDF Maker](/free-tools/lr-bilty-generator), [Trip Profit Calculator](/free-tools/trip-profit-calculator), or any of the 14 India & Global EXIM tools in [/free-tools](/free-tools) - every calculation and PDF export happens strictly inside your browser.",
    ],
    exhibits: nanCAiExhibits["Local-first proof today: 14 zero-upload browser tools"],
  },
];
