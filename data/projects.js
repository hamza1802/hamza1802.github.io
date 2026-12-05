window.PORTFOLIO_DATA = {
  profile: {
    monogram: 'HAMZA BGH',
    name: 'Hamza Bgh',
    handle: 'hamza1802',
    role: 'Software & Systems Engineer',
    headline: 'Building resilient systems, developer tools, and fast digital products.',
    bio: 'Computer engineering student at ESPRIT (Tunisia) shipping low-level virtual machines, LLM agent security defenses, full-stack web apps, and cross-platform mobile software.',
    location: 'Tunis, Tunisia',
    education: 'ESPRIT School of Engineering',
    focus: 'Systems · Security · Web',
    github: 'https://github.com/hamza1802',
    email: 'bgh.hamza.2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/hamza-bgh-10149b2b8/',
    whatsapp: '+216 21936627',
    whatsappUrl: 'https://wa.me/21621936627'
  },

  featuredIds: [
    'giraph',
    'lakhasli',
    'software-raytracer-engine',
    'chip8-vm-emulator-0138',
    'monopoly'
  ],

  projects: [
    {
      id: 'giraph',
      index: '01',
      name: 'GIRAPH',
      subtitle: 'Plan-Graph Conformance Defense for Tool-Using LLM Agents',
      category: 'AI & Automation',
      year: '2026',
      stack: ['Python', 'FastAPI', 'Pydantic', 'SENTINEL'],
      repo: 'https://github.com/hamza1802/giraph',
      live: null,
      image: null,
      metrics: 'ASR 0.00 · BTU 1.00 · FBR 0.00 (SENTINEL)',
      summary:
        'Built for SENTINEL at IndabaX Tunisia 2026. GIRAPH verifies an explicit action-effect plan graph before an LLM agent reads any untrusted content, enforcing at runtime that untrusted data may select parameters but may never author new actions.',
      highlights: [
        'Deterministic regex planner alongside clamped LLM & Gemini planner backends behind a single interface',
        'Domain-free policy vocabulary separating reversible vs. irreversible tool effects and value authority',
        'FastAPI decision endpoint with live JSONL trace replay and plan-graph observability UI',
        'Zero attack success rate (0.00 ASR) and 1.00 benign utility across public, adaptive mutation, and validation splits'
      ]
    },
    {
      id: 'lakhasli',
      index: '02',
      name: 'Lakhasli',
      subtitle: 'E-Commerce Storefront & Cloudflare Workers / D1 Order Engine',
      category: 'Web',
      year: '2026',
      stack: ['HTML/CSS/JS', 'Cloudflare Workers', 'D1 SQLite', 'Python'],
      repo: 'https://github.com/hamza1802/lakhasli',
      live: 'https://hamza1802.github.io/lakhasli/',
      image: null,
      metrics: 'Live Storefront · Server-Authoritative Pricing · COD Fulfillment',
      summary:
        'Production storefront and serverless order backend for Tunisian Baccalaureate summary booklets. Combines a single-file static bundle builder with a Cloudflare Worker + D1 admin dashboard and Shipper COD delivery sync.',
      highlights: [
        'Phone-number customer identity tracking repeat buyers, lifetime spend, and parcel return risk without account friction',
        'Server-side catalog price recomputation, 6-hour duplicate deduplication, rate limits, and honeypot anti-bot protection',
        'Anonymous conversion funnel telemetry (`POST /api/track`) with UTM source/campaign attribution',
        'Signed Shipper fulfillment webhooks (`X-Shipper-Signature`) and automated 30-minute status sync'
      ]
    },
    {
      id: 'software-raytracer-engine',
      index: '03',
      name: 'Software Raytracer Engine',
      subtitle: 'Pure TypeScript Whitted-Style 3D CPU Raytracer',
      category: 'Systems',
      year: '2026',
      stack: ['TypeScript', 'Node.js', 'Computer Graphics', 'PNG/PPM'],
      repo: 'https://github.com/hamza1802/software-raytracer-engine',
      live: null,
      image: 'assets/raytracer-render.png',
      metrics: 'Zero Runtime Dependencies · 640×360 @ 4 spp · 6 Unit Tests',
      summary:
        'A pure TypeScript CPU raytracer built from scratch with zero runtime dependencies. Computes ray–sphere and procedural checkerboard plane intersections, Blinn-Phong lighting, hard shadows, recursive mirror reflections, and native zlib-compressed PNG export.',
      highlights: [
        'Immutable Vec3 vector algebra and parametric camera ray projection with configurable FOV',
        'Recursive traceRay loop supporting multi-light Blinn-Phong specular highlights, shadow rays, and reflections',
        'NxN grid supersampling anti-aliasing and gamma 2.0 encoding',
        'Built-in ASCII P3 PPM and IEEE CRC32 + zlib PNG binary encoder'
      ]
    },
    {
      id: 'chip8-vm-emulator-0138',
      index: '04',
      name: 'CHIP-8 VM Emulator',
      subtitle: '35-Opcode Virtual Machine & Terminal Display Renderer',
      category: 'Systems',
      year: '2026',
      stack: ['TypeScript', 'Node.js', 'Emulation', 'CLI'],
      repo: 'https://github.com/hamza1802/chip8-vm-emulator-0138',
      live: null,
      image: null,
      metrics: '35 Opcodes · 4 KB RAM · 64×32 Buffer · 6 Unit Tests',
      summary:
        'Complete CHIP-8 CPU virtual machine in strict TypeScript implementing the full 35-opcode instruction set, 4 KB memory map, 16-entry call stack, BCD & fontset instructions, delay/sound timers, and Unicode half-block terminal output.',
      highlights: [
        'Exact 0x050 fontset layout, 0x200 program ROM loader, and 16 general-purpose V0–VF registers',
        'DXYN sprite XOR drawing with screen wraparound and VF pixel-collision detection',
        'Built-in instruction disassembler (--trace) plus verified IBM logo & font demo ROMs',
        'Automated node:test suite covering ALU carry/borrow flags, subroutines, BCD, and framebuffer output'
      ]
    },
    {
      id: 'monopoly',
      index: '05',
      name: 'Tunisian Wealth',
      subtitle: 'Real-Time Multiplayer Tunisian Monopoly Board Game',
      category: 'Web',
      year: '2026',
      stack: ['React', 'TypeScript', 'Konva.js', 'Socket.IO', 'PostgreSQL', 'Redis'],
      repo: 'https://github.com/hamza1802/monopoly',
      live: null,
      image: null,
      metrics: 'Authoritative Server · Redis Sync · 20+ Architecture Specs',
      summary:
        'Real-time multiplayer board game reimagining Monopoly around Tunisian cities and economy. Pairs an interactive Konva.js canvas board and Framer Motion UI with a server-authoritative Express + Socket.IO + Redis + PostgreSQL backend.',
      highlights: [
        'Server-side ActionValidator, DiceEngine, and GameManager preventing client-side state tampering',
        'Interactive HTML5 Canvas board (react-konva), Howler.js audio feedback, and Zustand client state',
        'Socket.IO Redis adapter for horizontally scalable room synchronization and reconnect recovery',
        'Full engineering documentation covering database schema, API contracts, and economy balance'
      ]
    },
    {
      id: 'autoPatchBios',
      index: '06',
      name: 'AutoPatchBIOS',
      subtitle: 'Automated UEFI / BIOS NVRAM Password Recovery Utility',
      category: 'Systems',
      year: '2026',
      stack: ['Python', 'UEFI / NVRAM', 'Firmware', 'Tkinter'],
      repo: 'https://github.com/hamza1802/autoPatchBios',
      live: null,
      image: null,
      metrics: 'ThinkPad · HP · Dell · Generic UEFI Auto-Detect',
      summary:
        'Interactive Windows & Python tool for patching BIOS/UEFI firmware dumps (.bin / .rom) to clear supervisor passwords safely, creating automatic pre-patch backups before modifying NVRAM volumes or injecting DXE modules.',
      highlights: [
        'ThinkPad DXE unlock driver injection and initialized NVRAM volume replacement via UEFIReplace',
        'Direct NVRAM variable defusal (VAR_DELETED 0x3D) across Phoenix, Insyde, AMI, HP, and Dell dumps',
        'Dell PFS firmware extraction helper and auto-detection scanner across vendor signatures'
      ]
    },
    {
      id: 'hamzartisan-ai',
      index: '07',
      name: 'HamzArtisan AI',
      subtitle: 'Editorial Landing Page Crafting Studio & Code Exporter',
      category: 'Web',
      year: '2026',
      stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Framer Motion'],
      repo: 'https://github.com/hamza1802/hamzartisan-ai',
      live: null,
      image: null,
      metrics: '6 Editorial Archetypes · Offline + Live AI · ZIP Export',
      summary:
        'Visual landing-page studio featuring live inline copy editing, responsive viewport previews (1440px / 768px / 375px), an offline algorithmic copy/token synthesizer, optional Gemini/OpenAI/OpenRouter generation, and single-file HTML/React/ZIP export.',
      highlights: [
        'Six curated design archetypes with customizable typography matrices, blur controls, and grain shaders',
        'Drag-and-reorder section builder with live canvas zoom and direct inline text editing',
        'JSZip packager exporting standalone HTML/CSS, React + Tailwind codebases, and JSON schemas'
      ]
    },
    {
      id: 'fb-marketplace-scrapper',
      index: '08',
      name: 'FB Marketplace Scraper',
      subtitle: 'Multi-Tier Playwright Scraper, Web Console & Python SDK',
      category: 'AI & Automation',
      year: '2026',
      stack: ['Python', 'Playwright', 'Flask', 'GraphQL'],
      repo: 'https://github.com/hamza1802/fb-marketplace-scrapper',
      live: null,
      image: null,
      metrics: '4-Tier Extraction · Apify Schema Parity · JSON/CSV/XLSX',
      summary:
        'Local Facebook Marketplace extraction engine offering CLI, Flask web console, and Python SDK interfaces with input/output parity to Apify Actors and zero cloud compute overhead.',
      highlights: [
        'Four-tier extraction pipeline: Relay SSR preloader, network GraphQL interception, detail enrichment, and DOM fallback',
        'Automated consent banner dismissal, login wall suppression, and Netscape/JSON session cookie support',
        'One-click export to JSON, UTF-8 BOM CSV, and styled Excel (.xlsx) workbooks'
      ]
    },
    {
      id: 'ProdActiv',
      index: '09',
      name: 'ProdActiv',
      subtitle: 'Cross-Platform Habit Tracker & Prayer Schedule App',
      category: 'Mobile',
      year: '2026',
      stack: ['Flutter', 'Dart', 'Provider', 'Hive'],
      repo: 'https://github.com/hamza1802/ProdActiv',
      live: null,
      image: null,
      metrics: 'Local-First · Offline Adhan Engine · Scheduled Alarms',
      summary:
        'Flutter productivity and habit-building app combining streak tracking and consistency calendars with offline Islamic prayer time computation, geolocation, and scheduled local alarm notifications.',
      highlights: [
        'Offline Adhan calculation engine paired with AlAdhan API sync and Geolocator coordinates',
        'Consistency heatmap calendar (table_calendar) and streak badges managed via Provider',
        'Hive + SharedPreferences persistence with timezone-aware local notification scheduling'
      ]
    },
    {
      id: 'mnadhem',
      index: '10',
      name: 'Mnadhem',
      subtitle: 'Minimalist Personal Finance & Expense Tracker',
      category: 'Mobile',
      year: '2026',
      stack: ['Flutter', 'Dart', 'SQLite FFI', 'Provider'],
      repo: 'https://github.com/hamza1802/mnadhem',
      live: null,
      image: null,
      metrics: 'Cross-Platform SQLite · Category Analytics · Reports',
      summary:
        'Minimalist Flutter personal finance application for tracking transactions, categorizing expenses and income, and inspecting spending breakdowns across desktop, mobile, and web.',
      highlights: [
        'Platform-abstracted SQLite database helper supporting desktop/mobile FFI and web targets',
        'Reactive CategoryProvider and TransactionProvider state architecture',
        'Dedicated Dashboard, Categories, and Reports screens with quick transaction entry dialog'
      ]
    },
    {
      id: 'Esprit-PW-2A22-2526-CivicPortal',
      index: '11',
      name: 'CivicPortal',
      subtitle: 'Digitized Municipal Services Hub (ESPRIT ICSI Project)',
      category: 'Web',
      year: '2026',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'UML'],
      repo: 'https://github.com/hamza1802/Esprit-PW-2A22-2526-CivicPortal',
      live: null,
      image: null,
      metrics: '5-Member Team · Role-Based Flows · UML-Modeled',
      summary:
        'Centralized web platform developed for the ICSI engineering module at ESPRIT (2025–2026) to digitize municipal document requests, citizen appointments, community forums, and administrative validation.',
      highlights: [
        'Role-based views tailored for Citizens, Municipal Workers, and Administrators',
        'Full UML design artifacts (Use Case, Sequence, and Analysis Class Diagrams)',
        'Modular multi-branch architecture across requests, forum, transport UI, parks, and user portals'
      ]
    },
    {
      id: 'ascendance-esprit',
      index: '12',
      name: 'Ascendance',
      subtitle: '2D Desktop Game & Puzzle Engine in C / SDL 1.2',
      category: 'Systems',
      year: '2025',
      stack: ['C', 'SDL 1.2', 'Makefile', 'GCC'],
      repo: 'https://github.com/hamza1802/ascendance-esprit',
      live: null,
      image: null,
      metrics: 'SDL 1.2 Media Pipeline · Multi-Stage Mini-Games',
      summary:
        'Undergraduate 2D game written in C with SDL 1.2 at ESPRIT, featuring animated multi-state menus, character selection, SDL_mixer audio/SFX, riddle/quiz/puzzle stages, and persistent high-score leaderboards.',
      highlights: [
        'Finite state machine (EtatMenu) driving main menu, options, save/load, character select, and mini-games',
        'Full SDL 1.2 stack integrating SDL_image, SDL_ttf, and SDL_mixer sound channels',
        'Modular puzzle, riddle, and quiz stages compiled via GCC Makefile'
      ]
    },
    {
      id: 'JAVA',
      index: '13',
      name: 'JAVA OOP Labs',
      subtitle: 'Incremental Object-Oriented Engineering Labs (Prosit 1–10)',
      category: 'Systems',
      year: '2026',
      stack: ['Java', 'OOP', 'ESPRIT'],
      repo: 'https://github.com/hamza1802/JAVA',
      live: null,
      image: null,
      metrics: '10 Sequential Branches · ZooManagement Domain',
      summary:
        'Progressive Java Object-Oriented Programming coursework from ESPRIT organized across 10 sequential branches (prosit-1 through prosit-10), evolving the ZooManagement domain from basic console I/O to full OOP design.',
      highlights: [
        'Branch-per-lab progression covering encapsulation, inheritance, polymorphism, interfaces, and exceptions',
        'Validated console workflows and clean modular Java class hierarchies'
      ]
    },
    {
      id: 'bloc-c',
      index: '14',
      name: 'bloc-c.com',
      subtitle: 'Production Web Platform (Private Repository)',
      category: 'Web',
      year: '2026',
      stack: ['Web', 'Production', 'Private Repo'],
      repo: null,
      live: 'https://bloc-c.com',
      image: null,
      metrics: 'Live Production · Private Codebase',
      summary:
        'Live web project shipped and maintained at bloc-c.com under a private repository.',
      highlights: [
        'Production web deployment accessible at bloc-c.com',
        'Maintained in a private repository alongside client and internal tools'
      ]
    }
  ]
};
