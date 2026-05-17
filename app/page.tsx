import Nav from "@/components/Nav";
import SystemCard from "@/components/SystemCard";

const logs = [
  "[SYSTEM] Initializing agent runtime...",
  "[AGENT] Context memory loaded — LangGraph active.",
  "[RAG] Vector store connected — retrieval ready.",
  "[BUILD] 1 shipped // 4 systems in development.",
  "[STATUS] Available for select client projects.",
];

const systems = [
  {
    id: "01",
    name: "Client AI Infrastructure",
    type: "ENTERPRISE",
    description:
      "Enterprise-grade AI workflow system built during client engagement.",
    status: "CLASSIFIED",
    classified: true,
  },
  {
    id: "02",
    name: "Process Automation Suite",
    type: "ENTERPRISE",
    description:
      "Multi-pipeline process orchestration for operational efficiency.",
    status: "CLASSIFIED",
    classified: true,
  },
  {
    id: "03",
    name: "Outreach Intelligence Engine",
    type: "SAAS",
    description:
      "Multi-agent outreach personalization system with context-aware messaging and LLM-driven targeting at scale.",
    status: "IN DEVELOPMENT",
    classified: false,
    problem:
      "Sales and marketing outreach at scale defaults to generic, one-size-fits-all messaging. Teams blast thousands of contacts with the same copy and wonder why reply rates are sub-1%.",
    approach:
      "A three-stage agent pipeline: a research agent gathers live context on each prospect (company, role, recent signals), a personalization agent uses that context to craft a tailored message, and a review agent scores quality before delivery. Orchestrated with LangGraph, triggered via n8n webhooks.",
    tech: ["LangGraph", "LangChain", "n8n", "OpenAI", "FastAPI", "Python"],
  },
  {
    id: "04",
    name: "E-Commerce Operations AI",
    type: "SAAS",
    description:
      "AI-powered operations layer for e-commerce — inventory intelligence, customer insights, and workflow automation.",
    status: "IN DEVELOPMENT",
    classified: false,
    problem:
      "E-commerce teams spend hours manually tracking inventory gaps, analysing customer behaviour, and stitching together data from five different tools — by which point the insight is already stale.",
    approach:
      "An AI operations layer that sits on top of existing store data (Shopify, Postgres), runs continuous monitoring agents, surfaces anomalies proactively, and answers operational questions in natural language via a retrieval layer.",
    tech: ["LangChain", "FastAPI", "Supabase", "PostgreSQL", "Next.js", "OpenAI", "Python"],
  },
  {
    id: "05",
    name: "Smart Notes System",
    type: "PRODUCT",
    description:
      "Audio → structured action items. LLM pipeline converts meetings and voice memos into tasks, summaries, and decisions.",
    status: "IN DEVELOPMENT",
    classified: false,
    problem:
      "Voice memos and meeting recordings are a black hole — people listen back (if ever) and manually extract takeaways. The signal is there; the extraction pipeline isn't.",
    approach:
      "Audio transcription via Whisper → structured LLM extraction that outputs categorised action items, decisions, open questions, and a concise summary. Delivered as a lightweight web app with a drop-and-process UI.",
    tech: ["OpenAI Whisper", "LangChain", "FastAPI", "Next.js", "Supabase", "Python"],
  },
  {
    id: "07",
    name: "AnavaSilks",
    type: "E-COMMERCE",
    description:
      "Full-stack luxury silk saree storefront with admin console, Supabase auth, Prisma ORM, and CMS-driven content management.",
    status: "SHIPPED",
    classified: false,
    problem:
      "Boutique luxury brands need a production-grade storefront that feels premium end-to-end — not a template. Managing catalog, orders, content, and customer data from a single admin surface without stitching together five separate tools.",
    approach:
      "Built a complete e-commerce platform with server-rendered marketing pages and client islands for cart, checkout, and wishlist. Admin console covers orders, inventory, categories, customers, reviews, and a content studio that controls hero carousels, collection highlights, and nav promos via DB-backed brand kit. Supabase auth with JWT admin guard, optional MFA enforcement, and server-side price validation on checkout.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Prisma",
      "Supabase",
      "PostgreSQL",
      "Cloudinary",
      "Framer Motion",
    ],
    liveUrl: "https://e-commerce-platfrom.vercel.app/",
  },
  {
    id: "06",
    name: "Research Agent Network",
    type: "OPEN SOURCE",
    description:
      "Distributed multi-agent research pipeline with LangGraph and DeepAgents for deep intelligence synthesis.",
    status: "PLANNING",
    classified: false,
    problem:
      "Deep research across multiple sources is slow and doesn't scale. A single researcher can only track so many threads at once before context collapse.",
    approach:
      "Distributed agent network where specialised agents fan out across sources in parallel, each gathering domain-specific intelligence, then a synthesis agent compresses findings into a structured report. LangGraph manages state; DeepAgents handles task distribution.",
    tech: ["LangGraph", "LangChain", "DeepAgents", "Python", "FastAPI", "Pinecone"],
  },
];

