/** One project card and its detail dialog. */
export interface Project {
	title: string;
	cover: string;
	overview?: string;
	problem?: string;
	solution?: string[];
	impact?: string;
	details?: string[];
	techStack: string[];
	link?: string;
	linkLabel?: string;
	nda?: boolean;
	image?: string;
	imageAlt?: string;
}

/** Rescues first, then the rest, as the brief orders them. */
export const projects: Project[] = [
	{
		title: "ResidencyWorks: AI Interview-Prep MVP",
		cover:
			"AI interview practice for medical residency candidates, built in one week with Next.js, Supabase, Stripe and the Claude API.",
		overview:
			"ResidencyWorks wanted an interview-prep product for medical residency candidates in the US.",
		solution: [
			"Built the MVP in one week as the only engineer.",
			"Used the Claude API to generate interview drills and evaluate the answers, with OpenAI as backup.",
			"Added payments and subscriptions with Stripe.",
		],
		impact:
			"The client rated the work 5.0 on Upwork and hired me for two more contracts.",
		techStack: ["Next.js", "TypeScript", "Supabase", "Claude API", "Stripe"],
		image: "/residencyworks.svg",
		imageAlt: "Diagram of the interview drills: drill, answer, evaluation",
	},
	{
		title: "EngagementFit: Corporate Wellness Platform",
		cover:
			"Corporate wellness platform rescue and rebuild, migrated to CodeIgniter 4 with new UI, dashboards, subscriptions, and reporting.",
		overview:
			"EngagementFit needed a stable, scalable corporate wellness platform after their offshore build failed.",
		problem:
			"The app was unstable, with monolithic 100k+ line files, no search, poor security, and an incomplete migration from CodeIgniter 3 to 4.",
		solution: [
			"Migrated and refactored into clean, modular components.",
			"Redesigned UI with Bootstrap 5, DataTables, and Chart.js.",
			"Added OTP login and AWS SES email notifications.",
			"Built an admin dashboard with permissions, subscriptions, role assignments, event tracking, and PDF reporting.",
		],
		impact:
			"The platform became secure, scalable, and business-ready, enabling EngagementFit to manage affiliates, companies, and employees effectively.",
		techStack: [
			"CodeIgniter 4",
			"PHP",
			"MySQL",
			"Bootstrap 5",
			"Chart.js",
			"DataTables",
			"AWS SES",
		],
		link: "https://engagementfitdrive.com/",
		image: "/EngagementFit.jpeg",
	},
	{
		title: "Major South African Book Retailer: Shopify Sync",
		cover:
			"Shopify sync for 6M+ products, with live stock updates from MySQL and automated vouchers and pickup points.",
		overview:
			"A major South African book retailer needed its Shopify store to match the stock in its own MySQL system.",
		problem:
			"REST APIs updated products one by one, hitting rate limits. Stock sync took weeks, leaving inventory outdated and unreliable.",
		solution: [
			"Migrated from REST to GraphQL APIs with bulk imports.",
			"Implemented Google Pub/Sub and Maxwell Daemon for real-time sync.",
			"Automated voucher creation, product imports, and pickup points across 40+ stores.",
			"Stabilized the project after rescuing it from a failing previous developer.",
		],
		impact:
			"The full stock sync dropped from weeks to hours, and shoppers see accurate stock for 6M+ products.",
		techStack: [
			"Shopify",
			"GraphQL",
			"Google Pub/Sub",
			"MySQL",
			"Maxwell Daemon",
			"Node.js",
		],
		nda: true,
		image: "/book-retailer.svg",
		imageAlt: "Diagram of the Shopify sync: MySQL to Pub/Sub to Shopify",
	},
	{
		title: "DANSA: Dive Insurance Membership Website",
		cover:
			"Membership platform for divers and families with automated Netcash payments, upgrades, and family coverage rules.",
		overview:
			"DANSA needed a modern insurance membership system to handle complex family and diving coverage scenarios.",
		problem:
			"Their old systems couldn’t manage recurring payments, membership upgrades, or diver/non-diver family rules.",
		solution: [
			"Angular frontend + Vendure backend with GraphQL APIs.",
			"Integrated Netcash for debit orders and once-off payments.",
			"Built flexible membership logic for divers, non-divers, and families.",
			"Automated billing, renewals, and upgrades.",
		],
		impact:
			"4,800+ active members now manage memberships seamlessly. Automated payments reduced admin work, while flexible logic improved customer satisfaction.",
		techStack: ["Angular", "Vendure (NestJS)", "GraphQL", "Netcash API"],
		link: "https://dansa.org",
		image: "/Dansa.png",
	},
	{
		title: "SmartBiii: Social Shopping & Collaboration Platform",
		cover:
			"Social media-inspired shopping platform that lets users crowdsource deals, share lists, and plan shopping collaboratively.",
		overview:
			"SmartBiii enables shoppers to discover and share the best deals through a visually engaging, Instagram-style feed. The platform also allows collaborative list creation and community-driven shopping planning.",
		problem:
			"Shoppers struggle to keep track of deals across multiple apps and stores, and needed a single, community-driven platform for sharing, organizing, and planning purchases.",
		solution: [
			"Developed Django API backend and React frontend (Nx monorepo) with real-time updates.",
			"Implemented social feed for deal discovery, collaborative shopping lists, and deal submissions.",
			"Integrated reporting dashboards, cloud hosting, and scalable data sync.",
		],
		impact:
			"Delivered a modern, community-driven shopping platform that connects users, crowdsources deals, and simplifies shopping management.",
		techStack: [
			"Django",
			"React",
			"Nx Monorepo",
			"PostgreSQL",
			"Docker",
			"AWS",
			"RESTful API",
		],
		image: "/SmartBiii.png",
		link: "https://smartbiii.com",
	},
	{
		title: "manager-mcp: AI Access to Self-Hosted Accounting",
		cover:
			"Open source MCP server exposing a Manager.io accounting instance to AI assistants, read-only by default with per-domain write permissions.",
		details: [
			"Manager.io is free self-hosted accounting software with an HTTP API. Before this, no MCP server existed for it. The only prior AI integration was a single-author Bash CLI.",
			"The API exposes roughly 650 paths, and the interesting work was deciding what not to expose. Auto-generation would have produced 650 tools, flooding the model's context window and degrading tool selection on every session. I shipped a small set of hand-picked tools: resource discovery, six searchable collections, and seven report shortcuts for aged receivables, aged payables, bank balances, trial balance, profit and loss, balance sheet and tax summary.",
			"A single write flag is the wrong shape for accounting, because drafting a quote and deleting a posted invoice carry entirely different risk. Permissions split by domain and by verb across 23 resource types in 9 domains, so create and edit never imply delete. Underneath that sits a denylist no configuration unlocks: access tokens, all chart of accounts and control account forms, tax codes, currencies, exchange rates, starting balances, bank reconciliations. An agent that can mint its own tokens escapes the permission model entirely, so that path is closed by construction, enforced in the HTTP client layer rather than at the tool layer.",
			"The upstream OpenAPI document ships with an empty schemas block, so write payload shapes were undocumented. The first release shipped reads only, with writes rolled out one domain at a time and each shape verified against a test business. The constraint set the roadmap.",
			"202 tests. respx mocks each HTTP call, so the suite runs without a live instance. CI runs ruff and pytest on Python 3.10 and 3.12. Built with GitHub Spec Kit, with the spec, plan, tasks and checklists committed under specs/.",
		],
		techStack: [
			"Python 3.10+",
			"FastMCP",
			"httpx",
			"pytest",
			"respx",
			"MIT licence",
		],
		link: "https://github.com/flumpiey/manager-mcp",
		linkLabel: "View on GitHub",
		image: "/manager-mcp-cover.png",
		imageAlt: "manager-mcp cover image showing MCP server configuration",
	},
	{
		title: "Log Viewer: Log Tailing for the Orca Editor",
		cover:
			"Open source Orca plugin that tails local and SSH log files in the sidebar, with level colours, find, saved watches and line-range copy.",
		details: [
			"Orca plugin that tails local and SSH log files in the sidebar, with level and ANSI colours, find, saved watches and line-range copy.",
			"Features: Local files, SSH tail, Find, Copy lines.",
		],
		techStack: ["TypeScript", "esbuild", "Vitest", "MIT licence"],
		link: "https://github.com/flumpiey/log-viewer-for-orca",
		linkLabel: "View on GitHub",
		image: "/log-viewer-cover.png",
		imageAlt:
			"Log Viewer cover: Tail local and SSH log files in the Orca sidebar",
	},
	{
		title: "Nx Runner: Nx Targets in the Orca Sidebar",
		cover:
			"Open source Orca plugin that runs Nx targets, many projects or only the affected ones from the sidebar.",
		details: [
			"Orca plugin that runs Nx targets from the sidebar, each in its own terminal, with run-many, affected, generators with a dry run first and the project graph.",
			"Features: Run targets, Run-many, Affected, Generators, Project graph.",
		],
		techStack: ["TypeScript", "Nx", "Orca plugin", "MIT licence"],
		link: "https://github.com/flumpiey/nx-runner-for-orca",
		linkLabel: "View on GitHub",
		image: "/nx-runner-cover.webp",
		imageAlt: "Nx Runner cover: Nx Targets in the Orca Sidebar",
	},
];
