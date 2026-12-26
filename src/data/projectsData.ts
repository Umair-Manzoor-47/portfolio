import { Project, ExperienceItem, EducationItem } from '../types';

export const PROJECTS_DATA: Project[] = [
  // 1. OTTERUS2D ENGINE & EDITOR
  {
    id: 'otterus2d',
    title: 'Otterus2D Engine & Editor',
    badgeLabel: 'Otterus2D Engine',
    subtitle: 'C++20 / OpenGL 4.5 2D Engine & Dockable Editor',
    shortSummary: '2D game engine and desktop editor built from scratch in C++20 and OpenGL 4.5.',
    category: 'systems',
    categoryLabel: 'Engines & Graphics',
    status: 'Active',
    year: '2026',
    role: 'Solo Author',
    coverImage: './media/otterus2d/editor_hero.jpg',
    bannerImage: './media/otterus2d/banner_scene.jpg',
    showcaseVideo: './media/otterus2d/showcase.mp4',
    showcaseVideoPoster: './media/otterus2d/editor_hero.jpg',
    showcaseVideoCaption: 'Live engine capture: dockable editor, tilemaps, 2D lighting, Box2D physics, and Lua scripting.',
    architectureDiagram: './media/otterus2d/architecture.svg',
    architectureCaption: 'Strict downward dependency flow across 7 static subsystems.',
    pillars: [
      {
        title: 'Batched 2D & Lighting.',
        image: './media/otterus2d/CozyScene.gif',
        text: 'OpenGL 4.5 batch renderer sorting sprites by texture and layer depth. Includes frustum culling and a dual-FBO 2D lighting pass.'
      },
      {
        title: 'Editor & Physics.',
        image: './media/otterus2d/pillar_physics.jpg',
        text: 'Dockable Dear ImGui IDE with offscreen viewport, tilemap editor, and runtime ECS inspector. Play mode runs on an isolated Box2D scene clone.'
      },
      {
        title: 'Lua 5.4 Scripting.',
        image: './media/otterus2d/pillar_lua.jpg',
        text: 'Sol3 bindings expose entities, input, physics callbacks, timers, and cameras to Lua. Gameplay iterates without recompiling C++.'
      }
    ],
    externalLinks: {
      github: 'https://github.com/Umair-Manzoor-47/Otterus2D',
      docs: 'https://github.com/Umair-Manzoor-47/Otterus2D-docs'
    },
    tags: ['C++20', 'OpenGL 4.5', 'EnTT ECS', 'Box2D 2.4', 'Lua 5.4', 'Dear ImGui', 'CMake / vcpkg'],
    metrics: [
      { label: 'Stack', value: 'C++20 / OpenGL 4.5' },
      { label: 'Modules', value: '7 Static Libs' },
      { label: 'Scripting', value: 'Lua 5.4 + Sol3' },
      { label: 'Physics / UI', value: 'Box2D 2.4 / ImGui' }
    ],
    deepDive: {
      overview: 'Built from scratch outside work to own every layer of a real-time engine — rendering, serialization, asset identity, and build boundaries.',
      keyArchitecture: [
        {
          title: '7 Isolated Static Libraries',
          detail: 'Rendering, Physics, Sound, Window, Filesystem, Utilities, and Logger sit strictly below Core and Editor. Zero cyclic dependencies.'
        },
        {
          title: 'Runtime ECS Reflection',
          detail: 'EnTT meta reflection drives both the ImGui inspector and JSON scene serialization from one source of truth.'
        },
        {
          title: '64-Bit UID Asset Database',
          detail: 'Sidecar .meta files track textures, audio, fonts, and scripts by stable UID with drag-and-drop hot reload.'
        },
        {
          title: 'Reproducible Tooling',
          detail: 'One-command CMake presets with vcpkg manifest mode.'
        }
      ],
      technicalTakeaways: [
        'Dedicated Sphinx/ReadTheDocs repository for architecture, ECS, and Lua references.'
      ]
    }
  },

  // 2. LITTLE KING UNCHAINED (STEAM PC)
  {
    id: 'little-king-unchained',
    title: 'Little King Unchained',
    badgeLabel: 'Little King (Steam)',
    subtitle: 'Commercial PC Release on Steam · Main Code Engineer',
    shortSummary: 'Main code engineer on a shipped Steam PC title — core gameplay systems, profiling, and release.',
    category: 'backend',
    categoryLabel: 'Shipped PC Title',
    status: 'Shipped on Steam',
    year: '2026',
    role: 'Main Code Engineer',
    coverImage: './media/little-king/header.jpg',
    bannerImage: './media/little-king/header.jpg',
    architectureDiagram: './media/little-king/architecture.svg',
    architectureCaption: 'Fixed-timestep loop, hierarchical state machines, object pools, and Steamworks.',
    pillars: [
      {
        title: 'Core Systems & HSM.',
        image: './media/little-king/screenshot1.jpg',
        text: 'Fixed-timestep gameplay loop with hierarchical state machines for player, AI, and UI. Input abstraction supports keyboard and gamepads cleanly.'
      },
      {
        title: 'GC & Frame Pacing.',
        image: './media/little-king/screenshot2.jpg',
        text: 'Eliminated per-frame heap allocations via object pools and struct events. Held steady 60 FPS without GC hitches.'
      },
      {
        title: 'Steam Launch.',
        image: './media/little-king/screenshot3.jpg',
        text: 'Owned engineering from prototype through Steam release (App ID 4681910), including Steamworks SDK integration and build packaging.'
      }
    ],
    externalLinks: {
      steam: 'https://store.steampowered.com/app/4681910/Little_King_Unchained/'
    },
    tags: ['C#', 'Unity', 'Systems Architecture', 'Memory Profiling', 'Steamworks', 'PC Release'],
    metrics: [
      { label: 'Platform', value: 'Steam (PC)' },
      { label: 'Role', value: 'Main Code Engineer' },
      { label: 'Scope', value: 'Prototype → Launch' },
      { label: 'Focus', value: 'Core Systems & Profiling' }
    ],
    deepDive: {
      overview: 'Owned core runtime architecture, frame-time profiling, and commercial PC release engineering.',
      keyArchitecture: [
        {
          title: 'Struct Event Payloads',
          detail: 'Replaced delegate/closure callbacks on hot paths with value-type event structs to eliminate boxing and GC churn.'
        },
        {
          title: 'Input Buffering Window',
          detail: 'Queued discrete frame-stamped inputs across fixed simulation steps so combat stays responsive under variable display refresh.'
        }
      ],
      technicalTakeaways: []
    }
  },

  // 3. HOLT MATCHING ENGINE
  {
    id: 'holt',
    title: 'Holt Matching Engine',
    badgeLabel: 'Holt Engine',
    subtitle: 'Deterministic C++20 Electronic Order Matching Engine',
    shortSummary: 'Zero-allocation C++20 matching engine with wait-free SPSC queues and O(1) intrusive order book.',
    category: 'systems',
    categoryLabel: 'Low-Latency Systems',
    status: 'Active WIP',
    year: '2026',
    role: 'Solo Author',
    coverImage: './media/holt/hero_terminal.svg',
    bannerImage: './media/holt/hero_terminal.svg',
    architectureDiagram: './media/holt/architecture.svg',
    architectureCaption: 'Wait-free SPSC ingress, cache-aligned matching core, intrusive pool, and zero-copy event bus.',
    pillars: [
      {
        title: 'Intrusive Order Book.',
        image: './media/holt/pillar1_orderbook.svg',
        text: 'Doubly-linked lists embedded directly in alignas(64) Order structs give O(1) inserts and O(1) cancels. Fixed-point int64_t pricing (scale 10000).'
      },
      {
        title: 'Zero-Heap Hot Path.',
        image: './media/holt/pillar2_latency.svg',
        text: 'Pre-allocated intrusive MemoryPool and monotonic PMR buffers eliminate new/delete during matching. Built with -fno-exceptions.'
      },
      {
        title: 'Cache-Isolated SPSC.',
        image: './media/holt/pillar3_ringbuffer.svg',
        text: 'Wait-free power-of-two ring buffer using acquire/release atomics. head_ and tail_ sit on separate 128-byte cache lines.'
      }
    ],
    externalLinks: {
      github: 'https://github.com/Umair-Manzoor-47/Holt'
    },
    tags: ['C++20', 'Lock-Free SPSC', 'Intrusive Lists', 'Memory Pool', 'PMR', 'Cache Alignment'],
    metrics: [
      { label: 'Hot-Path Heap', value: '0 Allocs' },
      { label: 'Concurrency', value: 'Wait-Free SPSC' },
      { label: 'Cancel', value: 'O(1) Intrusive' },
      { label: 'Padding', value: 'alignas(128)' }
    ],
    deepDive: {
      overview: 'Built from first principles to remove OS locks, heap allocations, floating-point drift, and false sharing from the matching path.',
      keyArchitecture: [
        {
          title: 'Order Semantics',
          detail: 'FIFO price-time priority supporting LIMIT, MARKET, IOC, FOK, GTC, STOP, STOP_LIMIT, POST_ONLY, and ICEBERG.'
        },
        {
          title: 'Zero-Copy Event Union Bus',
          detail: 'Trade, Fill, Rest, Cancel, and Reject records pack into trivially copyable unions with monotonic sequence numbers.'
        },
        {
          title: 'Compile-Time Contracts',
          detail: 'Strict static_assert layout checks (sizeof(Order) <= 128) under -Wall -Wextra -Wpedantic.'
        }
      ],
      technicalTakeaways: [
        'Next up: tick-to-trade microbenchmark harness and binary protocol gateway.'
      ]
    }
  },

  // 4. PRODUCTION AWS BACKEND & MOBILE SYSTEMS (ZNK / GENITEAM)
  {
    id: 'scary-teacher-titles',
    title: 'AWS Media Backend & Mobile Systems',
    badgeLabel: 'AWS & Live Systems',
    subtitle: 'ZnK / GenITeam · Production Systems (10M+ Downloads)',
    shortSummary: 'AWS S3/CloudFront video streaming, live telemetry, and C# GC profiling across 10M+ download apps.',
    category: 'backend',
    categoryLabel: 'Cloud & Production',
    status: 'Live (10M+ Downloads)',
    year: '2026 – Present',
    role: 'Software Engineer',
    coverImage: './media/scary-teacher/banner.jpg',
    bannerImage: './media/scary-teacher/banner.jpg',
    architectureDiagram: './media/scary-teacher/architecture.svg',
    architectureCaption: 'C# mobile client backed by AWS CloudFront CDN, S3 origin, auth/feed APIs, and telemetry.',
    pillars: [
      {
        title: 'AWS Media Streaming.',
        image: './media/scary-teacher/screenshot1.jpg',
        text: 'Built AWS S3 origin + CloudFront edge delivery for the Scary Teacher short-video app, covering feed APIs, auth, and persistence.'
      },
      {
        title: 'Live-Ops Telemetry.',
        image: './media/scary-teacher/banner.jpg',
        text: 'Shipped automated telemetry and client-server sync across apps totaling 10M+ downloads, catching regressions during peak traffic.'
      },
      {
        title: '60 FPS Mobile Profiling.',
        image: './media/scary-teacher/screenshot2.jpg',
        text: 'Cut C# runtime heap churn and GC spikes to hold 60 FPS within tight RAM and thermal limits on budget Android devices.'
      }
    ],
    externalLinks: {
      playStore: 'https://play.google.com/store/apps/details?id=com.zakg.scaryteacher.hellgame&hl=en',
      docs: 'https://play.google.com/store/apps/details?id=com.zakg.scaryteacher.reels.drama&hl=en'
    },
    tags: ['AWS S3 / CloudFront', 'C#', 'REST APIs', 'Telemetry', 'GC Profiling', 'Android / iOS'],
    metrics: [
      { label: 'Scale', value: '10M+ Downloads' },
      { label: 'Cloud', value: 'AWS S3 / CloudFront' },
      { label: 'Runtime', value: 'C# · 60 FPS' },
      { label: 'Scope', value: 'Backend & Profiling' }
    ],
    deepDive: {
      overview: 'Production engineering spanning AWS media delivery and memory-constrained mobile runtimes.',
      keyArchitecture: [
        {
          title: 'CDN Cache Strategy',
          detail: 'Configured CloudFront edge caching over S3 origins with paginated feed endpoints to cut cold-start playback latency.'
        },
        {
          title: 'Texture & Draw-Call Budgets',
          detail: 'Trimmed per-frame allocations, texture residency, and draw calls to keep older Android devices cool at 60 FPS.'
        }
      ],
      technicalTakeaways: []
    }
  },

  // 5. CUSTOM MEMORY ALLOCATORS
  {
    id: 'mem-allocator',
    title: 'Custom Memory Allocators',
    badgeLabel: 'Memory Allocators',
    subtitle: 'Deterministic C++20 Allocator Suite & Live Visualizer',
    shortSummary: 'Linear, Stack, Pool, and STL Tracking allocators in C++20 with Doctest tests and a Raylib visualizer.',
    category: 'systems',
    categoryLabel: 'Systems & Memory',
    status: 'Completed',
    year: '2026',
    role: 'Solo Author',
    coverImage: './media/mem-allocator/hero_visualizer.svg',
    bannerImage: './media/mem-allocator/hero_visualizer.svg',
    architectureDiagram: './media/mem-allocator/architecture.svg',
    architectureCaption: 'Linear, Stack, Pool, and STL TrackingAllocator<T> with Doctest and Raylib inspection.',
    pillars: [
      {
        title: 'Linear Bump Arena.',
        image: './media/mem-allocator/pillar1_arena.svg',
        text: 'Forward pointer bumping with std::align enforcement. O(1) allocation and single-instruction bulk reset for frame scratchpads.'
      },
      {
        title: 'Stack Marker Rollback.',
        image: './media/mem-allocator/pillar2_stack.svg',
        text: 'LIFO allocator with lightweight get_marker() snapshots and O(1) free_to_marker() unwinds for nested scopes.'
      },
      {
        title: 'Intrusive Chunk Pool.',
        image: './media/mem-allocator/pillar3_pool.svg',
        text: 'Embeds free-list pointers directly inside unused slots. Zero external metadata overhead and O(1) recycling.'
      }
    ],
    externalLinks: {
      github: 'https://github.com/Umair-Manzoor-47/Mem-Allocator'
    },
    tags: ['C++20', 'Custom Allocators', 'std::align', 'Doctest', 'CMake', 'Raylib'],
    metrics: [
      { label: 'Linear / Pool', value: 'O(1) Alloc & Free' },
      { label: 'Stack', value: 'O(1) Rollback' },
      { label: 'Pool Overhead', value: '0 External Bytes' },
      { label: 'Tooling', value: 'Doctest + Raylib' }
    ],
    deepDive: {
      overview: 'Four domain-specific C++20 allocators built for predictable latency, paired with live visual inspection of alignment and slot reuse.',
      keyArchitecture: [
        {
          title: 'STL TrackingAllocator<T>',
          detail: 'std::allocator_traits wrapper reporting live bytes, peak usage, and allocation counts for STL containers via thread-safe stats.'
        },
        {
          title: 'Raylib Memory Visualizer',
          detail: 'Renders live arena occupancy, alignment padding, stack markers, and pool free-list chains in real time.'
        },
        {
          title: 'Doctest Verification',
          detail: 'Covers alignment edge cases, arena exhaustion, cyclical pool reuse, and RAII leak invariants.'
        }
      ],
      technicalTakeaways: []
    }
  },

  // 6. ARCHETYPE ECS
  {
    id: 'ecs',
    title: 'Archetype ECS Runtime',
    badgeLabel: 'Archetype ECS',
    subtitle: 'Data-Oriented C++20 Entity Component System',
    shortSummary: 'Zero-dependency C++20 archetype ECS with contiguous columns, O(1) swap-and-pop, and variadic queries.',
    category: 'systems',
    categoryLabel: 'Data-Oriented Design',
    status: 'Core Complete',
    year: '2026',
    role: 'Solo Author',
    coverImage: './media/ecs/hero_runtime.svg',
    bannerImage: './media/ecs/hero_runtime.svg',
    architectureDiagram: './media/ecs/architecture.svg',
    architectureCaption: 'Sparse EntityRegistry mapping handles to dense parallel ComponentColumn tables.',
    pillars: [
      {
        title: 'Contiguous Columns.',
        image: './media/ecs/pillar1_columns.svg',
        text: 'Entities with matching signatures share one Archetype table of parallel ComponentColumn buffers — flat memory sweeps, no pointer chasing.'
      },
      {
        title: 'O(1) Swap-and-Pop.',
        image: './media/ecs/pillar2_swap_pop.svg',
        text: 'Deletion swaps the tail row into the vacated slot across every column and updates the moved entity handle in O(1).'
      },
      {
        title: 'Variadic Queries.',
        image: './media/ecs/pillar3_queries.svg',
        text: 'Compile-time ComponentID<T> without RTTI. Matches signatures via std::ranges::includes and iterates directly over typed pointers.'
      }
    ],
    externalLinks: {
      github: 'https://github.com/Umair-Manzoor-47/ECS'
    },
    tags: ['C++20', 'Data-Oriented Design', 'Type Erasure', 'Variadic Templates', 'Raylib'],
    metrics: [
      { label: 'Layout', value: 'Parallel SoA' },
      { label: 'Removal', value: 'O(1) Swap & Pop' },
      { label: 'Type IDs', value: 'Compile-Time' },
      { label: 'Core Deps', value: 'None' }
    ],
    deepDive: {
      overview: 'Standalone C++20 archetype ECS inspired by Unity DOTS and Flecs, built to keep CPU L1/L2 caches hot under large entity counts.',
      keyArchitecture: [
        {
          title: 'Type-Erased Columns',
          detail: 'Raw aligned buffers with explicit move/destruct hooks — zero virtual calls inside hot query loops.'
        },
        {
          title: 'Sparse Registry',
          detail: '32-bit Entity handles map to {archetype*, row} so external references survive dense row swaps.'
        },
        {
          title: 'Diagnostics & Tests',
          detail: 'Includes a Raylib HUD with per-system microsecond timings and a Sandbox unit test suite.'
        }
      ],
      technicalTakeaways: []
    }
  },

  // 7. ENSEMBLE UI CONTRIBUTION
  {
    id: 'ensemble',
    title: 'EnsembleUI Framework',
    badgeLabel: 'Ensemble Runtime',
    subtitle: 'Open-Source Declarative Runtime · Remote (NY)',
    shortSummary: '1 year remote on the open-source Flutter/Dart declarative runtime — render caching, async streams, and Melos packages.',
    category: 'opensource',
    categoryLabel: 'Open Source & Remote',
    status: '1 Year (Remote)',
    year: '2025',
    role: 'Jr. Software Engineer (Remote)',
    coverImage: './media/ensemble/hero_runtime.svg',
    bannerImage: './media/ensemble/hero_runtime.svg',
    architectureDiagram: './media/ensemble/architecture.svg',
    architectureCaption: 'YAML DSL parsed into reactive scopes and render-cached Flutter widgets across iOS, Android, and Web.',
    pillars: [
      {
        title: 'Declarative Runtime.',
        image: './media/ensemble/pillar1_declarative.svg',
        text: 'Maintained core subsystems parsing server-driven YAML into native Flutter trees, adding widgets, auth flows, and accessibility.'
      },
      {
        title: 'Render Caching.',
        image: './media/ensemble/pillar2_drawcall.svg',
        text: 'Cut unnecessary widget rebuilds and draw-call overhead via finer-grained render caching and async backend-to-widget streams.'
      },
      {
        title: 'Melos Monorepo.',
        image: './media/ensemble/pillar3_monorepo.svg',
        text: 'Maintained auth, networking, and storage packages across iOS, Android, and Web. Authored reference apps used by 100+ external devs.'
      }
    ],
    externalLinks: {
      github: 'https://github.com/EnsembleUI/ensemble'
    },
    tags: ['Flutter / Dart', 'Declarative UI', 'Async Runtimes', 'Melos Monorepo', 'Open Source'],
    metrics: [
      { label: 'Tenure', value: '1 Year (Remote)' },
      { label: 'Adoption', value: '100+ Devs' },
      { label: 'Targets', value: 'iOS / Android / Web' },
      { label: 'Repo', value: 'Melos Monorepo' }
    ],
    deepDive: {
      overview: 'Remote engineering on an open-source YAML-to-native Flutter runtime.',
      keyArchitecture: [
        {
          title: 'Dirty-Element Isolation',
          detail: 'Scoped reactive state boundaries so backend stream updates only rebuild affected subtrees.'
        },
        {
          title: 'Cross-Package Contracts',
          detail: 'Shared typed interfaces across auth, HTTP, and local storage packages to prevent version drift in the monorepo.'
        }
      ],
      technicalTakeaways: []
    }
  }
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    company: 'ZnK / GenITeam',
    companyUrl: 'https://geniteam.com/',
    role: 'Software Engineer',
    location: 'Lahore, Pakistan',
    period: '01/2026 – Present',
    current: true,
    description: '',
    highlights: [
      'Built AWS S3 + CloudFront video streaming and telemetry across live apps (10M+ downloads).',
      'Main code engineer on Little King Unchained (Steam): core systems, GC profiling, Steamworks, and PC release.',
      'Eliminated hot-loop C# heap allocations to hold 60 FPS on budget Android hardware.',
      'Shipped automated telemetry and client-server sync to lower live-ops error rates.'
    ],
    tags: ['C#', 'AWS S3 / CloudFront', 'Performance Profiling', 'Steam Release', 'Live-Ops']
  },
  {
    company: 'EnsembleUI',
    companyUrl: 'https://ensembleui.com/',
    role: 'Jr. Software Engineer (Remote)',
    location: 'New York, USA (Remote)',
    period: '01/2025 – 12/2025',
    description: '',
    highlights: [
      'Reduced draw calls and rebuilds in the Flutter/Dart declarative runtime via render caching and async streams.',
      'Authored reference architectures adopted by 100+ external mobile developers.',
      'Maintained auth, networking, accessibility, and storage packages in a Melos monorepo.'
    ],
    tags: ['Flutter', 'Dart', 'Declarative UI', 'Async Runtimes', 'Melos']
  },
  {
    company: 'UET Game Studio',
    companyUrl: 'https://uet.edu.pk/',
    role: 'Software Engineer Intern',
    location: 'Lahore, Pakistan',
    period: '09/2024 – 12/2024',
    description: '',
    highlights: [
      'Built low-latency VR interaction and physics sync under strict mobile thermal and memory budgets.',
      'Cut GPU draw calls by 35% via batching and vertex layout optimization; shipped 2 apps (10K+ downloads).'
    ],
    tags: ['VR Systems', 'GPU Batching', 'C#', 'Mobile Optimization']
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'BS Computer Science',
    institution: 'University of Engineering & Technology (UET)',
    institutionUrl: 'https://uet.edu.pk/',
    location: 'Lahore, Pakistan',
    period: '10/2020 – 10/2024',
    details: [
      'Operating Systems · Computer Architecture · Distributed Systems · Algorithms · Networks · Databases'
    ]
  }
];

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['C++20', 'C#', 'Rust', 'Dart', 'Lua', 'Java', 'C', 'SQL']
  },
  {
    category: 'Systems & Engines',
    skills: ['Custom Game Engines', 'Archetype ECS', 'Custom Allocators', 'Lock-Free SPSC', 'GC & Memory Profiling']
  },
  {
    category: 'Backend & Cloud',
    skills: ['AWS (S3, CloudFront)', 'REST APIs', 'Client-Server Sync', 'Live Telemetry']
  },
  {
    category: 'Graphics & Tooling',
    skills: ['OpenGL 4.5', 'Unity', 'Box2D', 'Dear ImGui', 'CMake / vcpkg', 'Git', 'Flutter', 'Raylib']
  }
];
