/**
 * Nexio AI - Autonomous Image Intelligence Engine
 * Analyzes topic keywords, selects context-matched high-resolution imagery,
 * applies WebP/CDN compression parameters, and positions images across website layout slots.
 */

import { getDomainKnowledge } from './domainKnowledge.js';

// Curated high-resolution professional Unsplash image pools with semantic tagging
const IMAGE_CATALOG = {
  // 0. AI AGENT WEBSITE CREATOR
  agent: {
    hero: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Voice & Text Direct Synthesis",
        desc: "Speak or type any concept in plain language. Nexio AI interprets intent and constructs fully responsive web applications in seconds.",
        url: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Autonomous Image Intelligence",
        desc: "Zero user uploads required. Nexio AI analyzes your topic, finds context-matched high-res images, and optimizes them in WebP automatically.",
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Dual Landing & Multi-Page Modes",
        desc: "Seamlessly generates high-converting single landing pages or true multi-page portals with interactive accordions, forms, and navigation.",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Nexio Autonomous Engine",
        role: "Core AI Web Synthesizer",
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Dr. Aris Vance",
        role: "Chief AI Orchestrator",
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80",
  },

  // 1. CAFE & RESTAURANT
  cafe: {
    hero: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Artisan Roasting",
        desc: "Single-origin beans ethically sourced and freshly roasted in-house daily.",
        url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Handcrafted Pastries",
        desc: "Flaky croissants, sourdough toasts, and delicate organic delicacies.",
        url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Cozy Workspace",
        desc: "High-speed gigabit Wi-Fi, ambient jazz, and relaxed ergonomic seating.",
        url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Mateo Rossi",
        role: "Head Barista & Roaster",
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Elena Chen",
        role: "Pastry Chef",
        url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80",
  },

  // 2. TECH & SAAS / AI
  tech: {
    hero: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Autonomous Agents",
        desc: "Self-orchestrating intelligent models that automate complex engineering workflows.",
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Real-time Analytics",
        desc: "Sub-millisecond data pipeline streaming billions of telemetry events securely.",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Zero-Trust Cloud",
        desc: "End-to-end encrypted microservices architecture with military-grade compliance.",
        url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Dr. Aris Vance",
        role: "Chief AI Architect",
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Sophia Sterling",
        role: "VP of Product Engineering",
        url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80",
  },

  // 3. CYBERSECURITY
  cyber: {
    hero: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Threat Intelligence",
        desc: "24/7 AI-driven behavioral defense neutralizing zero-day vulnerabilities in real time.",
        url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Penetration Testing",
        desc: "Elite ethical hacking simulating state-level adversary attack vectors.",
        url: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Compliance & Governance",
        desc: "Automated continuous audits for SOC2, HIPAA, ISO 27001 and GDPR standards.",
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Marcus Thorne",
        role: "Chief Information Security Officer",
        url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Zoe Alvarez",
        role: "Lead Threat Hunter",
        url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80",
  },

  // 4. FITNESS & GYM
  fitness: {
    hero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "High-Intensity Training",
        desc: "Metabolic conditioning and progressive overload regimens tailored to your goals.",
        url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Personalized Coaching",
        desc: "1-on-1 certified master coaching, biometric tracking, and custom nutrition programs.",
        url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Cryo & Recovery Spa",
        desc: "Infrared saunas, cold plunges, and sports massage therapy for maximum rejuvenation.",
        url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Jaxson Hayes",
        role: "Elite Performance Director",
        url: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Maya Sterling",
        role: "Nutritionist & Mobility Coach",
        url: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1600&q=80",
  },

  // 5. REAL ESTATE & ARCHITECTURE
  realestate: {
    hero: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Luxury Estates",
        desc: "Curated architectural masterpieces situated in premier coastal and mountain sanctuaries.",
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Bespoke Architecture",
        desc: "Custom visionary residential design blending sustainability with timeless modernist aesthetics.",
        url: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Private Portfolio Advisory",
        desc: "Discreet off-market acquisitions and global real asset portfolio management.",
        url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Julian Vance",
        role: "Principal Architect & Founder",
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Claire Delacroix",
        role: "Managing Director, Luxury Sales",
        url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
  },

  // 6. HEALTHCARE & CLINIC / DOCTOR
  medical: {
    hero: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Preventive Care",
        desc: "Comprehensive biomarker diagnostics, genetic screening, and personalized longevity planning.",
        url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Specialized Medicine",
        desc: "Board-certified specialists delivering evidence-based clinical treatments with empathy.",
        url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Advanced Surgery & Rehab",
        desc: "Minimally invasive surgical procedures supported by robotic precision technology.",
        url: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Dr. Evelyn Reed, MD",
        role: "Chief Medical Officer",
        url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Dr. Jonathan Kim, MD",
        role: "Head of Cardiology",
        url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1600&q=80",
  },

  // 7. LAW FIRM & LEGAL
  legal: {
    hero: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Corporate Governance",
        desc: "Mergers & acquisitions, cross-border restructuring, and private equity counsel.",
        url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Commercial Litigation",
        desc: "High-stakes trial advocacy, dispute mediation, and appellate representation.",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Intellectual Property",
        desc: "Global patent portfolios, trademark enforcement, and technology transfer.",
        url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Arthur Pendelton, Esq.",
        role: "Senior Managing Partner",
        url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Victoria Hastings",
        role: "Partner, IP & Tech Law",
        url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
  },

  // 8. LUXURY FASHION & E-COMMERCE
  fashion: {
    hero: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Haute Couture",
        desc: "Hand-tailored garments made with regenerative Italian silks and cruelty-free fibers.",
        url: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Seasonal Capsule",
        desc: "Limited-edition timeless wardrobes designed for effortless elegance and travel.",
        url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Private Atelier Fitting",
        desc: "Personal bespoke styling sessions and customized silhouette consultations.",
        url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Camille Laurent",
        role: "Creative Director",
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "David Kross",
        role: "Master Tailor",
        url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
  },

  // 9. CREATIVE AGENCY / DESIGN STUDIO
  agency: {
    hero: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Brand Identity",
        desc: "Complete visual design systems, typography guidelines, and distinctive brand narratives.",
        url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "UI/UX & Product Design",
        desc: "Human-centric digital experiences engineered for world-class engagement and conversions.",
        url: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "3D Motion & Visual Effects",
        desc: "Cutting-edge WebGL, cinematic renders, and dynamic micro-animations.",
        url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      {
        name: "Liam O'Connor",
        role: "Design Lead & Partner",
        url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Aria Thorne",
        role: "Brand Strategist",
        url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
      },
    ],
    cta: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
  },

  // 10. FOOD ORDER & DELIVERY
  foodorder: {
    hero: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Restaurant Food Ordering",
        desc: "Browse menus, customize orders, and checkout in seconds from 500+ restaurant partners.",
        url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "30-Min Express Delivery",
        desc: "Live GPS driver tracking and smart routing for guaranteed hot delivery.",
        url: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Meal Prep & Subscriptions",
        desc: "Weekly curated meal boxes crafted by nutritionists with fresh locally sourced ingredients.",
        url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Arjun Mehta", role: "Co-Founder & CEO", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
      { name: "Priya Sharma", role: "Head of Logistics", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1600&q=80",
  },

  // 11. PHOTOGRAPHY STUDIO
  photography: {
    hero: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Wedding Photography",
        desc: "Full-day documentary wedding coverage with cinematic editing and premium album design.",
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Portrait & Lifestyle",
        desc: "Professional headshots, family portraits, and personal branding sessions.",
        url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Commercial Photography",
        desc: "Brand campaigns, product catalogs, and advertising photography.",
        url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Elena Vasquez", role: "Lead Photographer & Founder", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
      { name: "Mikhail Orlov", role: "Second Shooter", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80",
  },

  // 12. EDUCATION & SCHOOL
  education: {
    hero: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "K-12 Academic Programs",
        desc: "Rigorous IB and STEM-focused curricula across primary, middle, and high school divisions.",
        url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Online & Hybrid Learning",
        desc: "Live virtual classrooms, recorded lectures, and AI-assisted tutoring available globally.",
        url: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "University Entrance Coaching",
        desc: "SAT/ACT prep, Ivy League counseling, and scholarship identification programs.",
        url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Dr. Sarah Mitchell", role: "Principal & Academic Director", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
      { name: "Prof. James Okafor", role: "Head of STEM Innovation", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80",
  },

  // 13. ECOMMERCE / ONLINE STORE
  ecommerce: {
    hero: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Electronics & Gadgets",
        desc: "Latest smartphones, laptops, smart home devices, and accessories at the best prices.",
        url: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Fashion & Lifestyle",
        desc: "Designer brands, sustainable collections, shoes, bags, and seasonal wardrobe essentials.",
        url: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Home & Living",
        desc: "Artisan furniture, smart appliances, luxury bedding, and statement décor pieces.",
        url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Marcus Lee", role: "CEO & Co-Founder", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
      { name: "Sophia Kim", role: "Head of Merchandising", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
  },

  // 14. WEDDING PLANNER
  wedding: {
    hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Full Wedding Planning",
        desc: "End-to-end coordination from engagement to honeymoon.",
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Floral & Décor Design",
        desc: "Lush floral installations, centerpieces, and ceremony arches.",
        url: "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Catering & Wedding Cake",
        desc: "Curated gourmet menus, custom multi-tier wedding cakes, and open bar packages.",
        url: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Isabella Laurent", role: "Lead Wedding Planner & Founder", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
      { name: "Sophie Chen", role: "Head Floral Designer", url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
  },

  // 15. PORTFOLIO / PERSONAL BRAND
  portfolio: {
    hero: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "UI/UX & Product Design",
        desc: "End-to-end product design from wireframes to polished Figma prototypes.",
        url: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Web & Mobile Development",
        desc: "Custom React/Next.js applications and high-performance web platforms.",
        url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Brand Identity & Strategy",
        desc: "Logo design, visual identity systems, and brand positioning.",
        url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Alex Carter", role: "Designer & Developer", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&q=80",
  },

  // 16. NGO / CHARITY
  ngo: {
    hero: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Education & Scholarships",
        desc: "Full scholarships, school-building projects, and digital learning centers.",
        url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Clean Water & Sanitation",
        desc: "Drilling freshwater wells and building sanitation infrastructure.",
        url: "https://images.unsplash.com/photo-1541544529576-07dcf85fa946?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Women's Empowerment",
        desc: "Microfinance, skills training, and cooperative business programs.",
        url: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541544529576-07dcf85fa946?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Dr. Amara Osei", role: "Executive Director & Founder", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
      { name: "James Whitfield", role: "Global Programs Director", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80",
  },

  // 17. INTERIOR DESIGN
  interior: {
    hero: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Residential Interior Design",
        desc: "Complete home transformation from concept, layout, and furnishings to final styling.",
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Commercial & Office Design",
        desc: "Corporate headquarters, boutique hotel lobbies, and luxury retail environments.",
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Custom Furniture & Art",
        desc: "Bespoke handcrafted furniture and investment-grade fine art sourced globally.",
        url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Isabelle Moreau", role: "Principal Designer & Founder", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
      { name: "Antoine Vidal", role: "Senior Spatial Architect", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80",
  },

  // 18. PET CARE & VET
  petcare: {
    hero: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Veterinary Care",
        desc: "Annual wellness exams, vaccinations, diagnostics, and preventive medicine.",
        url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Luxury Pet Grooming",
        desc: "Breed-specific cuts, therapeutic baths, and pampered pet spa treatments.",
        url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Pet Boarding & Daycare",
        desc: "Spacious suites with 24/7 webcam access and gourmet pet meals.",
        url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Dr. Maya Williams, DVM", role: "Chief Veterinarian & Founder", url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80" },
      { name: "Dr. Ethan Brooks, DVM", role: "Specialist in Surgery", url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1600&q=80",
  },

  // 19. MUSIC & ENTERTAINMENT
  music: {
    hero: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1920&q=80",
    about: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Professional Recording",
        desc: "Studio recording, mixing, mastering, and Dolby Atmos spatial audio production.",
        url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Live Event Production",
        desc: "Concert staging, lighting design, and full touring logistics.",
        url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Artist Development",
        desc: "Strategic career building, playlist pitching, and label negotiations.",
        url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Marcus Reign", role: "Creative Director & Founder", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
      { name: "Aria Soul", role: "Head of Artist Management", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
    ],
    cta: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
  },
};

// Universal fallback avatars for testimonials
export const TESTIMONIAL_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
];

/**
 * Analyzes the user's prompt text or topic and returns the best matched image collection
 * with all positions prepared, optimized, and ready for insertion.
 */
export function analyzeAndCurationImages(promptText) {
  const p = (promptText || "").toLowerCase();

  // 1. Check specialized rich domain knowledge base first!
  const domain = getDomainKnowledge(promptText);
  if (domain && domain.category !== "custom") {
    return {
      category: domain.category,
      hero: domain.heroImg,
      about: domain.aboutImg,
      services: domain.services,
      gallery: domain.gallery,
      team: domain.team,
      cta: domain.heroImg,
      domainData: domain,
    };
  }

  let category = "tech"; // default fallback

  if (p.includes("agent") || p.includes("nexio") || p.includes("voice command") || p.includes("builder") || p.includes("website maker")) {
    category = "agent";
  } else if (p.includes("food order") || p.includes("food delivery") || p.includes("order food") || p.includes("delivery app") || p.includes("meal delivery") || p.includes("takeaway") || p.includes("cloud kitchen") || p.includes("home delivery") || p.includes("online food") || p.includes("food ordering") || p.includes("food website")) {
    category = "foodorder";
  } else if (p.includes("photo") || p.includes("photographer") || p.includes("photography") || p.includes("portrait") || p.includes("wedding shoot") || p.includes("studio shoot")) {
    category = "photography";
  } else if (p.includes("school") || p.includes("college") || p.includes("university") || p.includes("education") || p.includes("tutor") || p.includes("academy") || p.includes("course") || p.includes("learning") || p.includes("e-learning") || p.includes("coaching") || p.includes("institute")) {
    category = "education";
  } else if (p.includes("ecommerce") || p.includes("e-commerce") || p.includes("online store") || p.includes("online shop") || p.includes("shopping") || p.includes("marketplace") || p.includes("shop") || p.includes("sell online") || p.includes("buy online") || p.includes("retail")) {
    category = "ecommerce";
  } else if (p.includes("wedding") || p.includes("bride") || p.includes("bridal") || p.includes("marriage") || p.includes("event planner") || p.includes("wedding planner") || p.includes("ceremony")) {
    category = "wedding";
  } else if (p.includes("portfolio") || p.includes("personal brand") || p.includes("personal site") || p.includes("freelancer") || p.includes("personal portfolio") || p.includes("developer portfolio") || p.includes("designer portfolio")) {
    category = "portfolio";
  } else if (p.includes("ngo") || p.includes("charity") || p.includes("non-profit") || p.includes("nonprofit") || p.includes("foundation") || p.includes("donate") || p.includes("donation") || p.includes("volunteer") || p.includes("humanitarian") || p.includes("fundrais")) {
    category = "ngo";
  } else if (p.includes("interior") || p.includes("home decor") || p.includes("interior design") || p.includes("furniture") || p.includes("decoration") || p.includes("decor") || p.includes("room design") || p.includes("home design")) {
    category = "interior";
  } else if (p.includes("pet") || p.includes("vet") || p.includes("veterinary") || p.includes("dog") || p.includes("cat") || p.includes("animal care") || p.includes("grooming") || p.includes("paw") || p.includes("kennel") || p.includes("pet shop")) {
    category = "petcare";
  } else if (p.includes("music") || p.includes("band") || p.includes("concert") || p.includes("recording") || p.includes("artist") || p.includes("singer") || p.includes("dj") || p.includes("entertainment") || p.includes("live event") || p.includes("nightclub") || p.includes("festival")) {
    category = "music";
  } else if (p.includes("coffee") || p.includes("cafe") || p.includes("barista")) {
    category = "cafe";
  } else if (p.includes("cyber") || p.includes("security") || p.includes("hacker") || p.includes("firewall") || p.includes("cloud security")) {
    category = "cyber";
  } else if (p.includes("gym") || p.includes("fit") || p.includes("workout") || p.includes("crossfit") || p.includes("training") || p.includes("sport") || p.includes("health club")) {
    category = "fitness";
  } else if (p.includes("real estate") || p.includes("property") || p.includes("villa") || p.includes("architecture") || p.includes("apartment")) {
    category = "realestate";
  } else if (p.includes("doctor") || p.includes("medical") || p.includes("clinic") || p.includes("hospital") || p.includes("health") || p.includes("pharma")) {
    category = "medical";
  } else if (p.includes("law") || p.includes("lawyer") || p.includes("legal") || p.includes("attorney") || p.includes("advocate") || p.includes("firm")) {
    category = "legal";
  } else if (p.includes("fashion") || p.includes("cloth") || p.includes("apparel") || p.includes("boutique") || p.includes("luxury") || p.includes("jewel") || p.includes("wear")) {
    category = "fashion";
  } else if (p.includes("agency") || p.includes("design") || p.includes("marketing") || p.includes("branding") || p.includes("creative")) {
    category = "agency";
  } else if (p.includes("ai") || p.includes("saas") || p.includes("software") || p.includes("tech") || p.includes("data") || p.includes("startup") || p.includes("app") || p.includes("code")) {
    category = "tech";
  } else {
    return {
      category: "custom",
      hero: domain.heroImg,
      about: domain.aboutImg,
      services: domain.services,
      gallery: domain.gallery,
      team: domain.team,
      cta: domain.heroImg,
      domainData: domain,
    };
  }

  return {
    category,
    ...(IMAGE_CATALOG[category] || IMAGE_CATALOG.tech),
  };
}