const services = [
  {
    id: "01",
    name: "AI Workflow Automation",
    description:
      "Design and deploy operational pipelines that handle complex business processes at scale — n8n, custom agents, async queues.",
  },
  {
    id: "02",
    name: "Agent Orchestration",
    description:
      "Multi-agent systems with LangGraph — context-aware, retrieval-augmented, and built for production workloads.",
  },
  {
    id: "03",
    name: "RAG & Intelligence Systems",
    description:
      "Retrieval pipelines, vector search, and context injection for AI systems that know exactly what they need.",
  },
  {
    id: "04",
    name: "Full-Stack AI Products",
    description:
      "End-to-end development of AI-powered SaaS — FastAPI backends, Next.js frontends, production-ready from day one.",
  },
];

const stack = [
  { category: "LANGUAGE", items: "Python, TypeScript" },
  { category: "FRAMEWORKS", items: "Next.js, FastAPI, LangChain, LangGraph, Agno" },
  { category: "AUTOMATION", items: "n8n, Make, AgentMail" },
  { category: "AI / LLM", items: "OpenAI, Anthropic Claude, Embeddings" },
  { category: "VOICE / RT", items: "Livekit" },
  { category: "DATABASE", items: "Supabase, PostgreSQL, Pinecone" },
  { category: "INFRA", items: "Docker, Vercel, Railway" },
];

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-black text-[#EDEDED] font-mono selection:bg-[#EDEDED] selection:text-black">
      {/* Fixed grid overlay */}
      <div className="fixed inset-0 opacity-[0.035] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      <Nav />

      {/* ── Hero ── */}
      <section className="relative border-b border-[#1A1A1A] min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="mb-12 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-[#555]">
            <div>CHARAN NAIK // AI SYSTEMS</div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#EDEDED] animate-pulse" />
              STATUS // ONLINE
            </div>
          </div>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-start">
            <div>
              <div className="inline-flex items-center gap-3 border border-[#1A1A1A] bg-[#050505] px-4 py-2 rounded-full text-xs text-[#8A8A8A] mb-10">
                <div className="w-2 h-2 rounded-full bg-[#EDEDED] animate-pulse" />
                FULL-STACK AI ENGINEER
              </div>

              <h1 className="text-6xl md:text-8xl leading-[0.9] tracking-[-0.06em] font-semibold max-w-5xl">
                Building
                <br />
                intelligent
                <br />
                operational
                <br />
                systems.
              </h1>

              <p className="mt-10 max-w-2xl text-[#7A7A7A] text-lg leading-relaxed font-sans">
                AI workflows, agent orchestration, retrieval systems, and
                full-stack product development for SaaS and e-commerce
                operations.
              </p>

              <div className="mt-12 flex flex-wrap gap-4">
                <a
                  href="#systems"
                  className="px-6 py-4 border border-[#EDEDED] text-black bg-[#EDEDED] hover:bg-transparent hover:text-[#EDEDED] transition-all duration-300 text-xs tracking-[0.2em]"
                >
                  VIEW SYSTEMS
                </a>
                <a
                  href="#contact"
                  className="px-6 py-4 border border-[#1F1F1F] text-[#A0A0A0] hover:border-[#EDEDED] hover:text-[#EDEDED] transition-all duration-300 text-xs tracking-[0.2em]"
                >
                  GET IN TOUCH
                </a>
              </div>
            </div>

            {/* Execution Console */}
            <div className="border border-[#1A1A1A] bg-[#040404] overflow-hidden">
              <div className="border-b border-[#1A1A1A] px-5 py-4 flex items-center justify-between text-xs text-[#555] uppercase tracking-[0.2em]">
                <div>Execution Console</div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  LIVE
                </div>
              </div>

              <div className="p-6 space-y-3 text-sm">
                {logs.map((log, index) => (
                  <div
                    key={index}
                    className="border border-[#111] bg-[#020202] p-4 text-[#BDBDBD] hover:border-[#2A2A2A] transition-colors"
                  >
                    <span className="text-[#555] mr-3">0{index + 1}</span>
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Systems ── */}
      <section id="systems" className="border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 py-28">
          <div className="mb-16 flex items-end justify-between gap-10 flex-wrap">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#555] mb-5">
                Selected Systems
              </div>
              <h2 className="text-5xl md:text-6xl tracking-[-0.05em] leading-[0.95] max-w-4xl">
                Research lab aesthetic.
                <br />
                Production-grade thinking.
              </h2>
            </div>
            <div className="max-w-md text-[#666] leading-relaxed font-sans text-sm">
              Shipped products and systems in development across agent
              orchestration, e-commerce, retrieval pipelines, and operational
              workflows. NDA work shown as classified.
            </div>
          </div>

          <div className="space-y-px bg-[#111]">
            {systems.map((system) => (
              <SystemCard key={system.id} system={system} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 py-28">
          <div className="mb-14">
            <div className="text-xs uppercase tracking-[0.3em] text-[#555] mb-5">
              Services
            </div>
            <h2 className="text-5xl md:text-6xl tracking-[-0.05em] leading-[0.95] max-w-4xl">
              What I build
              <br />
              for clients.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#111] border border-[#111]">
            {services.map((service) => (
              <div
                key={service.id}
                className="group bg-black p-8 min-h-[260px] flex flex-col justify-between hover:bg-[#030303] transition-colors"
              >
                <div className="text-[#333] text-xs">{service.id}</div>
                <div>
                  <h3 className="text-lg tracking-[-0.03em] mb-4 group-hover:text-[#EDEDED] transition-colors leading-tight">
                    {service.name}
                  </h3>
                  <p className="text-[#666] leading-relaxed text-sm font-sans">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About + Stack ── */}
      <section id="about" className="border-b border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#555] mb-5">
                About
              </div>
              <h2 className="text-5xl md:text-6xl tracking-[-0.05em] leading-[0.95] mb-10">
                Who&apos;s behind
                <br />
                the systems.
              </h2>
              <p className="text-[#7A7A7A] leading-relaxed font-sans text-lg mb-6">
                I&apos;m Charan Naik, a full-stack engineer focused on building
                intelligent operational systems. I work at the intersection of
                agent orchestration, retrieval pipelines, and product
                development.
              </p>
              <p className="text-[#7A7A7A] leading-relaxed font-sans text-lg mb-6">
                My work turns complex AI capabilities into tools that businesses
                can actually use — from multi-agent workflows to
                production-grade SaaS products. Currently building in public
                and available for select client projects.
              </p>
              <p className="text-[#7A7A7A] leading-relaxed font-sans text-lg mb-10">
                Before AI, I worked in data analytics and business
                intelligence — building dashboards and automated reporting
                pipelines. That background informs how I design AI systems:
                outcomes first, technically sound second.
              </p>
              <div className="flex gap-6 text-xs uppercase tracking-[0.2em] text-[#555]">
                <a
                  href="https://github.com/Charan071"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EDEDED] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/charan-s-naik/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EDEDED] transition-colors"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            {/* Stack terminal */}
            <div className="border border-[#1A1A1A] bg-[#030303] overflow-hidden">
              <div className="border-b border-[#1A1A1A] px-6 py-4 flex items-center justify-between text-xs text-[#555] uppercase tracking-[0.2em]">
                <div>Stack // Runtime</div>
                <div>v2026</div>
              </div>
              <div className="p-7 font-mono text-sm">
                <div className="text-[#2A2A2A] mb-6 text-xs">
                  $ stack --list --active
                </div>
                <div className="space-y-4">
                  {stack.map((item) => (
                    <div key={item.category} className="flex gap-6">
                      <span className="text-[#444] uppercase text-xs tracking-[0.15em] w-28 shrink-0 pt-0.5">
                        {item.category}
                      </span>
                      <span className="text-[#A0A0A0] text-sm leading-snug">
                        {item.items}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 text-[#222] text-xs border-t border-[#111] pt-4">
                  {'// actively expanding'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <div className="border border-[#1A1A1A] bg-[#030303] p-10 lg:p-16">
            <div className="text-xs uppercase tracking-[0.3em] text-[#555] mb-6">
              Contact
            </div>
            <h2 className="text-5xl md:text-7xl tracking-[-0.06em] leading-[0.95] max-w-5xl mb-12">
              Designing AI infrastructure
              <br />
              for modern operations.
            </h2>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:charan07naik@gmail.com"
                className="px-8 py-5 bg-[#EDEDED] text-black border border-[#EDEDED] hover:bg-transparent hover:text-[#EDEDED] transition-all duration-300 text-xs tracking-[0.2em]"
              >
                START A PROJECT
              </a>
              <a
                href="mailto:charan07naik@gmail.com"
                className="px-8 py-5 border border-[#1F1F1F] text-[#666] hover:border-[#EDEDED] hover:text-[#EDEDED] transition-all duration-300 text-xs tracking-[0.15em]"
              >
                CHARAN07NAIK@GMAIL.COM
              </a>
            </div>
          </div>

          <footer className="pt-14 flex flex-col md:flex-row justify-between gap-6 text-[#444] text-xs uppercase tracking-[0.2em]">
            <div>CHARAN NAIK © 2026</div>
            <div className="flex gap-8">
              <a
                href="https://github.com/Charan071"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EDEDED] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/charan-s-naik/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EDEDED] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
