// Site content served by the API.
// Edit this file to change what the website shows. No database is needed.

export const services = [
  {
    slug: "ai", icon: "brain", title: "AI Consulting & Development",
    summary: "Plan, architect and guide AI initiatives — from first use case to production-ready generative AI, agents and automation.",
    items: ["AI project planning", "AI solution architecture", "Machine learning consulting", "Generative AI and LLM integration", "AI agents and automation", "AI product development guidance"],
  },
  {
    slug: "business", icon: "briefcase", title: "Business Consulting",
    summary: "Evaluate ideas, shape business models and build strategies and plans grounded in market reality.",
    items: ["Business idea evaluation", "Business model development", "Business strategy", "Market research", "Business planning", "Growth strategy"],
  },
  {
    slug: "startup", icon: "rocket", title: "Startup Consulting",
    summary: "Validate your idea, plan the MVP and prepare your startup for building a team and raising capital.",
    items: ["Startup idea validation", "MVP planning", "Product development strategy", "Startup business models", "Co-founder and team strategy", "Fundraising preparation"],
  },
  {
    slug: "technology", icon: "cpu", title: "Technology Consulting",
    summary: "Make confident technology decisions — architecture, integrations, tooling and digital transformation.",
    items: ["Software development strategy", "System architecture", "API integration", "Digital transformation", "Technology selection", "Software project management"],
  },
  {
    slug: "research", icon: "flask", title: "Research & Innovation Consulting",
    summary: "Plan research, assess feasibility and connect academia and industry to turn discoveries into impact.",
    items: ["Research project planning", "AI research collaboration", "Technology feasibility studies", "Academic and industry collaboration", "Innovation strategy", "Research commercialization"],
  },
  {
    slug: "delivery", icon: "kanban", title: "Project Management & Implementation",
    summary: "Turn plans into delivery — roadmaps, team coordination, execution support and performance evaluation.",
    items: ["Project planning", "Technical team coordination", "Project execution strategy", "Development roadmaps", "Implementation support", "Performance evaluation"],
  },
];

export const industries = [
  { icon: "cpu", title: "Artificial Intelligence & Technology", text: "Technology companies use AI to build smarter products, accelerate development and differentiate in competitive markets.", areas: ["AI product strategy", "LLM and agent integration", "Technical architecture reviews"] },
  { icon: "heart", title: "Healthcare & Life Sciences", text: "AI can support clinical documentation, research workflows and operational efficiency — where privacy, safety and regulation are central.", areas: ["Research data workflows", "Operational automation", "Feasibility studies for health-tech ideas"] },
  { icon: "book", title: "Education & Research", text: "Institutions and researchers can use AI to personalize learning, accelerate research and translate findings into real-world impact.", areas: ["Research project planning", "Academic–industry partnerships", "AI-assisted learning tools"] },
  { icon: "chart", title: "Finance & FinTech", text: "Financial services apply AI to risk analysis, customer service and process automation within strict compliance requirements.", areas: ["Document processing", "Customer support automation", "Analytics and forecasting"] },
  { icon: "factory", title: "Manufacturing & Robotics", text: "Manufacturers use predictive analytics, quality inspection and automation to reduce downtime and improve efficiency.", areas: ["Predictive maintenance concepts", "Quality analytics", "Robotics project planning"] },
  { icon: "cart", title: "Retail & E-commerce", text: "Retailers apply AI to personalization, demand forecasting, pricing and customer engagement.", areas: ["Recommendation systems", "Demand forecasting", "Conversational commerce"] },
  { icon: "scale", title: "Professional Services", text: "Firms use AI to automate knowledge work, improve document workflows and deliver services more efficiently.", areas: ["Knowledge assistants", "Document automation", "Workflow redesign"] },
  { icon: "rocket", title: "Startups & Entrepreneurship", text: "Founders use AI to build leaner, faster and more innovative products from day one.", areas: ["Idea validation", "AI-native MVPs", "Fundraising preparation"] },
];

