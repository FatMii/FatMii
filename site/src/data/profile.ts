export const profile = {
  name: "FatMii",
  location: "Shenzhen",
  about: "Frontend and full-stack, working on streams, developer tools, and AI product interfaces.",
  summary: [
    "A frontend and full-stack developer in Shenzhen. The work sits where an interface meets a live system: streams, developer tools, and the surfaces of AI products.",
    "The open-source projects are built to be used, not demonstrated. SSE DevTools Panel makes SSE, EventSource, and NDJSON readable inside Chrome DevTools. Nacos Web Config delivers a whitelisted configuration to the browser over same-origin SSE, read-only, without a redeploy. AI LSP Demo and WebMCP Demo are smaller studies of language servers and Web MCP, small enough to read in an afternoon.",
    "The essays follow the same problems: why goal engineering is now the top layer, why “output JSON only” still fails, hybrid retrieval, streaming Markdown, and why a lighter banner does not fix LCP. The subject is production behavior, not a tour of an API.",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/FatMii" },
    { label: "Juejin", href: "https://juejin.cn/user/3588413946594925" },
  ],
  projects: [
    {
      name: "RAGFlow",
      description:
        "Contribution to the agent canvas: drag a line to create the next node, a placeholder that keeps the edge, the UI pass on that flow, and a prompt-editor cursor fix.",
      href: "https://github.com/infiniflow/ragflow/commits?author=FatMii",
      tags: ["Contribution"],
    },
    {
      name: "SSE DevTools Panel",
      description: "A Chrome DevTools panel for SSE, EventSource, and NDJSON.",
      href: "https://sse.fatmii.com/",
      tags: ["Chrome", "TypeScript"],
    },
    {
      name: "Nacos Web Config",
      description: "Whitelisted Nacos configuration, delivered read-only to the browser over HTTP and SSE.",
      href: "https://github.com/FatMii/nacos-web-config",
      tags: ["Spring", "SSE"],
    },
    {
      name: "AI LSP Demo",
      description: "A minimal language server: definition, hover, completion, and an AI explanation.",
      href: "https://github.com/FatMii/ai-lsp-demo",
      tags: ["LSP", "TypeScript"],
    },
    {
      name: "WebMCP Demo",
      description: "Working notes and examples for Web MCP.",
      href: "https://github.com/FatMii/webMcp-demo",
      tags: ["MCP"],
    },
  ],
  posts: [
    {
      title: "Why goal engineering is now the top layer",
      summary: "After prompt, context, and harness, a long-running agent needs a goal: evidence of done, a counter-metric, a budget, and feedback that lasts.",
      href: "https://juejin.cn/post/7719813835267784755",
    },
    {
      title: "Why “output JSON only” still fails",
      summary: "The model emits tokens, not objects. Keep output stable with a schema contract, cleanup, constrained decoding, and a retry that includes the error.",
      href: "https://juejin.cn/post/7716471871487901711",
    },
    {
      title: "Knowledge bases in 2026: RAG, Markdown plus grep, and LLM Wiki",
      summary: "Where each one fits: large static Q&A, lightweight notes, and knowledge that has to last.",
      href: "https://juejin.cn/post/7712561672912896027",
    },
    {
      title: "Why production RAG does not rely on vectors alone",
      summary: "BM25, the k1 and b parameters, and why hybrid retrieval plus reranking is the production default.",
      href: "https://juejin.cn/post/7694205589761441807",
    },
    {
      title: "nacos-web-config: a config change reaches the page without a deploy",
      summary: "A Spring Boot starter and a zero-dependency frontend SDK. Whitelisted Nacos config, pushed read-only over same-origin SSE.",
      href: "https://juejin.cn/post/7693757919828901923",
    },
    {
      title: "What Jev is, and why teams switched overnight",
      summary: "Discriminative AI that only chooses, scores, and routes. Fast and cheap enough to sit in front of an agent.",
      href: "https://juejin.cn/post/7687855879103021108",
    },
    {
      title: "Virtualized scrolling is not enough for a hundred-thousand-row table",
      summary: "Workers for the computation, set-based state, and a layered architecture.",
      href: "https://juejin.cn/post/7686043275371708450",
    },
    {
      title: "Streaming Markdown without broken tags",
      summary: "Deferred rendering, repairing incomplete markup, and stable incremental updates.",
      href: "https://juejin.cn/post/7682217734722027558",
    },
    {
      title: "The banner was 40KB. LCP was still four seconds.",
      summary: "How the largest contentful element is chosen, and why optimizing the hero is often the wrong fix.",
      href: "https://juejin.cn/post/7682046779555315763",
    },
    {
      title: "An open-source DevTools panel for AI streams",
      summary: "SSE, NDJSON, and conversation streams, inspected where the Network panel stops being useful.",
      href: "https://juejin.cn/post/7672224177785995298",
    },
    {
      title: "ECMAScript 2026, in practice",
      summary: "using, Temporal, Error.isError, and the features that actually shorten the code.",
      href: "https://juejin.cn/post/7662624197684838400",
    },
    {
      title: "A practical guide to UnifiedJS",
      summary: "The pipeline from Markdown and HTML, and the plugin ecosystem around it.",
      href: "https://juejin.cn/post/7662678862339571746",
    },
  ],
  morePosts: {
    label: "All writing",
    href: "https://juejin.cn/user/3588413946594925",
  },
  now: [
    { label: "Developer tools", detail: "Stream debugging and Chrome DevTools extensions" },
    { label: "AI product UI", detail: "Chat, SSE, and assistant SDKs" },
    { label: "Open source", detail: "Tools another engineer can clone and run" },
  ],
  stack: [
    { label: "Frontend", items: ["Vue", "TypeScript", "JavaScript", "React"] },
    { label: "Server", items: ["Node.js", "Java", "Spring", "Python"] },
    { label: "Data and deploy", items: ["MySQL", "Redis", "Nginx", "Docker"] },
    { label: "Tooling", items: ["Vite", "pnpm", "Git", "Chrome extensions"] },
  ],
} as const;
