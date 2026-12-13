/**
 * Portfolio Data Store — Eugene F. Flores II
 * Structured source of truth for Featured Monitor Showcase, 11 Recent Projects,
 * 5 All Experiences, 5 Awards & Certificates, and 6 Core Tools.
 */
(function () {
  "use strict";

  window.PORTFOLIO_DATA = {
    projects: [
      {
        id: "pawpos",
        title: "PawPOS Platform",
        badgeLabel: "OFFLINE POS",
        shortTag: "RETAIL POS · TYPESCRIPT & SQLITE",
        summary: "Offline-first retail POS, atomic SQLite ledger & React Native client",
        thumb: "Assets/images/thumbs/pawpos.jpg",
        monitorMedia: "Assets/images/pawpos-banner-16x9.jpg",
        featuredInCycle: true,
        category: "Business App",
        year: "2026",
        role: "Solo Full-Stack & Systems Engineer",
        stack: ["TypeScript", "React Native", "SQLite", "State Machine", "Google Play"],
        problem:
          "Retail counters in low-connectivity storefronts lose sales or corrupt inventory counts when checkout relies on flaky cloud requests.",
        solution:
          "Built an offline-first checkout state machine (Draft -> Tendered -> Commit / Void) backed by an atomic local SQLite ledger so split-tender receipts and stock deductions commit deterministically without double-writes.",
        outcome:
          "Production-ready mobile POS architecture with 100% client code ownership and zero vendor lock-in.",
        ctaLabel: "Discuss Similar System →",
        ctaHref: "#contact",
        isExternal: false
      },
      {
        id: "langit-lupa",
        title: "Langit Lupa: Office Wars",
        badgeLabel: "STEAM SHIPPED",
        shortTag: "STEAM COMMERCIAL RELEASE · UNITY C#",
        summary: "Commercial Steam multiplayer title (App 3428410) — C# gameplay & architecture",
        thumb: "Assets/images/thumbs/langit-lupa.jpg",
        monitorMedia: "Assets/images/LangitLupa.png",
        featuredInCycle: true,
        category: "Commercial Game",
        year: "2025 — Present",
        role: "C# Unity Programmer · NinetySix Studios",
        stack: ["Unity C#", "Observer Pattern", "Factory Pattern", "Scriptable Objects", "Reflection"],
        problem:
          "Multiplayer party combat scales poorly when character abilities, lobby states, and progression hooks are tightly coupled in monolithic scripts.",
        solution:
          "Co-engineered core player interactions and combat systems using Observer, Factory, Service Locator, SOAP, and custom reflection-based editor tooling for NinetySix Studios.",
        outcome:
          "Shipped commercially on Steam (App 3428410) with snappy physics-driven movement and designer-friendly tuning.",
        ctaLabel: "View on Steam ↗",
        ctaHref: "https://store.steampowered.com/app/3428410/Langit_Lupa_Office_Wars/",
        isExternal: true
      },
      {
        id: "fruited-to-fight",
        title: "Fruited to Fight",
        badgeLabel: "2ND PLACE JAM",
        shortTag: "2ND PLACE JUDGES' PICK · UNITY C#",
        summary: "Pixel Forge Jam 2026 (2nd Place Judges' Pick) — Modular combat & game feel",
        thumb: "Assets/images/thumbs/fruited-to-fight.jpg",
        monitorMedia: "Assets/images/fruited_to_Fite.png",
        featuredInCycle: true,
        category: "Awarded Roguelite",
        year: "2026",
        role: "Gameplay Programmer · One-Week Jam Sprint",
        stack: ["Unity C#", "State Machines", "Procedural Runs", "Audio-Visual Hitstop"],
        problem:
          "Fast-paced 2D roguelites feel weightless without tight combat feedback and clean upgrade modularity during a one-week sprint.",
        solution:
          "Built modular upgrade hooks, procedural run parameters, boss phase state machines, and responsive hitstop impact frames.",
        outcome:
          "Awarded 2nd Place Judges' Pick out of 45+ entries at Pixel Forge Jam 2026.",
        ctaLabel: "Play on itch.io ↗",
        ctaHref: "https://huge-games.itch.io/fruited-to-fight",
        isExternal: true
      },
      {
        id: "m2vex",
        title: "M2VEX Virtual Campus",
        badgeLabel: "FMV CLIENT",
        shortTag: "CLIENT THESIS BUILD · UNITY FMV",
        summary: "Solo-engineered 2024 FMV architectural tour & streamed campus navigation",
        thumb: "Assets/images/thumbs/m2vex.jpg",
        monitorMedia: "Assets/images/gifs/M2VEX.gif",
        featuredInCycle: true,
        category: "Interactive Software",
        year: "2024",
        role: "Solo C# Unity Developer · Mapúa MCM",
        stack: ["Unity C#", "FMV Playback", "Branching Nodes", "UI Navigation"],
        problem:
          "Prospective students and visitors needed an authentic walkthrough of Mapúa Malayan Colleges Mindanao without heavy 3D hardware requirements.",
        solution:
          "Engineered a responsive Full-Motion Video playback graph with seamless branching path-selection nodes and lightweight UI navigation.",
        outcome:
          "Delivered solo client and thesis software enabling smooth interactive campus exploration.",
        ctaLabel: "See HuGe itch.io Portfolio ↗",
        ctaHref: "https://huge-games.itch.io/",
        isExternal: true
      },
      {
        id: "fruited-to-return",
        title: "Fruited to Return",
        badgeLabel: "48HR JAM",
        shortTag: "48-HOUR GAME JAM · UNITY C#",
        summary: "2D precision platformer with roguelite elements, tuned in a 48-hour jam",
        thumb: "Assets/images/thumbs/fruited-to-return.jpg",
        monitorMedia: "Assets/images/gifs/FruitedToReturn.gif",
        featuredInCycle: true,
        category: "Precision Platformer",
        year: "2024",
        role: "Gameplay & Controls Programmer",
        stack: ["Unity C#", "2D Physics", "Coyote Time", "Input Buffering"],
        problem:
          "Precision platformers built under 48-hour constraints often suffer from stiff jumps and unforgiving collision edges.",
        solution:
          "Implemented responsive input buffering, coyote-time forgiveness, variable jump cutoffs, and roguelite loop progression.",
        outcome:
          "Completed and published playable precision platformer build within 48 hours.",
        ctaLabel: "Play on itch.io ↗",
        ctaHref: "https://huge-games.itch.io/fruited-to-return",
        isExternal: true
      },
      {
        id: "cat-connect",
        title: "Cat Connect",
        badgeLabel: "COZY SIM",
        shortTag: "COZY CAFÉ SIM · UNITY C#",
        summary: "Pixel-art café sim featuring resource loops, furniture expansion & customer flow",
        thumb: "Assets/images/thumbs/cat-connect.jpg",
        monitorMedia: "Assets/images/gifs/CatConnect.gif",
        featuredInCycle: false,
        category: "Simulation Game",
        year: "2024",
        role: "Systems & Simulation Programmer",
        stack: ["Unity C#", "Economy Loop", "Tile Grid", "Customer AI"],
        problem:
          "Simulation games break immersion if seating queues, furniture placement, and resource ticks fall out of sync.",
        solution:
          "Structured deterministic tick updates for table occupancy, cafe upgrades, and clean UI order feedback.",
        outcome:
          "Delivered smooth pixel-art simulation slice with expandable cafe layout mechanics.",
        ctaLabel: "See HuGe itch.io Portfolio ↗",
        ctaHref: "https://huge-games.itch.io/",
        isExternal: true
      },
      {
        id: "michelle",
        title: "Michelle",
        badgeLabel: "TOP 10 HORROR",
        shortTag: "SCREAM SECRETS TOP 10 · GODOT GDSCRIPT",
        summary: "Psychological 2D horror with dynamic event triggers & atmospheric lighting",
        thumb: "Assets/images/thumbs/michelle.jpg",
        monitorMedia: "Assets/images/gifs/Michelle.gif",
        featuredInCycle: true,
        category: "2D Horror",
        year: "2024",
        role: "Godot Gameplay & Lighting Developer",
        stack: ["Godot Engine", "GDScript", "2D Lighting", "Dialogue Events"],
        problem:
          "2D psychological horror relies on tight pacing between narrative beats, lighting cues, and audio scares.",
        solution:
          "Programmed modular story trigger zones, Godot 2D atmospheric shadows, and branching dialogue pacing.",
        outcome:
          "Placed Top 10 in Scream Secrets 2024 global horror jam.",
        ctaLabel: "Play on itch.io ↗",
        ctaHref: "https://huge-games.itch.io/michelle",
        isExternal: true
      },
      {
        id: "plate-pals",
        title: "Plate Pals",
        badgeLabel: "GODOT SIM",
        shortTag: "DELIVERY SIM · GODOT GDSCRIPT",
        summary: "2D pixel-art delivery sim with active orders, quotas & timers",
        thumb: "Assets/images/thumbs/plate-pals.jpg",
        monitorMedia: "Assets/images/gifs/PlatePals.gif",
        featuredInCycle: false,
        category: "2D Simulation",
        year: "2024",
        role: "Godot Systems Programmer",
        stack: ["Godot Engine", "GDScript", "Order Queue", "Quota Loop"],
        problem:
          "Kitchen and delivery arcade loops require readable order tracking without overwhelming HUD clutter.",
        solution:
          "Built clear visual quota timers, dynamic ticket generation, and snappy courier movement in Godot.",
        outcome:
          "Shipped a complete arcade delivery prototype published on itch.io.",
        ctaLabel: "Play on itch.io ↗",
        ctaHref: "https://huge-games.itch.io/plate-pals",
        isExternal: true
      },
      {
        id: "friggs-grill",
        title: "Frigg's Grill n Thrill",
        badgeLabel: "TOP 30 JAM",
        shortTag: "SCREAM JAM TOP 30 / 500 · UNITY C#",
        summary: "Restaurant-cooking horror game — Top 30 placement in Scream Jam 2024",
        thumb: "Assets/images/thumbs/friggs-grill.jpg",
        monitorMedia: "Assets/images/gifs/FriggsGrillnThrill.gif",
        featuredInCycle: true,
        category: "Horror Cooking",
        year: "2024",
        role: "Unity Gameplay Programmer",
        stack: ["Unity C#", "Cooking Stations", "Horror Pacing", "UI HUD"],
        problem:
          "Combining multitasking grill mechanics with rising horror tension demands crystal-clear station interactions.",
        solution:
          "Engineered interactive grill states, customer order timers, and escalating audio-visual threat triggers.",
        outcome:
          "Placed Top 30 out of 500+ submissions in Scream Jam 2024.",
        ctaLabel: "Play on itch.io ↗",
        ctaHref: "https://huge-games.itch.io/friggs-grill-n-thrill",
        isExternal: true
      },
      {
        id: "sherlock-science",
        title: "Sherlock Science",
        badgeLabel: "EDU GAME",
        shortTag: "EDUCATIONAL GAME · UNITY C#",
        summary: "Point-and-click science game built around item discovery & visual clues",
        thumb: "Assets/images/thumbs/sherlock-science.jpg",
        monitorMedia: "Assets/images/SherlockScience.png",
        featuredInCycle: false,
        category: "Educational",
        year: "2024",
        role: "Unity UI & Systems Developer",
        stack: ["Unity C#", "Point & Click", "Inventory", "Visual Explanations"],
        problem:
          "Students disengage from static science quizzes when concepts lack interactive visual investigation.",
        solution:
          "Built clickable specimen inspection scenes pairing discovered lab tools with clear visual explanations.",
        outcome:
          "Delivered an interactive point-and-click educational title in Unity.",
        ctaLabel: "See HuGe itch.io Portfolio ↗",
        ctaHref: "https://huge-games.itch.io/",
        isExternal: true
      },
      {
        id: "blacksmith-sim",
        title: "Blacksmith Shop Simulation",
        badgeLabel: "SHOP SIM",
        shortTag: "SHOP SIMULATION · UNITY C#",
        summary: "Manage smelters, craft weapons, fulfill orders & expand a blacksmith shop",
        thumb: "Assets/images/thumbs/blacksmith-sim.jpg",
        monitorMedia: "Assets/images/Blacksmith.png",
        featuredInCycle: false,
        category: "Shop Simulation",
        year: "2023",
        role: "Unity Systems Developer",
        stack: ["Unity C#", "Crafting Loops", "Order Fulfillment", "Shop Economy"],
        problem:
          "Resource-to-craft loops can stall if smelter timers, ore stock, and weapon orders lack clear state progression.",
        solution:
          "Created interconnected smelter timers, recipe crafting queues, and progression upgrades for shop throughput.",
        outcome:
          "Completed core craft-and-sell simulation architecture in Unity.",
        ctaLabel: "See HuGe itch.io Portfolio ↗",
        ctaHref: "https://huge-games.itch.io/",
        isExternal: true
      }
    ],

    experiences: [
      {
        company: "Versassist",
        role: "AI-Assisted Game Developer · Part-time",
        period: "2026 — Present",
        tone: "mint",
        summary:
          "C# gameplay development leveraging AI-accelerated production workflows with Claude, GPT, and Gemini Agents; shipping reactive UI panels, core game systems end-to-end, and 3D pipelines.",
        link: ""
      },
      {
        company: "NinetySix Studios",
        role: "C# Unity Programmer · Freelance",
        period: "2025 — Present",
        tone: "ochre",
        summary:
          "Co-developed modular combat, lobby & progression mechanics for commercial Steam release Langit Lupa: Office Wars using Observer, Factory, Service Locator, SOAP, and reflection editor tooling.",
        link: "https://store.steampowered.com/app/3428410/Langit_Lupa_Office_Wars/"
      },
      {
        company: "Mapúa Malayan Colleges Mindanao",
        role: "C# Unity Developer · Client & Thesis",
        period: "2024",
        tone: "sky",
        summary:
          "Engineered M2VEX solo: an interactive virtual campus tour powered by Full-Motion Video playback, custom UI navigation, and branching campus path-selection nodes.",
        link: ""
      },
      {
        company: "Unity C# Game Jams",
        role: "Gameplay & Systems Programmer",
        period: "2023 — Present",
        tone: "cream",
        summary:
          "Prototyped mechanics, tuned character physics, and shipped playable 48–72 hour and 1-week jam titles including Fruited to Fight (2nd Place), Fruited to Return, and Frigg's Grill n Thrill (Top 30).",
        link: "https://huge-games.itch.io/"
      },
      {
        company: "Godot & GDScript Game Jams",
        role: "2D Mechanics & Lighting Developer",
        period: "2023 — Present",
        tone: "cream",
        summary:
          "Built 2D event triggers, atmospheric lighting shaders, dialogue systems, and delivery simulation loops in Godot for Scream Secrets Top 10 entry Michelle and Plate Pals.",
        link: "https://huge-games.itch.io/michelle"
      }
    ],

    awards: [
      {
        id: "pixel-forge-2026",
        badge: "OFFICIAL CERTIFICATE · 2026",
        title: "Pixel Forge Game Jam — 2nd Place",
        description:
          "Judges' Pick out of 45+ entries for Fruited to Fight. Engineered modular combat upgrades, boss phase state machines, and responsive audio-visual hitstop in a one-week sprint.",
        image: "Assets/images/Certificate_of_Achievement_Pixel_Forge_Jam_2026_1.png",
        imageWidth: 2000,
        imageHeight: 1414,
        alt: "Pixel Forge Jam 2026 Certificate of Achievement awarding Eugene F. Flores II 2nd Place Judges' Pick"
      },
      {
        id: "csharp-fundamentals-2026",
        badge: "OFFICIAL CERTIFICATE · NOV 2026",
        title: "C# Fundamentals — Certificate of Completion",
        description:
          "Earned Certification ID pxBWbz-csharp-dAHyUu on November 8, 2026 (signed by Kevin Spektor, CTO), validating core C# types, control flow, and object-oriented fundamentals.",
        image: "Assets/images/Certificate_CSharp_Fundamentals.png",
        imageWidth: 1600,
        imageHeight: 1128,
        alt: "C# Fundamentals Certificate of Completion awarded to Eugene F. Flores II on November 8, 2026"
      },
      {
        id: "scream-jams-2024",
        badge: "DUAL GLOBAL PLACEMENT · 2024",
        title: "Scream Jam Top 30 & Scream Secrets Top 10",
        description:
          "Placed Top 30 out of 500+ submissions in Scream Jam 2024 (Frigg's Grill n Thrill, Unity) and Top 10 in Scream Secrets 2024 (Michelle, Godot).",
        icon: "trophy",
        link: "https://huge-games.itch.io/michelle"
      },
      {
        id: "chronigma-qa",
        badge: "UPWORK CLIENT CONTRACT",
        title: "Chronigma — Steam Playtest & QA Audit",
        description:
          "Tested the commercial Steam build on a three-hour turnaround, delivering prioritized blocker reproduction sheets and gameplay pacing design reports.",
        image: "Assets/images/Chronigma.jpg",
        imageWidth: 616,
        imageHeight: 353,
        alt: "Chronigma Steam game QA audit artwork"
      },
      {
        id: "internet-cafe-prototype",
        badge: "UPWORK CLIENT · 7-DAY SPRINT",
        title: "Not So Legal Internet Cafe — Unity Prototype",
        description:
          "Delivered an organized core mechanics prototype for a commercial Upwork client in seven days with extensible C# systems architecture.",
        icon: "code"
      }
    ],

    tools: [
      {
        name: "Unity C#",
        detail: "Gameplay Architecture, SOAP",
        iconType: "img",
        iconSrc: "Assets/images/UnityIcon.png"
      },
      {
        name: "Godot Engine",
        detail: "GDScript, Rapid Prototypes",
        iconType: "img",
        iconSrc: "Assets/images/GodotIcon.png"
      },
      {
        name: "TypeScript",
        detail: "React Native, Retail POS",
        iconType: "svg",
        svgKey: "typescript"
      },
      {
        name: "AI Workflows",
        detail: "Claude, GPT, Gemini Agents",
        iconType: "svg",
        svgKey: "ai"
      },
      {
        name: "Figma",
        detail: "Design Systems, Handoff",
        iconType: "img",
        iconSrc: "Assets/images/Figma.png"
      },
      {
        name: "Google Play",
        detail: "Store Console, Android Releases",
        iconType: "svg",
        svgKey: "googleplay"
      }
    ]
  };
})();