export const steps = [
  { title: "Discovery", text: "Understand your idea, objectives and challenges.", questions: ["What problem are you solving, and for whom?", "What does success look like?", "What constraints exist — time, budget, data, team?"], outcome: "Shared understanding of goals, scope and priorities." },
  { title: "Analysis", text: "Evaluate the idea, market, technical feasibility and opportunities.", questions: ["Is there real demand or need?", "Is it technically feasible with available data and tools?", "What are the risks and opportunities?"], outcome: "An honest assessment of feasibility and potential." },
  { title: "Strategy", text: "Develop a clear business or technology strategy.", questions: ["What is the right business model or architecture?", "Build, buy or partner?", "Where should we start for maximum impact?"], outcome: "A clear business and/or technology strategy." },
  { title: "Planning", text: "Create a practical roadmap with milestones and deliverables.", questions: ["What are the milestones and deliverables?", "Who does what, and when?", "How will progress be measured?"], outcome: "A practical roadmap ready for execution." },
  { title: "Implementation", text: "Support development, execution and continuous improvement.", questions: ["How do we keep delivery on track?", "What needs adjusting based on results?", "How do we scale what works?"], outcome: "Support through development, launch and improvement." },
];

export const concepts = [
  { tag: "AI-powered business automation", title: "Intelligent Back-Office Automation", problem: "Teams spend hours each week manually processing invoices, emails and forms.", impact: "Less manual work, faster processing and fewer data-entry errors." },
  { tag: "AI customer support", title: "AI Customer Support Assistant", problem: "Support volume grows faster than the team, and answers are inconsistent.", impact: "Faster first responses and more consistent answers, while agents focus on complex cases." },
  { tag: "Intelligent platforms", title: "Unified Operations Platform", problem: "Data lives in disconnected tools, making decisions slow and reactive.", impact: "A single view of operations and better-informed decisions." },
  { tag: "Startup MVP development", title: "Marketplace MVP in 12 Weeks", problem: "A founder needs to test a two-sided marketplace idea without overbuilding.", impact: "Earlier evidence of demand with controlled cost and risk." },
  { tag: "Predictive analytics", title: "Demand Forecasting Engine", problem: "Inventory planning relies on intuition, leading to stockouts and overstock.", impact: "More reliable planning and better use of working capital." },
  { tag: "Digital transformation", title: "Digital Transformation Roadmap", problem: "A traditional business knows it must modernize but doesn't know where to start.", impact: "A clear, staged path to modern operations with measurable milestones." },
];

export const posts = [
  { slug: "idea-to-ai-product", category: "Artificial Intelligence", minutes: 6, date: "2026-10-28", title: "From Idea to AI Product: A Practical Framework", excerpt: "How to move from a promising AI idea to a product that solves a real problem — without getting lost in the hype." },
  { slug: "ai-agents-explained", category: "AI Agents & LLMs", minutes: 7, date: "2026-10-14", title: "AI Agents Explained: What They Are and When to Use Them", excerpt: "A clear-eyed look at AI agents, how they differ from chatbots, and where they create real business value." },
  { slug: "ml-readiness", category: "Machine Learning", minutes: 5, date: "2026-09-30", title: "Is Your Organization Ready for Machine Learning?", excerpt: "Five questions to ask before investing in machine learning — covering data, people, processes and goals." },
  { slug: "validate-business-idea", category: "Business Strategy", minutes: 6, date: "2026-09-16", title: "How to Validate a Business Idea Before You Build", excerpt: "Practical methods to test demand, pricing and positioning while spending as little as possible." },
  { slug: "mvp-scope", category: "Startup Development", minutes: 5, date: "2026-09-02", title: "MVP Scope Discipline: Building Less to Learn More", excerpt: "Why the best MVPs are smaller than founders expect — and how to decide what to leave out." },
  { slug: "transformation-roadmap", category: "Digital Transformation", minutes: 6, date: "2026-08-19", title: "Building a Digital Transformation Roadmap That Works", excerpt: "Digital transformation succeeds when it is phased, measurable and centered on people — not just technology." },
  { slug: "emerging-tech", category: "Technology Innovation", minutes: 5, date: "2026-08-05", title: "Evaluating Emerging Technology Without the Hype", excerpt: "A structured way to decide whether a new technology deserves your attention, a pilot or a pass." },
  { slug: "managing-ai-projects", category: "Project Management", minutes: 6, date: "2026-07-22", title: "Managing AI Projects: What's Different", excerpt: "AI projects carry more uncertainty than traditional software. Here's how to plan and manage them effectively." },
];

export const categories = ["All", ...new Set(posts.map(p => p.category))];

export const budgets = ["Under $5,000", "$5,000 – $20,000", "$20,000 – $50,000", "$50,000 – $100,000", "Over $100,000"];
