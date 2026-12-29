/**
 * Nexio AI - Complete Domain Knowledge & Content Intelligence Base
 * Provides comprehensive, industry-grade content, custom copy, bespoke FAQs,
 * service offerings, and curated imagery for any requested website niche.
 */

export const DOMAINS = {
  // 1. HOTEL & LUXURY RESORT
  hotel: {
    category: "hotel",
    themeKey: "realestate", // gold/amber luxury aesthetic
    brand: {
      name: "The Grand Azure Resort & Hotel",
      tag: "5-Star Oceanfront Luxury Suites & Private Beach Villas",
      headline: "Experience 5-Star Oceanfront Luxury & World-Class Hospitality",
      subheadline: "Bespoke presidential suites, private coastal cabanas, Michelin-starred culinary journeys, and an oasis of total rejuvenation.",
    },
    aboutStory: "Founded along the Mediterranean coastline, The Grand Azure was born from a singular passion: to elevate hospitality into a breathtaking art form. Every suite is appointed with hand-carved Italian marble, private plunge pools, and dedicated 24-hour butler concierges.",
    pillars: [
      { title: "Personalized Butler Concierge", desc: "Dedicated round-the-clock attention for bespoke excursions and in-suite dining." },
      { title: "Michelin-Starred Culinary", desc: "Award-winning master chefs curating seasonal farm-to-table tasting experiences." },
      { title: "Private Beachfront & Hydrotherapy", desc: "Exclusive cabanas, ocean watersports, and thermal mineral baths." },
    ],
    heroImg: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Presidential Suites & Ocean Penthouses",
        desc: "Uncompromising luxury featuring panoramic floor-to-ceiling sea views, private infinity plunge pools, and curated sommelier cellars.",
        url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Michelin-Starred Fine Dining",
        desc: "Savor multi-course Mediterranean gastronomy, curated sunset cocktail lounges, and private candlelit beach pavilions.",
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Infinity Pool & Wellness Sanctuary",
        desc: "Restorative thermal steam circuits, holistic botanical massages, and cliffside infinity loungers overlooking the tides.",
        url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Julian Sterling", role: "General Manager", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
      { name: "Chef Antoine Laurent", role: "Executive Culinary Director", url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "What are your check-in and check-out times?", a: "Standard check-in begins at 3:00 PM, and check-out is at 12:00 PM. Complimentary early check-in and late departures are arranged for our luxury suite guests upon request." },
      { q: "Do you offer private luxury airport chauffeur transfers?", a: "Yes, our dedicated fleet of Rolls-Royce and Mercedes-Maybach vehicles is available 24/7 for seamless airport and marina arrivals." },
      { q: "Are infinity pools, cabanas, and spa facilities included?", a: "All resort guests enjoy unlimited access to the infinity pool deck, ocean cabanas, and hydrotherapy thermal suites throughout their stay." },
      { q: "What is your booking and cancellation policy?", a: "We offer complete peace of mind with 100% complimentary cancellation up to 48 hours prior to your scheduled arrival date." },
    ],
    contactInfo: {
      address: "777 Coastal Boulevard, Oceanfront Promenade",
      email: "concierge@grandazure.com",
      phone: "+1 (800) 742-AZURE",
      options: ["Luxury Suite Reservation", "Private Beachfront Villa", "Dining & Event Booking", "VIP Chauffeur Transfer"],
    },
  },

  // 2. RESTAURANT & FINE DINING
  restaurant: {
    category: "restaurant",
    themeKey: "cafe",
    brand: {
      name: "L'Aura Gastronomie & Cellar",
      tag: "Artisanal Fine Dining, Tasting Menus & Grand Cru Wines",
      headline: "Artisanal Culinary Mastery & Immersive Gastronomic Journeys",
      subheadline: "Celebrating seasonal organic produce, wood-fired hearth techniques, and rare vintage wine pairings in an intimate atmosphere.",
    },
    aboutStory: "At L'Aura, cooking is a dialogue between land and soul. Chef Matteo Rossi partners directly with heritage biodynamic farms to source extraordinary heirloom ingredients, transforming them into poetic dishes that linger in your memory.",
    pillars: [
      { title: "Farm-to-Table Purity", desc: "100% organically cultivated produce harvested at the break of dawn." },
      { title: "Master Sommelier Cellar", desc: "Over 1,200 curated natural, biodynamic, and Grand Cru vintage bottles." },
      { title: "Open Hearth Artistry", desc: "Live oak-wood embers delivering smoky depth and unadulterated flavor." },
    ],
    heroImg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Chef's 8-Course Degustation",
        desc: "A sensory voyage through delicate textures, rare truffles, hand-dived scallops, and dry-aged wagyu creations.",
        url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Private Cellar & Sommelier Pairings",
        desc: "Intimate subterranean dining surrounded by historic vintages, paired meticulously to each individual course.",
        url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Seasonal Botanical Mixology",
        desc: "Handcrafted aperitifs and zero-proof elixirs infused with cold-pressed garden herbs and house-distilled botanicals.",
        url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Chef Matteo Rossi", role: "Chef Patron", url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80" },
      { name: "Camille Laurent", role: "Head Sommelier", url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How far in advance should I book reservations?", a: "Reservations for our main dining room and chef's counter open 30 days in advance on the 1st of each month." },
      { q: "Can dietary restrictions and allergies be accommodated?", a: "Yes, our culinary team effortlessly adapts the tasting menu for vegetarian, gluten-free, or specific allergen requirements with 24-hour advance notice." },
      { q: "Is there a recommended dress code?", a: "We encourage smart elegant attire. Jackets are appreciated but not strictly required." },
      { q: "Do you host private celebrations or buyouts?", a: "Yes! Our private dining salon accommodates up to 24 guests, and full restaurant buyouts are available for milestone occasions." },
    ],
    contactInfo: {
      address: "42 Heritage Lane, Gastronomy District",
      email: "reservations@laurarestaurant.com",
      phone: "+1 (800) 555-DINE",
      options: ["Table Reservation (2-4 guests)", "Chef's Counter Experience", "Private Dining Salon", "Event & Banquet Inquiry"],
    },
  },

  // 3. DENTIST & MODERN ORTHODONTICS
  dentist: {
    category: "dentist",
    themeKey: "medical",
    brand: {
      name: "Lumina Dental Studio",
      tag: "Cosmetic Dentistry, Invisalign & Advanced Oral Care",
      headline: "Transforming Smiles with Precision Cosmetic & Family Dentistry",
      subheadline: "Experience pain-free dental care, 3D digital smile design, and porcelain veneers in a serene, spa-inspired atmosphere.",
    },
    aboutStory: "At Lumina Dental, we believe a confident smile changes lives. Combining cutting-edge 3D scanning, gentle laser therapy, and warm hospitality, our board-certified dentists ensure your comfort at every step.",
    pillars: [
      { title: "100% Pain-Free Gentle Care", desc: "Soothing touch protocols, noise-cancelling headphones, and warm comfort sedation." },
      { title: "3D Digital Smile Architecture", desc: "Preview your transformed smile before treatment even begins with high-res 3D modeling." },
      { title: "Same-Day Porcelain Restorations", desc: "In-house precision CAD/CAM ceramic milling for perfect, natural-looking results in one visit." },
    ],
    heroImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Porcelain Veneers & Smile Makeovers",
        desc: "Ultra-thin, handcrafted ceramic veneers that correct discoloration, gaps, and chips for a radiant, enduring smile.",
        url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Invisalign & Clear Orthodontics",
        desc: "Discreet, removable clear aligners custom-engineered to straighten teeth faster without uncomfortable metal wires.",
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Preventative Hygiene & Laser Cleanings",
        desc: "Ultrasonic, gentle plaque removal and remineralization treatments designed to protect gums and preserve tooth vitality.",
        url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Dr. Evelyn Reed, DDS", role: "Cosmetic Dental Surgeon", url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80" },
      { name: "Dr. Marcus Chen, DMD", role: "Specialist Orthodontist", url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "Are treatments really pain-free?", a: "Yes! We employ gentle topical anesthetics, computer-guided numbing, and optional soothing sedation to ensure you never feel discomfort." },
      { q: "Do you accept dental insurance?", a: "We work seamlessly with all major PPO dental plans and file claims directly on your behalf to maximize your benefits." },
      { q: "How long does a Smile Makeover take?", a: "With our digital scanners and in-house ceramic lab, custom veneers or crowns can be designed, test-fitted, and bonded in just 2 comfortable visits." },
      { q: "Do you offer emergency dental appointments?", a: "Yes, we reserve dedicated daily appointments for acute dental emergencies, toothaches, or broken restorations." },
    ],
    contactInfo: {
      address: "350 Medical Park Plaza, Suite 210",
      email: "hello@luminadental.com",
      phone: "+1 (800) 412-SMILE",
      options: ["New Patient Checkup & Cleaning", "Cosmetic Veneer Consultation", "Invisalign 3D Scan", "Emergency Dental Relief"],
    },
  },

  // 4. LUXURY AUTOMOTIVE & EXOTIC CARS
  automotive: {
    category: "automotive",
    themeKey: "tech",
    brand: {
      name: "Vanguard Prestige Motors",
      tag: "Exotic Supercars, Luxury Dealership & Concierge Sourcing",
      headline: "The World's Finest Exotic, Supercar & Luxury Automobile Showroom",
      subheadline: "Hand-curated rare hypercars, precision certified pre-owned supercars, and bespoke worldwide automotive acquisition.",
    },
    aboutStory: "Founded by lifelong motorsport devotees, Vanguard Prestige Motors represents the pinnacle of automotive prestige. From limited-run European hypercars to bespoke luxury cruisers, each vehicle in our private vault is curated for the true enthusiast.",
    pillars: [
      { title: "150-Point Heritage Inspection", desc: "Comprehensive mechanical, dyno, and telemetry diagnostics by factory master technicians." },
      { title: "Bespoke Global Vehicle Sourcing", desc: "Private acquisition access to off-market hypercars and ultra-rare collector editions." },
      { title: "Enclosed White-Glove Delivery", desc: "Climate-controlled door-to-door carrier delivery straight to your estate or hangar." },
    ],
    heroImg: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Exclusive Supercar Inventory",
        desc: "A hand-selected gallery of contemporary Ferraris, Lamborghinis, McLarens, and Porsches ready for immediate delivery.",
        url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Private Consignment & Valuation",
        desc: "Discreet marketing of blue-chip collector vehicles to our vetted network of international ultra-high-net-worth collectors.",
        url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Ceramic Shield & PPF Studio",
        desc: "Self-healing paint protection films and multi-layer ceramic coatings applied in our sterile, dust-free cleanroom facility.",
        url: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Alexander Sterling", role: "Managing Principal", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
      { name: "David Vance", role: "Head of Acquisitions", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "Can I schedule a private showroom walkthrough?", a: "Yes! Our private gallery is available for discreet, private viewings 7 days a week by appointment." },
      { q: "Do you offer international shipping and customs clearance?", a: "We handle all cross-border logistics, export documentation, and air or sea freight in enclosed containers." },
      { q: "What financing and leasing terms do you provide?", a: "We partner with premier private banks to offer tailored balloon leasing, equity cash-out, and collector financing." },
      { q: "Can you source a vehicle not currently in your gallery?", a: "Our concierge scouting team has direct access to off-market collections worldwide and can locate your dream specification within days." },
    ],
    contactInfo: {
      address: "100 Apex Boulevard, Performance District",
      email: "concierge@vanguardmotors.com",
      phone: "+1 (800) 911-EXOTIC",
      options: ["Schedule Private Viewing", "Sell / Consign a Supercar", "Custom Vehicle Sourcing", "Detailing & Protection Service"],
    },
  },

  // 5. SALON, BEAUTY & SPA
  salon: {
    category: "salon",
    themeKey: "fashion",
    brand: {
      name: "Maison Velour Hair & Beauty Sanctuary",
      tag: "Haute Couture Hair Color, Precision Cutting & Skin Spa",
      headline: "Bespoke Hair Sculpting, Luminous Balayage & Holistic Skin Rejuvenation",
      subheadline: "Indulge in transformative beauty artistry, organic botanical treatments, and private VIP styling suites.",
    },
    aboutStory: "Founded by Parisian session stylists, Maison Velour combines haute couture fashion sensibility with restorative wellness. We craft bespoke silhouettes that enhance your natural bone structure and personal aura.",
    pillars: [
      { title: "Master Color Artistry", desc: "Expert balayage, dimensional foils, and glossy tones tailored to your undertones." },
      { title: "Clean Organic Formulations", desc: "Sulfate-free, cruelty-free, and vegan hair and skin care imported directly from Grasse." },
      { title: "Private VIP Suites", desc: "Quiet styling sanctums equipped with champagne bars and organic herbal tea services." },
    ],
    heroImg: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Signature Balayage & Luminous Toning",
        desc: "Hand-painted sunlit ribbons that grow out effortlessly with zero harsh lines, finished with an ultra-gloss glaze.",
        url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Bespoke Precision Hair Sculpting",
        desc: "Dry and wet precision cuts that frame your facial structure and create weightless, effortless movement.",
        url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Hydra-Glow Facial & Scalp Detox",
        desc: "Deep lymphatic drainage, peptide infusion, and scalp micro-stimulation to promote luminous skin and luscious hair growth.",
        url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Camille Laurent", role: "Creative Master Stylist", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
      { name: "Zoe Sterling", role: "Lead Colorist", url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How do I know which haircut or color suits my face?", a: "Every appointment begins with a comprehensive 15-minute consultation examining your facial geometry, skin undertones, and daily styling routine." },
      { q: "What professional products do you use?", a: "We exclusively utilize ammonia-free European organic color pigments and restorative bond-building botanical treatments." },
      { q: "How far in advance should I book with master stylists?", a: "We recommend booking 1-2 weeks in advance, though our front desk accommodates same-day blowouts and express treatments when openings arise." },
      { q: "Do you offer wedding and bridal party packages?", a: "Yes! Our bridal team provides in-salon suite reservations or on-location styling with trials included." },
    ],
    contactInfo: {
      address: "88 Avenue Montaigne, Atelier Row",
      email: "concierge@maisonvelour.com",
      phone: "+1 (800) 820-BEAUTY",
      options: ["Balayage & Color Transformation", "Precision Cut & Styling", "Hydra-Glow Facial & Spa", "Bridal & Event Styling"],
    },
  },

  // 6. TRAVEL & TOURISM EXPEDITIONS
  travel: {
    category: "travel",
    themeKey: "cyber",
    brand: {
      name: "Wanderlust Horizons & Expeditions",
      tag: "Luxury Adventure Travel, Private Islands & Bespoke Safaris",
      headline: "Curated Luxury Expeditions to the World's Most Wonderous Frontiers",
      subheadline: "Bespoke private island retreats, African wildlife safaris, Arctic ice cruises, and once-in-a-lifetime cultural immersions.",
    },
    aboutStory: "At Wanderlust Horizons, we transform travel into profound discovery. Operating across all seven continents, our expedition designers unlock private sanctuaries and off-map wonders closed to ordinary travelers.",
    pillars: [
      { title: "Private Access Only", desc: "Exclusive permits, private reserves, and off-grid sanctuaries far from crowds." },
      { title: "24/7 Global Field Concierge", desc: "Local expedition masters and support logistics accompanying every itinerary." },
      { title: "100% Carbon-Neutral Travel", desc: "Directly investing in wildlife conservation and community empowerment." },
    ],
    heroImg: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Bespoke Private Island Retreats",
        desc: "Secluded tropical atolls in the Maldives and French Polynesia with private seaplane transfers and dedicated yachts.",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Luxury African Big Five Safaris",
        desc: "Ultra-luxury tented camps in the Serengeti and Okavango Delta guided by legendary conservation experts.",
        url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Polar Ice & Fjord Expeditions",
        desc: "State-of-the-art eco-expedition ships navigating through Antarctica and Norwegian fjords with zodiac landings.",
        url: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Liam O'Connor", role: "Head of Expeditions", url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80" },
      { name: "Elena Rostova", role: "Private Client Director", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How personalized are the itineraries?", a: "Each journey is 100% custom-crafted from a clean slate to match your pace, culinary preferences, and curiosity." },
      { q: "What safety protocols are maintained in remote regions?", a: "We maintain satellite communications, private air-evacuation coverage, and licensed master guides on every excursion." },
      { q: "Can multi-generational families travel together?", a: "Absolutely. We specialize in private villa compounds and chartered catamarans with tailored activities for all ages." },
      { q: "How are flights and transfers coordinated?", a: "Our dedicated aviation desk books commercial first class, private aviation charters, and helicopter transfers effortlessly." },
    ],
    contactInfo: {
      address: "120 Voyager Promenade, Suite 500",
      email: "expeditions@wanderlusthorizons.com",
      phone: "+1 (800) 777-ROAM",
      options: ["Custom Expedition Design", "Private Island Charter", "African Safari Planning", "Arctic Polar Journey"],
    },
  },
  // 7. YOGA & WELLNESS SANCTUARY
  yoga: {
    category: "yoga",
    themeKey: "fitness",
    brand: {
      name: "Prana & Flow Yoga Sanctuary",
      tag: "Vinyasa, Sound Healing & Restorative Yin Practice",
      headline: "Reconnect with Your Breath, Presence & Inner Equilibrium",
      subheadline: "Experience mindful Vinyasa flows, Tibetan singing bowl sound baths, and heated infrared detoxification in an urban oasis.",
    },
    aboutStory: "Founded on the philosophy of holistic union, Prana & Flow offers a refuge from the noise of modern life. Our master instructors guide you through alignment-based flows, breathwork, and deep restorative meditation.",
    pillars: [
      { title: "Breath-Centered Practice", desc: "Pranayama techniques cultivating mental stillness, vitality, and somatic release." },
      { title: "Infrared Radiant Warmth", desc: "Gentle therapeutic infrared heat enhancing muscular flexibility and cellular detox." },
      { title: "Sacred Sound Baths", desc: "Acoustic resonance meditation with handcrafted 7-chakra singing bowls." },
    ],
    heroImg: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Dynamic Vinyasa & Power Flow",
        desc: "Synchronized breath and fluid movement sequences designed to cultivate strength, balance, and endurance.",
        url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Sound Bath & Meditation Sanctuary",
        desc: "Deep vibrational acoustic immersion using crystal bowls and gongs to induce theta brainwave states.",
        url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Restorative Yin & Myofascial Release",
        desc: "Long-held floor postures targeting deep connective fascia, accompanied by aromatherapy and gentle adjustments.",
        url: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Maya Sterling", role: "Founder & Master Yogini", url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" },
      { name: "Julian Vance", role: "Sound Alchemist & Yin Guide", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "Are classes suitable for beginners?", a: "Yes! We welcome practitioners of all levels. Our instructors provide personalized modifications and props." },
      { q: "Do you provide mats and props?", a: "We provide complimentary Manduka organic mats, cork blocks, bolsters, and organic cotton straps." },
      { q: "What should I bring to class?", a: "Just comfortable breathable clothing and a reusable water bottle. Filtered alkaline water is provided." },
      { q: "Do you offer private 1-on-1 sessions?", a: "Yes, private restorative, alignment, and sound bath sessions can be booked in advance." },
    ],
    contactInfo: {
      address: "210 Lotus Court, Serenity Quarter",
      email: "namaste@pranaflow.com",
      phone: "+1 (800) 888-YOGA",
      options: ["Introductory Class Pass", "Private 1-on-1 Instruction", "Sound Bath Experience", "Teacher Training Inquiries"],
    },
  },

  // 8. ARTISAN BAKERY & PATISSERIE
  bakery: {
    category: "bakery",
    themeKey: "cafe",
    brand: {
      name: "La Petite Brioche Artisan Bakery",
      tag: "French Sourdoughs, Viennoiserie & Bespoke Pastries",
      headline: "Handcrafted Sourdoughs, Flaky Croissants & French Patisserie",
      subheadline: "Slow-fermented stoneground flour, pure cultured butter, and morning baked delicacies made with timeless Parisian tradition.",
    },
    aboutStory: "At La Petite Brioche, our ovens ignite before dawn. Using wild levain cultures nurtured over three decades and stoneground organic heritage grains, our master bakers preserve the pure, crusty joy of authentic artisan baking.",
    pillars: [
      { title: "36-Hour Natural Fermentation", desc: "Enhancing digestibility, deep caramelized crusts, and rich open crumb structures." },
      { title: "Normandy Cultured Butter", desc: "84% butterfat French butter creating unmatched flaky honeycomb layers in our croissants." },
      { title: "Stoneground Heritage Grains", desc: "Sourced directly from local regenerative organic mills with zero chemical additives." },
    ],
    heroImg: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Artisan Sourdough Boules & Baguettes",
        desc: "Crackling blistered crusts and custardy, tangy wild-yeast sourdough loaves baked fresh every single morning.",
        url: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Viennoiserie & Honeycomb Croissants",
        desc: "Classic butter croissants, pain au chocolat, almond frangipane pastries, and morning cardamom buns.",
        url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Bespoke Celebration Cakes & Tarts",
        desc: "Custom tiered wedding cakes, delicate fruit tarts, and valrhona chocolate entremets for milestone celebrations.",
        url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Chef Henri Delacroix", role: "Head Boulanger", url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80" },
      { name: "Elena Chen", role: "Head Pastry Chef", url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "What time do freshly baked breads come out of the oven?", a: "Our first batch of warm sourdoughs and croissants arrives in display cases daily at 6:30 AM." },
      { q: "Do you bake gluten-friendly or vegan options?", a: "Yes! We offer organic gluten-free sourdough loaves and plant-based vegan fruit tarts every day." },
      { q: "How can I order custom celebration cakes?", a: "Custom tiered cakes and party catering can be ordered online or in-store with 48 hours notice." },
      { q: "Do you supply wholesale breads to cafes and restaurants?", a: "Yes, our wholesale delivery routes supply premier bistros and cafes daily before 6:00 AM." },
    ],
    contactInfo: {
      address: "15 Rue Du Pain, Baker's Quarter",
      email: "bonjour@lapetitebrioche.com",
      phone: "+1 (800) 555-PAIN",
      options: ["Custom Cake Order", "Wholesale Inquiry", "Morning Catering Order", "Private Tasting Session"],
    },
  },

  // 9. ARTISAN CAFE & COFFEE
  cafe: {
    category: "cafe",
    themeKey: "cafe",
    brand: {
      name: "Velvet Bean Artisan Roasters",
      tag: "Small-Batch Single Origin Coffee & Fresh Viennoiserie",
      headline: "Ethically Sourced Single-Origin Coffee & Handcrafted Roasts",
      subheadline: "Artisanal espresso bar, slow cold brew extracts, freshly baked flaky sourdough croissants, and an inspiring sanctuary for creatives.",
    },
    aboutStory: "Born from an obsessive quest for the perfect pour, Velvet Bean unites heritage micro-lot coffee growers across Ethiopia, Colombia, and Costa Rica with state-of-the-art drum roasting in our sunlit urban atelier.",
    pillars: [
      { title: "Direct Fair-Trade Beans", desc: "100% transparent sourcing paying above-market premiums to small family growers." },
      { title: "Precision In-House Roasting", desc: "Profile-roasted in 15kg small batches to preserve delicate floral and caramel notes." },
      { title: "Creative Gathering Hub", desc: "Ergonomic seating, gigabit Wi-Fi, ambient jazz, and warm barista hospitality." },
    ],
    heroImg: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Artisan Pour-Over & Espresso",
        desc: "Single-origin pour-overs, velvety flat whites, and slow-drip iced cold brew.",
        url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Morning Viennoiserie & Bakery",
        desc: "Fresh butter croissants, cardamom morning buns, and organic seasonal scones.",
        url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Coffee Bean Subscription Club",
        desc: "Freshly roasted whole beans shipped to your doorstep within 48 hours of roasting.",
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
      { name: "Mateo Rossi", role: "Master Roaster & Founder", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
      { name: "Elena Chen", role: "Head of Quality & Sourcing", url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "Where do you source your green coffee beans?", a: "We work directly with certified organic micro-lots in Yirgacheffe Ethiopia, Huila Colombia, and Tarrazú Costa Rica." },
      { q: "Do you offer non-dairy milk options?", a: "Yes, we proudly serve steamed barista-blend oat milk, organic almond milk, and coconut milk at no additional charge." },
      { q: "Is the cafe workspace-friendly?", a: "Yes! We have high-speed Wi-Fi, abundant charging outlets, and spacious oak tables designed for remote professionals." },
      { q: "Can I order freshly roasted beans online?", a: "Yes, our roastery ships whole beans across the country with grind options tailored for espresso, French press, or pour-over." },
    ],
    contactInfo: {
      address: "142 Roaster's Alley, Arts District",
      email: "hello@velvetbeancoffee.com",
      phone: "+1 (800) 555-BEAN",
      options: ["Coffee Bean Subscription", "Event Catering", "Wholesale Inquiries", "General Feedback"],
    },
  },

  // 10. FITNESS & LUXURY GYM
  fitness: {
    category: "fitness",
    themeKey: "fitness",
    brand: {
      name: "IronPulse Athletic Sanctuary",
      tag: "Elite Strength, Conditioning & Recovery Club",
      headline: "Redefine Human Performance & Peak Longevity",
      subheadline: "Custom periodized strength programs, biometric performance testing, infrared saunas, and master-level athletic conditioning.",
    },
    aboutStory: "IronPulse was created to bridge high-performance athletic science with premier boutique hospitality. Our members train with Olympic-grade Eleiko equipment, guided by collegiate strength coaches and recovery specialists.",
    pillars: [
      { title: "Biometric Data Tracking", desc: "Continuous VO2 max, body composition, and heart rate variability analytics." },
      { title: "Olympic Equipment", desc: "Custom Eleiko racks, calibrated bumper plates, and specialty strength machines." },
      { title: "Complete Hydro-Recovery", desc: "45°F cold plunge pools, Finnish dry saunas, and red-light recovery suites." },
    ],
    heroImg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Personal Master Coaching",
        desc: "1-on-1 movement analysis, hypertrophy periodization, and injury prevention.",
        url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "High-Intensity Conditioning",
        desc: "Heart-rate targeted group metabolic conditioning that builds unmatched stamina.",
        url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Contrast Hydrotherapy & Spa",
        desc: "Accelerate muscle recovery with Finnish saunas, hyperbaric oxygen, and ice plunges.",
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
      { name: "Jaxson Hayes", role: "Head of Human Performance", url: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=400&q=80" },
      { name: "Maya Sterling", role: "Director of Nutrition & Mobility", url: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "What does the initial member assessment include?", a: "Every new athlete receives a 60-minute InBody scan, joint mobility screen, and personalized periodization program." },
      { q: "Are training programs suitable for beginners?", a: "Absolutely. Our coaches scale all movement patterns to match your current capacity, emphasizing safe form and progressive overload." },
      { q: "How do I access the hydrotherapy recovery suites?", a: "Contrast therapy (cold plunge and sauna) is available all day for unlimited and executive members." },
      { q: "What are your club opening hours?", a: "IronPulse is open Monday through Friday 5:00 AM - 11:00 PM, and Saturday/Sunday 6:00 AM - 9:00 PM." },
    ],
    contactInfo: {
      address: "500 Ironworks Way, Metro Fitness District",
      email: "membership@ironpulse.club",
      phone: "+1 (800) 555-PULSE",
      options: ["VIP Membership Tour", "1-on-1 Coaching Consultation", "Hydrotherapy Trial", "Corporate Wellness Plan"],
    },
  },

  // 11. LUXURY REAL ESTATE & ARCHITECTURE
  realestate: {
    category: "realestate",
    themeKey: "realestate",
    brand: {
      name: "Aura Luxury Real Estate & Estates",
      tag: "Architectural Masterpieces & Prime Coastal Sanctuaries",
      headline: "Iconic Residential Architecture & Exceptional Prime Real Estate",
      subheadline: "Connecting discerning collectors and families with rare modernist penthouses, historic countryside châteaux, and private coastal estates.",
    },
    aboutStory: "Aura represents the pinnacle of international real estate advisory. With over $1.8B in closed transactions, our private client group provides bespoke advisory, off-market confidentiality, and architectural curation.",
    pillars: [
      { title: "Exclusive Off-Market Access", desc: "Private pocket listings unavailable on public MLS databases." },
      { title: "Architectural Curation", desc: "Specializing in mid-century icons and contemporary sustainable design." },
      { title: "Confidential Wealth Advisory", desc: "Discreet family office transactions and cross-border legal coordination." },
    ],
    heroImg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Private Estate Acquisitions",
        desc: "Bespoke property scouting and discreet negotiations for high-net-worth buyers.",
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Architectural Representation",
        desc: "World-class 3D cinematics, international PR placement, and targeted investor roadshows.",
        url: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Luxury Development Advisory",
        desc: "Feasibility studies, layout optimization, and brand positioning for residential developers.",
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
      { name: "Julian Vance", role: "Founding Partner & Broker", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
      { name: "Claire Delacroix", role: "Managing Director, Global Luxury", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How do you preserve confidentiality for high-profile clients?", a: "All transactions can be executed through blind trusts or LLC vehicles under strict mutual non-disclosure agreements." },
      { q: "Do you facilitate international cross-border acquisitions?", a: "Yes, our international desk coordinates escrow, tax advisory, and currency hedging for global buyers." },
      { q: "How do you value rare or one-of-a-kind architectural estates?", a: "We utilize proprietary replacement cost models and comparable global prime market benchmarks." },
    ],
    contactInfo: {
      address: "888 Bel Air Promenade, Suite 1200",
      email: "advisory@auraestates.com",
      phone: "+1 (800) 555-AURA",
      options: ["Schedule Private Viewing", "Sell an Architectural Estate", "Off-Market Portfolio Inquiry", "Developer Advisory"],
    },
  },

  // 12. MEDICAL & HEALTHCARE CLINIC
  medical: {
    category: "medical",
    themeKey: "medical",
    brand: {
      name: "NovaCare Advanced Health & Wellness",
      tag: "Integrative Medicine, Preventive Longevity & Diagnostics",
      headline: "Compassionate, Advanced Healthcare Centered on You",
      subheadline: "Comprehensive multi-specialty diagnostics, preventive cardiology, genetic longevity screening, and minimally invasive treatments.",
    },
    aboutStory: "NovaCare is a patient-first medical institution uniting world-class board-certified physicians with diagnostic imaging and personalized wellness regimens.",
    pillars: [
      { title: "Board-Certified Specialists", desc: "Top-tier clinicians from prestigious academic medical centers." },
      { title: "Ultra-Fast Diagnostic Imaging", desc: "Same-day 3T MRI, low-dose CT, and on-site comprehensive clinical labs." },
      { title: "Patient-Centered Longevity", desc: "Personalized lifestyle, hormonal, and nutritional optimization plans." },
    ],
    heroImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Comprehensive Preventive Health",
        desc: "Annual executive physicals, metabolic analysis, and advanced cardiovascular scans.",
        url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Diagnostic Imaging & Biomarkers",
        desc: "Next-generation genetic screening, ultrasound, and comprehensive blood panels.",
        url: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Integrative Longevity & Rehab",
        desc: "Physical therapy, joint regeneration therapies, and proactive metabolic optimization.",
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
      { name: "Dr. Evelyn Reed, MD", role: "Chief Medical Officer", url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80" },
      { name: "Dr. Jonathan Kim, MD", role: "Director of Preventive Cardiology", url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "Do you accept major health insurance plans?", a: "Yes, we accept all major PPO health plans and Medicare, with transparent direct-pay pricing for specialized longevity testing." },
      { q: "How quickly can I schedule an appointment?", a: "Same-day and next-day consultations are available for urgent needs and routine consultations." },
      { q: "Are telehealth virtual consultations offered?", a: "Yes! High-definition secure telemedicine appointments are available across all fifty states." },
    ],
    contactInfo: {
      address: "350 Medical Plaza Drive, Suite 500",
      email: "appointments@novacarehealth.org",
      phone: "+1 (800) 555-NOVA",
      options: ["Schedule Doctor Appointment", "Executive Health Assessment", "Telehealth Video Visit", "Lab & Imaging Scheduling"],
    },
  },

  // 13. LAW FIRM & LEGAL PARTNERS
  legal: {
    category: "legal",
    themeKey: "legal",
    brand: {
      name: "Vance & Sterling Corporate Law Partners",
      tag: "M&A, Intellectual Property & High-Stakes Litigation",
      headline: "Strategic Legal Advocacy in High-Consequence Matters",
      subheadline: "Advising Fortune 500 enterprises, innovative venture funds, and founders across corporate transactions, IP defense, and regulatory governance.",
    },
    aboutStory: "Founded on rigorous preparation and fearless advocacy, Vance & Sterling provides strategic counsel where outcomes matter most. Our partners have prevailed in multinational arbitration and closed over $14B in corporate transactions.",
    pillars: [
      { title: "Unmatched Trial Experience", desc: "Decades of precedent-setting victories in federal and state appellate courts." },
      { title: "Cross-Border Transactions", desc: "Seamless M&A, private equity, and joint venture structurings across 30+ jurisdictions." },
      { title: "IP & Trade Secret Defense", desc: "Aggressive defense of proprietary patents, AI architectures, and trade secrets." },
    ],
    heroImg: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Mergers & Acquisitions",
        desc: "Structuring complex leveraged buyouts, tender offers, and corporate carve-outs.",
        url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Commercial Trial Advocacy",
        desc: "Relentless dispute resolution, breach of contract defense, and antitrust actions.",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Intellectual Property & Patents",
        desc: "Global patent portfolio strategy, technology licensing, and trademark protection.",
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
      { name: "Arthur Vance, Esq.", role: "Senior Managing Partner", url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" },
      { name: "Victoria Hastings, Esq.", role: "Chair of Intellectual Property", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How do you structure client fee arrangements?", a: "We offer customized billing structures including milestone retainers, blended rates, and success-oriented contingency fees for appropriate litigation." },
      { q: "Do you advise emerging venture-backed startups?", a: "Yes, our emerging companies practice assists seed through pre-IPO companies with venture financing and governance." },
      { q: "Are consultations strictly privileged and confidential?", a: "All communications are protected under formal attorney-client privilege from the very first consultation." },
    ],
    contactInfo: {
      address: "One Wall Street Tower, 45th Floor",
      email: "inquiries@vancestorlinglaw.com",
      phone: "+1 (800) 555-LAW1",
      options: ["Corporate M&A Consultation", "Litigation Defense Evaluation", "IP & Patent Assessment", "General Counsel Advisory"],
    },
  },

  // 14. LUXURY FASHION & ATELIER
  fashion: {
    category: "fashion",
    themeKey: "fashion",
    brand: {
      name: "Maison Élodie Haute Couture",
      tag: "Timeless Parisian Silhouettes & Bespoke Craftsmanship",
      headline: "Timeless Parisian Elegance & Sustainable Haute Couture",
      subheadline: "Celebrating hand-draped Italian silks, architectural tailoring, and limited-edition seasonal wardrobe capsules created for the modern muse.",
    },
    aboutStory: "Founded in the heart of Paris, Maison Élodie reinterprets classical French dressmaking through a conscious, sustainable lens. Each gown and tailored coat is individually made by master artisans using organic regenerative textiles.",
    pillars: [
      { title: "Artisanal Hand-Draping", desc: "Each garment is cut and assembled by master couturiers with over 30 years experience." },
      { title: "Regenerative Natural Fibers", desc: "Cruelty-free mulberry silks, organic cashmere, and plant-based botanical dyes." },
      { title: "Private Salon Fittings", desc: "Dedicated VIP fitting suites in Paris, New York, Milan, and Tokyo." },
    ],
    heroImg: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Haute Couture Made-to-Measure",
        desc: "Custom designed red carpet gowns, wedding couture, and bespoke evening ensembles.",
        url: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Seasonal Capsule Collections",
        desc: "Limited run ready-to-wear pieces crafted for effortless cosmopolitan refinement.",
        url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Private Atelier Styling",
        desc: "One-on-one wardrobe curation and private appointments at our fashion week salons.",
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
      { name: "Élodie de Saint-Germain", role: "Creative Director & Founder", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
      { name: "David Kross", role: "Master Tailor", url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How long does a custom bespoke couture garment take?", a: "A custom made-to-measure piece typically requires 4 to 8 weeks, including two private fitting sessions." },
      { q: "Do you ship worldwide?", a: "Yes, we ship express white-glove courier to clients across Europe, the Americas, Asia, and the Middle East." },
      { q: "How can I book a private fitting appointment?", a: "Private appointments can be reserved directly on this site or through our Parisian concierge." },
    ],
    contactInfo: {
      address: "18 Rue du Faubourg Saint-Honoré, Paris",
      email: "concierge@maisonelodie.com",
      phone: "+33 1 42 68 00 00",
      options: ["Book Private Atelier Fitting", "Bespoke Bridal Inquiry", "Press & VIP Loans", "Capsule Pre-Order"],
    },
  },

  // 15. CREATIVE DIGITAL AGENCY
  agency: {
    category: "agency",
    themeKey: "agency",
    brand: {
      name: "Hyperion Creative & Digital Studio",
      tag: "Award-Winning Brand Systems, 3D Web & Product Design",
      headline: "We Build Iconic Brands & Extraordinary Digital Products",
      subheadline: "A boutique multidisciplinary collective engineering category-defining brand identities, dynamic WebGL experiences, and high-converting growth systems.",
    },
    aboutStory: "Hyperion lives at the intersection of bold aesthetics and rigorous technology. We partner with fearless leaders and visionary founders to build identities and websites that capture imagination and dominate industries.",
    pillars: [
      { title: "Distinctive Visual Systems", desc: "Typography, color theory, and motion guidelines that set brands apart." },
      { title: "Immersive Web & App Design", desc: "Interactive 3D storytelling, micro-interactions, and blazing performance." },
      { title: "Measurable Growth Impact", desc: "Designs engineered specifically to double conversions and elevate perceived value." },
    ],
    heroImg: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Brand Identity & Strategy",
        desc: "Complete visual identity kits, logo typography, brand books, and positioning.",
        url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Web Design & WebGL Development",
        desc: "Bespoke responsive websites, creative animations, and lightning-fast architectures.",
        url: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Product UX/UI Engineering",
        desc: "Intuitive SaaS dashboards, design systems, and mobile application experiences.",
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Liam O'Connor", role: "Design Director & Co-Founder", url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80" },
      { name: "Aria Thorne", role: "Head of Brand Strategy", url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "What is your typical project timeline?", a: "Comprehensive brand identity and web development projects typically take between 4 to 8 weeks from kickoff to launch." },
      { q: "Do you build websites with Nexio AI speed?", a: "Yes, our engineers leverage cutting-edge AI scaffolding to deliver clean production code with zero technical debt." },
      { q: "Do you work with startups or enterprises?", a: "We work with both ambitious seed-stage startups and global enterprise brands seeking brand reinvention." },
    ],
    contactInfo: {
      address: "77 Innovation Boulevard, Creative Loft 3",
      email: "hello@hyperionstudio.agency",
      phone: "+1 (800) 555-HYPR",
      options: ["New Project Brief", "Brand Identity Sprint", "Full Website Redesign", "Long-term Partnership"],
    },
  },

  // 16. CYBERSECURITY
  cyber: {
    category: "cyber",
    themeKey: "cyber",
    brand: {
      name: "Aegis Shield Cyber Defense",
      tag: "Next-Gen Threat Intelligence & Autonomous Cloud Security",
      headline: "Autonomous Threat Defense for Modern Cloud Infrastructure",
      subheadline: "Zero-trust identity protection, AI-driven real-time intrusion interception, and continuous automated compliance for high-stakes enterprises.",
    },
    aboutStory: "Aegis Shield was established by former intelligence cyber operatives and cloud architects to defend critical digital infrastructure against nation-state adversaries and automated ransomware vectors.",
    pillars: [
      { title: "Sub-Second Threat Neutralization", desc: "Autonomous AI agents intercept and isolate malicious anomalies before execution." },
      { title: "Zero-Trust Architecture", desc: "Least-privilege cryptographic validation across every microservice and API." },
      { title: "Continuous Compliance", desc: "Real-time automated auditing for SOC2, HIPAA, ISO 27001, and FedRAMP." },
    ],
    heroImg: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Autonomous Managed EDR",
        desc: "24/7 endpoint detection and remediation powered by deep neural heuristics.",
        url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Red Team Penetration Testing",
        desc: "Rigorous adversary simulations uncovering hidden zero-day perimeter weaknesses.",
        url: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Cloud Security Posture (CSPM)",
        desc: "Continuous misconfiguration discovery across AWS, GCP, and Azure fleets.",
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
      { name: "Marcus Thorne", role: "Chief Security Officer", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
      { name: "Zoe Alvarez", role: "Principal Threat Researcher", url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How fast can Aegis Shield deploy into our cloud environment?", a: "Our agentless API connectors integrate with AWS, Azure, and Google Cloud in less than 15 minutes." },
      { q: "Does the platform disrupt operational workloads?", a: "No, our sensors operate non-intrusively in out-of-band mode with negligible latency impact." },
      { q: "Do you provide 24/7 incident response support?", a: "Yes, our Security Operations Center (SOC) provides around-the-around emergency escalation with a 10-minute SLA." },
    ],
    contactInfo: {
      address: "500 Cybersecurity Parkway, Silicon Citadel",
      email: "defense@aegisshield.io",
      phone: "+1 (800) 555-SHIELD",
      options: ["Schedule Threat Assessment", "Request Security Demo", "Emergency Incident Response", "Compliance Audit"],
    },
  },

  // 17. FOOD ORDER & DELIVERY
  foodorder: {
    category: "foodorder",
    themeKey: "cafe",
    brand: {
      name: "QuickBite Food Delivery",
      tag: "Fast Food Ordering, Cloud Kitchen & Express Home Delivery",
      headline: "Delicious Food Delivered to Your Door in 30 Minutes or Less",
      subheadline: "Order from 500+ local restaurants, track your delivery live, and enjoy freshly prepared meals with zero hassle.",
    },
    aboutStory: "QuickBite was founded on a simple belief: everyone deserves incredible food delivered fast. We partner with the best local kitchens, cloud restaurants, and artisan chefs to bring hot, freshly cooked meals directly to your doorstep within 30 minutes.",
    pillars: [
      { title: "30-Minute Guaranteed Delivery", desc: "Real-time GPS tracking and intelligent routing ensures piping-hot orders every time." },
      { title: "500+ Restaurant Partners", desc: "Curated selection of local favorites, cloud kitchens, and premium chef-led eateries." },
      { title: "Zero Contact Safe Delivery", desc: "Sealed hygiene packaging, contactless handoff, and food safety certified partners." },
    ],
    heroImg: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Restaurant Food Ordering",
        desc: "Browse menus, customize orders, and checkout in seconds from 500+ restaurant partners near you.",
        url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Express 30-Min Delivery",
        desc: "Live GPS driver tracking, smart route optimization, and guaranteed hot delivery to your address.",
        url: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Meal Prep & Subscription Plans",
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
      { name: "Priya Sharma", role: "Head of Operations & Logistics", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How long does delivery take?", a: "Most orders arrive within 25–35 minutes. Express orders with nearby partners can arrive in under 20 minutes." },
      { q: "Can I track my order in real time?", a: "Yes! Our live GPS map shows your rider's exact location from restaurant pickup to your door." },
      { q: "What if my food arrives cold or incorrect?", a: "We offer an instant no-questions-asked refund or complimentary replacement for any unsatisfactory order." },
      { q: "Is there a minimum order value?", a: "No minimum order required. Delivery is free on orders above ₹299 or $15." },
    ],
    contactInfo: {
      address: "Block 7, Food Tech Park, Downtown District",
      email: "support@quickbite.delivery",
      phone: "+1 (800) 555-BITE",
      options: ["Restaurant Partnership Inquiry", "Delivery Zone Request", "Rider Application", "Customer Support"],
    },
  },

  // 18. PHOTOGRAPHY STUDIO
  photography: {
    category: "photography",
    themeKey: "agency",
    brand: {
      name: "Lumière Photography Studio",
      tag: "Wedding, Portrait & Commercial Photography",
      headline: "Capturing Life's Most Precious Moments in Breathtaking Detail",
      subheadline: "Award-winning wedding photography, cinematic portraits, and high-end commercial shoots that tell your unique story.",
    },
    aboutStory: "At Lumière, every image is a poem of light, emotion, and authenticity. Founded by internationally exhibited photographer Elena Vasquez, our studio blends documentary storytelling with editorial artistry to deliver timeless visual narratives.",
    pillars: [
      { title: "Award-Winning Artistry", desc: "Published in Vogue, Vanity Fair, and over 40 international photography journals." },
      { title: "Advanced Retouching", desc: "Magazine-grade post-production with natural skin tones and vivid color grading." },
      { title: "Same-Day Digital Gallery", desc: "Curated preview images delivered within 24 hours of your session." },
    ],
    heroImg: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Wedding & Bridal Photography",
        desc: "Full-day documentary wedding coverage with cinematic editing and premium album design.",
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Portrait & Lifestyle Sessions",
        desc: "Professional headshots, family portraits, maternity sessions and personal branding shoots.",
        url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Commercial & Product Photography",
        desc: "Brand campaigns, product catalogs, editorial spreads, and advertising photography.",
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
      { name: "Mikhail Orlov", role: "Second Shooter & Videographer", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How far in advance should I book?", a: "Wedding bookings typically fill 6–12 months ahead. Portrait sessions can be booked 2–4 weeks in advance." },
      { q: "How many photos will I receive?", a: "Weddings receive 500–800 fully edited images. Portrait sessions include 50–100 retouched photographs." },
      { q: "Do you travel for destination shoots?", a: "Yes! We photograph weddings and editorial projects across Europe, Asia, and the Americas." },
      { q: "What is your turnaround time?", a: "Full wedding galleries are delivered within 4 weeks. Portrait and commercial sessions in 5–7 business days." },
    ],
    contactInfo: {
      address: "Studio 12, Art District Lane",
      email: "book@lumierestudio.com",
      phone: "+1 (800) 555-LENS",
      options: ["Wedding Booking Inquiry", "Portrait Session", "Commercial Project", "Print & Album Order"],
    },
  },

  // 19. EDUCATION & SCHOOL
  education: {
    category: "education",
    themeKey: "tech",
    brand: {
      name: "Luminary Academy of Excellence",
      tag: "K-12 Education, Online Learning & Academic Mentorship",
      headline: "Igniting Curiosity, Building Future Leaders & Lifelong Learners",
      subheadline: "World-class STEM curriculum, personalized mentorship programs, and project-based learning designed for the innovators of tomorrow.",
    },
    aboutStory: "Luminary Academy was founded on the conviction that every child possesses extraordinary potential. Our diverse faculty of PhD educators and industry professionals create enriching, inquiry-led environments where students thrive academically, creatively, and emotionally.",
    pillars: [
      { title: "Award-Winning STEM Curriculum", desc: "Robotics, coding, data science, and advanced mathematics from Grade 1." },
      { title: "1:12 Teacher-to-Student Ratio", desc: "Small-group attention ensuring personalized academic progress." },
      { title: "Holistic Character Development", desc: "Leadership seminars, community service, and mindfulness integrated into daily learning." },
    ],
    heroImg: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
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
        desc: "SAT/ACT prep, Ivy League application counseling, and scholarship identification programs.",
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
      { name: "Dr. Sarah Mitchell, PhD", role: "Principal & Academic Director", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
      { name: "Prof. James Okafor", role: "Head of STEM Innovation", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "What age groups do you serve?", a: "We offer programs from Pre-K (age 3) through Grade 12, plus university entrance preparation." },
      { q: "Is online learning as effective as in-person?", a: "Our hybrid model combines the best of both: live teacher interaction with self-paced digital content." },
      { q: "Do you offer scholarships or financial aid?", a: "Yes, merit-based scholarships cover up to 100% of tuition for qualifying high-achieving students." },
      { q: "How do I enroll my child?", a: "Applications open annually. Book a campus tour and assessment session through our contact form." },
    ],
    contactInfo: {
      address: "1 Luminary Campus Drive, Knowledge City",
      email: "admissions@luminaryacademy.edu",
      phone: "+1 (800) 555-LEARN",
      options: ["Schedule Campus Tour", "Admissions Inquiry", "Scholarship Application", "Online Course Enrollment"],
    },
  },

  // 20. ECOMMERCE / ONLINE STORE
  ecommerce: {
    category: "ecommerce",
    themeKey: "agency",
    brand: {
      name: "Luxe Market Co.",
      tag: "Premium Online Shopping, Fast Shipping & Easy Returns",
      headline: "Shop Thousands of Premium Products Delivered to Your Door",
      subheadline: "Curated collections of electronics, fashion, home décor, and beauty — with guaranteed next-day delivery and hassle-free returns.",
    },
    aboutStory: "Luxe Market Co. was built for people who expect the best. We hand-pick every product through rigorous quality vetting, partner with trusted brands worldwide, and ensure every order arrives on time with premium packaging.",
    pillars: [
      { title: "10,000+ Curated Products", desc: "Electronics, fashion, beauty, home, sports — all vetted for quality and value." },
      { title: "Next-Day Free Delivery", desc: "Guaranteed delivery by tomorrow on 95% of catalog items, free for members." },
      { title: "360-Day Free Returns", desc: "No questions asked returns and instant refund processing on all orders." },
    ],
    heroImg: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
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
    faqs: [
      { q: "How fast is delivery?", a: "Prime members get next-day delivery free. Standard orders deliver in 2–4 business days." },
      { q: "What is the return policy?", a: "Free 360-day returns on all items. Instant refunds processed within 24 hours of return drop-off." },
      { q: "Are products authentic and genuine?", a: "Every product is sourced directly from verified brand partners or authorized distributors." },
      { q: "Do you offer EMI or buy now pay later?", a: "Yes, 0% EMI available on orders above $99 with all major credit and debit cards." },
    ],
    contactInfo: {
      address: "Commerce Plaza, E-Commerce District",
      email: "support@luxemarketco.com",
      phone: "+1 (800) 555-SHOP",
      options: ["Track My Order", "Return Request", "Seller Partnership", "Bulk Corporate Orders"],
    },
  },

  // 21. WEDDING PLANNER
  wedding: {
    category: "wedding",
    themeKey: "fashion",
    brand: {
      name: "Eternal Bliss Wedding Studio",
      tag: "Luxury Wedding Planning, Décor & Event Design",
      headline: "Creating Unforgettable Weddings That Tell Your Love Story",
      subheadline: "Breathtaking venue curation, custom floral design, cinematic photography, and seamless day-of coordination for the wedding of your dreams.",
    },
    aboutStory: "Eternal Bliss was born from a passion for creating love stories that last forever. Our team of certified wedding planners, floral artists, and event designers have orchestrated over 2,000 weddings across five continents.",
    pillars: [
      { title: "Bespoke Wedding Design", desc: "Every detail crafted uniquely to reflect your personal love story and aesthetic." },
      { title: "Luxury Venue Network", desc: "Exclusive access to 300+ premier venues including castles, vineyards, and beachfronts." },
      { title: "Full-Day Coordination", desc: "Dedicated wedding day coordinator ensuring every moment flows flawlessly." },
    ],
    heroImg: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Full-Service Wedding Planning",
        desc: "End-to-end coordination from engagement to honeymoon — budget, vendors, and timeline management.",
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Floral & Décor Design",
        desc: "Lush floral installations, centerpieces, ceremony arches, and cohesive décor themes.",
        url: "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Catering & Wedding Cake",
        desc: "Curated gourmet catering menus, custom multi-tier wedding cakes, and open bar packages.",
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
      { name: "Sophie Chen", role: "Head Floral & Décor Designer", url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "How early should we book a wedding planner?", a: "We recommend booking 12–18 months before your wedding date to secure preferred venues and vendors." },
      { q: "Do you plan destination weddings?", a: "Yes! We specialize in destination weddings across Europe, Maldives, Bali, and the Caribbean." },
      { q: "Can we customize the wedding package?", a: "Absolutely. Every wedding is 100% custom-designed from scratch based on your vision and budget." },
      { q: "What is included in day-of coordination?", a: "A dedicated coordinator manages your entire timeline, vendor arrivals, and guest logistics throughout the day." },
    ],
    contactInfo: {
      address: "77 Bliss Boulevard, Event Quarter",
      email: "hello@eternalblissweddings.com",
      phone: "+1 (800) 555-VOWS",
      options: ["Full Planning Consultation", "Venue Inquiry", "Floral Design Brief", "Day-of Coordination Only"],
    },
  },

  // 22. PORTFOLIO / PERSONAL BRAND
  portfolio: {
    category: "portfolio",
    themeKey: "agency",
    brand: {
      name: "Alex Carter — Creative Portfolio",
      tag: "Full-Stack Developer, UI/UX Designer & Creative Technologist",
      headline: "Building Digital Experiences That Inspire & Perform",
      subheadline: "Award-winning product designer and software engineer crafting beautiful, accessible, and high-performing digital products.",
    },
    aboutStory: "I'm a multidisciplinary creator with 8 years of experience designing and engineering digital products for startups, agencies, and global enterprises. My work lives at the intersection of thoughtful design and scalable technology.",
    pillars: [
      { title: "Pixel-Perfect UI/UX Design", desc: "Human-centered interfaces crafted in Figma with deep attention to accessibility." },
      { title: "Full-Stack Engineering", desc: "React, Node.js, Python, and cloud-native architecture built to scale." },
      { title: "Open to Freelance & Collaborations", desc: "Available for select projects, partnerships, and speaking engagements." },
    ],
    heroImg: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "UI/UX & Product Design",
        desc: "End-to-end product design from wireframes and user flows to polished Figma prototypes.",
        url: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Web & Mobile Development",
        desc: "Custom React/Next.js applications, mobile apps, and high-performance web platforms.",
        url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Brand Identity & Strategy",
        desc: "Logo design, visual identity systems, and brand positioning for ambitious businesses.",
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
    faqs: [
      { q: "Are you available for freelance projects?", a: "Yes, I'm available for select freelance and contract engagements. Reach out to discuss your project." },
      { q: "What tools do you work with?", a: "Figma, React, Next.js, Node.js, Python, AWS, Tailwind CSS, and many more." },
      { q: "Do you work with international clients?", a: "Absolutely. I work with clients remotely across North America, Europe, and Asia-Pacific." },
      { q: "What is your typical project timeline?", a: "Design sprints run 1–3 weeks. Full development projects typically take 4–12 weeks depending on scope." },
    ],
    contactInfo: {
      address: "Available Remotely — Worldwide",
      email: "alex@alexcarter.design",
      phone: "+1 (800) 555-ALEX",
      options: ["Freelance Project Inquiry", "Full-Time Opportunity", "Speaking Engagement", "General Collaboration"],
    },
  },

  // 23. NGO / CHARITY / NON-PROFIT
  ngo: {
    category: "ngo",
    themeKey: "fitness",
    brand: {
      name: "Horizons Foundation",
      tag: "Global Education, Clean Water & Community Empowerment",
      headline: "Building Brighter Futures Through Education & Community Action",
      subheadline: "Empowering 50,000+ lives annually through scholarship programs, clean water access, and sustainable community development across 30 countries.",
    },
    aboutStory: "Founded in 2010, Horizons Foundation has grown from a small volunteer group into a globally recognized NGO. We believe poverty is not inevitable — through education, infrastructure, and economic empowerment, we help communities unlock their own potential.",
    pillars: [
      { title: "10M+ Lives Impacted", desc: "Direct beneficiaries across education, health, and water programs since founding." },
      { title: "100% Transparent Spending", desc: "Every dollar publicly audited with real-time impact dashboards for donors." },
      { title: "Local Leadership Model", desc: "Programs designed and led by community members for sustainable, owned outcomes." },
    ],
    heroImg: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Education & Scholarship Programs",
        desc: "Full scholarships, school-building projects, and digital learning centers in underserved communities.",
        url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Clean Water & Sanitation",
        desc: "Drilling freshwater wells, building sanitation infrastructure, and training water committees.",
        url: "https://images.unsplash.com/photo-1541544529576-07dcf85fa946?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Women's Economic Empowerment",
        desc: "Microfinance, skills training, and cooperative business programs for women entrepreneurs.",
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
    faqs: [
      { q: "How is my donation used?", a: "92 cents of every dollar goes directly to programs. Administrative costs are publicly audited and published annually." },
      { q: "Can I sponsor a specific child or community?", a: "Yes! Individual child sponsorship and community adoption programs are available from $25/month." },
      { q: "Are donations tax deductible?", a: "Horizons Foundation is a registered 501(c)(3) in the USA and holds equivalent charity status in 18 countries." },
      { q: "Can my company become a corporate partner?", a: "Yes! Corporate partnership programs include matched giving, volunteer days, and co-branded campaigns." },
    ],
    contactInfo: {
      address: "One Horizons Way, Philanthropy Row",
      email: "give@horizonsfoundation.org",
      phone: "+1 (800) 555-GIVE",
      options: ["Make a Donation", "Child Sponsorship", "Corporate Partnership", "Volunteer Application"],
    },
  },

  // 24. INTERIOR DESIGN & HOME DECOR
  interior: {
    category: "interior",
    themeKey: "realestate",
    brand: {
      name: "Atelier Interiors & Design Studio",
      tag: "Luxury Interior Design, Space Planning & Custom Furniture",
      headline: "Transforming Spaces Into Timeless Works of Art & Comfort",
      subheadline: "Bespoke residential and commercial interior design combining architectural precision, curated materials, and artisan craftsmanship.",
    },
    aboutStory: "Atelier Interiors was founded by award-winning designer Isabelle Moreau with a singular obsession: every space we touch should feel simultaneously inspiring and deeply personal. We merge European design heritage with contemporary minimalism.",
    pillars: [
      { title: "Bespoke Spatial Concept", desc: "Every project begins with a full spatial analysis and original conceptual mood board." },
      { title: "Master Artisan Procurement", desc: "Hand-sourced Italian marble, bespoke joinery, and custom-woven textiles." },
      { title: "Project Management Excellence", desc: "Single point of contact managing contractors, timelines, and budget adherence." },
    ],
    heroImg: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Full Residential Interior Design",
        desc: "Complete home transformation from concept, layout, and furnishings to final styling.",
        url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Commercial & Office Design",
        desc: "Corporate headquarters, boutique hotel lobbies, and luxury retail environments.",
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Custom Furniture & Art Curation",
        desc: "Bespoke handcrafted furniture pieces and investment-grade fine art sourced globally.",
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
    faqs: [
      { q: "How long does a full interior design project take?", a: "A complete residential project averages 12–20 weeks from initial consultation to final installation." },
      { q: "Do you work on single-room projects?", a: "Yes, we offer room-specific design packages for kitchens, master suites, and living rooms." },
      { q: "Can you work with my existing furniture?", a: "Absolutely. We specialize in blending your cherished pieces into a fresh, cohesive design story." },
      { q: "Do you manage contractor and supplier relationships?", a: "Yes, we provide full project management including contractor oversight and quality inspections." },
    ],
    contactInfo: {
      address: "Studio 5, Design Quarter",
      email: "studio@atelierinteriors.com",
      phone: "+1 (800) 555-DESIGN",
      options: ["Residential Consultation", "Commercial Project Brief", "Virtual Design Review", "Custom Furniture Inquiry"],
    },
  },

  // 25. PET CARE & VETERINARY
  petcare: {
    category: "petcare",
    themeKey: "fitness",
    brand: {
      name: "PawsFirst Veterinary & Pet Wellness",
      tag: "Compassionate Veterinary Care, Grooming & Pet Boarding",
      headline: "Expert Veterinary Care & Wellness for Your Beloved Companions",
      subheadline: "Full-service veterinary clinic, therapeutic grooming, luxury pet boarding, and nutritional wellness programs for cats, dogs, and exotic pets.",
    },
    aboutStory: "PawsFirst was founded by Dr. Maya Williams DVM with an unwavering belief that pets are family. Our Fear-Free certified team provides compassionate, evidence-based care in a stress-minimizing, welcoming environment.",
    pillars: [
      { title: "Fear-Free Certified Clinic", desc: "Specialized techniques to minimize anxiety and ensure a calm, positive experience." },
      { title: "Advanced Surgical Suite", desc: "State-of-the-art laparoscopic and orthopedic surgical capabilities on-site." },
      { title: "24/7 Emergency Care", desc: "Round-the-clock emergency veterinary services with specialist on-call support." },
    ],
    heroImg: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Comprehensive Veterinary Care",
        desc: "Annual wellness exams, vaccinations, diagnostics, dental cleaning, and preventive medicine.",
        url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Luxury Pet Grooming",
        desc: "Breed-specific cuts, therapeutic baths, blueberry facials, and nail art for pampered pets.",
        url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Premium Pet Boarding & Daycare",
        desc: "Spacious suites with 24/7 webcam access, enrichment activities, and gourmet pet meals.",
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
      { name: "Dr. Ethan Brooks, DVM", role: "Specialist in Surgery & Orthopedics", url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "Do you treat cats, dogs, and exotic pets?", a: "Yes! We care for dogs, cats, rabbits, birds, reptiles, and small mammals." },
      { q: "Is emergency care available after hours?", a: "Yes, we maintain 24/7 emergency services with an on-call doctor every night." },
      { q: "How do I book a grooming appointment?", a: "Book online through our portal or call our reception. Same-week appointments usually available." },
      { q: "Do you offer pet insurance partnerships?", a: "We work with all major pet insurance providers and can direct-bill most claims." },
    ],
    contactInfo: {
      address: "10 Pawsome Lane, Pet Wellness District",
      email: "care@pawsfirst.vet",
      phone: "+1 (800) 555-PAWS",
      options: ["Book Vet Appointment", "Grooming Booking", "Board My Pet", "Emergency Inquiry"],
    },
  },

  // 26. MUSIC & ENTERTAINMENT
  music: {
    category: "music",
    themeKey: "cyber",
    brand: {
      name: "SoundWave Music & Entertainment",
      tag: "Live Events, Recording Studio & Artist Management",
      headline: "Where Music Becomes an Unforgettable Live Experience",
      subheadline: "World-class recording studio, artist management, live event production, and music licensing for emerging and established artists.",
    },
    aboutStory: "SoundWave has been the heartbeat of the independent music scene for over a decade. We provide artists with everything they need to grow: professional recording, touring support, strategic management, and sync licensing opportunities.",
    pillars: [
      { title: "Dolby Atmos Recording Studio", desc: "24-track studio with vintage Neve console and world-class acoustic treatment." },
      { title: "360° Artist Management", desc: "Touring, press, social media, radio promotion, and brand partnerships." },
      { title: "Global Music Licensing", desc: "Sync placements in Netflix, Apple TV+, and international advertising campaigns." },
    ],
    heroImg: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "Professional Recording & Mixing",
        desc: "Studio recording, mixing, mastering, and Dolby Atmos spatial audio production.",
        url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Live Event Production",
        desc: "Concert staging, lighting design, sound engineering, and full touring logistics.",
        url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Artist Development & Management",
        desc: "Strategic career building, playlist pitching, label negotiations, and PR campaigns.",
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
    faqs: [
      { q: "How do I book studio time?", a: "Studio sessions can be booked in 4-hour, full-day, or weekly blocks. Equipment and engineer included." },
      { q: "Do you work with new and unsigned artists?", a: "Yes! We actively scout and develop emerging talent through our artist development program." },
      { q: "Can you help me release music on streaming platforms?", a: "Yes, we handle distribution to Spotify, Apple Music, Tidal, and 50+ platforms globally." },
      { q: "What events can you produce?", a: "From intimate 200-person showcase events to 10,000-seat arenas and outdoor festivals." },
    ],
    contactInfo: {
      address: "Studio Row, Entertainment District",
      email: "booking@soundwavemusic.com",
      phone: "+1 (800) 555-BEAT",
      options: ["Studio Session Booking", "Artist Management Inquiry", "Event Production", "Music Licensing"],
    },
  },

  // 17. NEXIO AI CREATOR AGENT
  agent: {
    category: "agent",
    themeKey: "agent",
    brand: {
      name: "Nexio AI Autonomous Web Studio",
      tag: "Voice & Text Autonomous AI Website Creation Engine",
      headline: "The World's Most Powerful Autonomous Website Creation Agent",
      subheadline: "Speak or type any vision. Nexio AI analyzes your topic, autonomously finds and WebP-optimizes perfect high-resolution imagery, and assembles fully responsive websites in seconds.",
    },
    aboutStory: "Nexio AI is the pioneering autonomous website builder engineered for speed, beauty, and zero effort. By integrating intelligent image curation, deep domain knowledge, two-way conversational voice, and persistent project memory, Nexio AI turns ideas into production code instantly.",
    pillars: [
      { title: "Autonomous Zero-Upload Images", desc: "No need to provide photos. Nexio AI sources, WebP-compresses, and positions stunning visuals automatically." },
      { title: "Two-Way Voice & Text Dialogue", desc: "Natural conversational interface that answers questions and clarifies your needs proactively." },
      { title: "Dual Architecture (Landing & Multi-Page)", desc: "Build single-page high-converting landing pages or complete multi-page digital portals." },
    ],
    heroImg: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: "One-Voice Website Generation",
        desc: "Simply speak your business concept. Nexio AI synthesizes responsive code in real-time.",
        url: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Intelligent Visual Placement",
        desc: "Context-matched photography with SEO alt tags, responsive aspect ratios, and lazy-loading.",
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Exportable Production Code",
        desc: "Download clean HTML5, Tailwind CSS, and asset bundles ready for 1-click Netlify or Vercel deployment.",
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
      { name: "Nexio Core Engine", role: "Autonomous AI Web Agent", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
      { name: "Dr. Aris Vance", role: "Chief AI Orchestrator", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: "Do I ever need to upload images myself?", a: "Never! Nexio AI autonomously analyzes your topic, finds high-res images, optimizes them for web, and positions them perfectly." },
      { q: "Can Nexio AI build both single-page and multi-page sites?", a: "Yes! Simply tell Nexio AI 'single landing page' or 'multi-page with separate pages' and it builds exactly that." },
      { q: "Does Nexio AI remember past websites I created?", a: "Yes! Every website is saved in local history so you can restore or remake it anytime." },
    ],
    contactInfo: {
      address: "One AI Plaza, Silicon Valley",
      email: "hello@nexioai.studio",
      phone: "+1 (800) 492-NEXIO",
      options: ["Try Nexio AI Pro", "API & Enterprise Integration", "Custom AI Workflows", "Partner With Us"],
    },
  },
};

/**
 * Universal Intelligent Topic Matcher & Content Synthesizer
 * Matches known domains or autonomously creates domain-specific content for ANY niche!
 */
export function getDomainKnowledge(promptText) {
  const p = (promptText || "").toLowerCase().trim();

  // Match keyword to specialized domains
  if (p.includes("hotel") || p.includes("resort") || p.includes("motel") || p.includes("inn") || p.includes("stay") || p.includes("hospitality") || p.includes("suites")) {
    return DOMAINS.hotel;
  }
  if (p.includes("restaurant") || p.includes("dining") || p.includes("bistro") || p.includes("chef") || p.includes("steakhouse") || p.includes("sushi") || p.includes("pizzeria") || p.includes("eatery")) {
    return DOMAINS.restaurant;
  }
  if (p.includes("dentist") || p.includes("dental") || p.includes("teeth") || p.includes("orthodont") || p.includes("smile")) {
    return DOMAINS.dentist;
  }
  if (p.includes("car") || p.includes("auto") || p.includes("dealership") || p.includes("vehicle") || p.includes("motor") || p.includes("supercar")) {
    return DOMAINS.automotive;
  }
  if (p.includes("salon") || p.includes("spa") || p.includes("barber") || p.includes("hair") || p.includes("beauty") || p.includes("skincare")) {
    return DOMAINS.salon;
  }
  if (p.includes("travel") || p.includes("tourism") || p.includes("tour") || p.includes("vacation") || p.includes("expedition") || p.includes("trip")) {
    return DOMAINS.travel;
  }
  if (p.includes("yoga") || p.includes("meditation") || p.includes("sound bath") || p.includes("prana") || p.includes("mindfulness")) {
    return DOMAINS.yoga;
  }
  if (p.includes("bakery") || p.includes("bread") || p.includes("croissant") || p.includes("pastry") || p.includes("cake") || p.includes("patisserie")) {
    return DOMAINS.bakery;
  }
  if (p.includes("coffee") || p.includes("cafe") || p.includes("barista") || p.includes("roast") || p.includes("espresso")) {
    return DOMAINS.cafe;
  }
  if (p.includes("gym") || p.includes("fit") || p.includes("workout") || p.includes("crossfit") || p.includes("training") || p.includes("sport") || p.includes("health club")) {
    return DOMAINS.fitness;
  }
  if (p.includes("real estate") || p.includes("property") || p.includes("villa") || p.includes("architecture") || p.includes("apartment") || p.includes("realtor") || p.includes("estate")) {
    return DOMAINS.realestate;
  }
  if (p.includes("doctor") || p.includes("medical") || p.includes("clinic") || p.includes("hospital") || p.includes("health") || p.includes("pharma") || p.includes("care") || p.includes("physician")) {
    return DOMAINS.medical;
  }
  if (p.includes("law") || p.includes("lawyer") || p.includes("legal") || p.includes("attorney") || p.includes("advocate") || p.includes("litigation")) {
    return DOMAINS.legal;
  }
  if (p.includes("fashion") || p.includes("cloth") || p.includes("apparel") || p.includes("boutique") || p.includes("couture") || p.includes("model") || p.includes("atelier")) {
    return DOMAINS.fashion;
  }
  if (p.includes("agency") || p.includes("marketing") || p.includes("branding") || p.includes("advertising") || p.includes("creative studio")) {
    return DOMAINS.agency;
  }
  if (p.includes("cyber") || p.includes("security") || p.includes("firewall") || p.includes("infosec") || p.includes("threat") || p.includes("antivirus")) {
    return DOMAINS.cyber;
  }
  if (p.includes("agent") || p.includes("nexio") || p.includes("builder") || p.includes("website maker") || p.includes("ai maker")) {
    return DOMAINS.agent;
  }
  if (
    p.includes("food order") || p.includes("food delivery") || p.includes("food app") ||
    p.includes("order food") || p.includes("delivery app") || p.includes("swiggy") ||
    p.includes("zomato") || p.includes("doordash") || p.includes("uber eat") ||
    p.includes("meal delivery") || p.includes("takeaway") || p.includes("takeout") ||
    p.includes("cloud kitchen") || p.includes("home delivery") || p.includes("online food") ||
    p.includes("food ordering") || p.includes("food website") || p.includes("order website")
  ) {
    return DOMAINS.foodorder;
  }
  if (
    p.includes("photo") || p.includes("photographer") || p.includes("photography") ||
    p.includes("portrait") || p.includes("wedding shoot") || p.includes("studio shoot") ||
    p.includes("camera") || p.includes("shoot")
  ) {
    return DOMAINS.photography;
  }
  if (
    p.includes("school") || p.includes("college") || p.includes("university") ||
    p.includes("education") || p.includes("tutor") || p.includes("academy") ||
    p.includes("course") || p.includes("learning") || p.includes("e-learning") ||
    p.includes("elearning") || p.includes("online class") || p.includes("study") ||
    p.includes("coaching") || p.includes("institute")
  ) {
    return DOMAINS.education;
  }
  if (
    p.includes("ecommerce") || p.includes("e-commerce") || p.includes("online store") ||
    p.includes("online shop") || p.includes("shopping") || p.includes("marketplace") ||
    p.includes("store") || p.includes("shop") || p.includes("product sell") ||
    p.includes("sell online") || p.includes("buy online") || p.includes("retail")
  ) {
    return DOMAINS.ecommerce;
  }
  if (
    p.includes("wedding") || p.includes("bride") || p.includes("bridal") ||
    p.includes("marriage") || p.includes("event planner") || p.includes("wedding planner") ||
    p.includes("ceremony") || p.includes("reception")
  ) {
    return DOMAINS.wedding;
  }
  if (
    p.includes("portfolio") || p.includes("personal brand") || p.includes("personal site") ||
    p.includes("my website") || p.includes("resume site") || p.includes("freelancer") ||
    p.includes("personal portfolio") || p.includes("developer portfolio") ||
    p.includes("designer portfolio")
  ) {
    return DOMAINS.portfolio;
  }
  if (
    p.includes("ngo") || p.includes("charity") || p.includes("non-profit") ||
    p.includes("nonprofit") || p.includes("foundation") || p.includes("donate") ||
    p.includes("donation") || p.includes("volunteer") || p.includes("humanitarian") ||
    p.includes("social cause") || p.includes("orphan") || p.includes("fundrais")
  ) {
    return DOMAINS.ngo;
  }
  if (
    p.includes("interior") || p.includes("home decor") || p.includes("interior design") ||
    p.includes("furniture") || p.includes("decoration") || p.includes("decor") ||
    p.includes("space design") || p.includes("room design") || p.includes("home design")
  ) {
    return DOMAINS.interior;
  }
  if (
    p.includes("pet") || p.includes("vet") || p.includes("veterinary") ||
    p.includes("dog") || p.includes("cat") || p.includes("animal care") ||
    p.includes("grooming") || p.includes("paw") || p.includes("kennel") ||
    p.includes("pet shop") || p.includes("pet store")
  ) {
    return DOMAINS.petcare;
  }
  if (
    p.includes("music") || p.includes("band") || p.includes("concert") ||
    p.includes("recording") || p.includes("studio music") || p.includes("artist") ||
    p.includes("singer") || p.includes("dj") || p.includes("entertainment") ||
    p.includes("live event") || p.includes("nightclub") || p.includes("festival")
  ) {
    return DOMAINS.music;
  }

  // Universal Semantic Dynamic Synthesizer for ANY other topic!
  // Extracts topic words and builds customized content
  const cleanTopic = p
    .replace(/\b(create|make|build|design|website|webpage|page|pages|for|a|an|the|my|in|landing|site|sites)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim() || 'Modern Enterprise';

  const capitalized = cleanTopic
    .split(' ')
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ') || 'Vanguard';

  return {
    category: "custom",
    themeKey: "tech",
    brand: {
      name: `${capitalized} Studio`,
      tag: `Premium Professional ${capitalized} & Tailored Solutions`,
      headline: `Exceptional Quality, Innovation & Dedicated ${capitalized} Services`,
      subheadline: `Delivering world-class ${cleanTopic} expertise engineered to exceed expectations with precision, artistry, and modern excellence.`,
    },
    aboutStory: `At ${capitalized} Studio, we are driven by an unyielding dedication to our craft. Combining modern techniques with personalized client attention, our team transforms complex challenges into elegant, enduring outcomes.`,
    pillars: [
      { title: "Uncompromising Standards", desc: `Every ${cleanTopic} deliverable is perfected under rigorous quality assurance protocols.` },
      { title: "Forward-Thinking Innovation", desc: `Leveraging cutting-edge tools to deliver rapid, future-ready results.` },
      { title: "Dedicated Client Partnership", desc: "Transparent communication, milestone reliability, and 24/7 dedicated support." },
    ],
    heroImg: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=80",
    aboutImg: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    services: [
      {
        title: `Comprehensive ${capitalized} Solutions`,
        desc: `Custom tailored ${cleanTopic} implementations designed to deliver measurable impact and lasting distinction.`,
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Bespoke Advisory & Execution",
        desc: "End-to-end strategy, precision implementation, and ongoing performance optimization.",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Quality Assurance & Support",
        desc: "Continuous monitoring, swift response times, and an unconditional 100% satisfaction guarantee.",
        url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    ],
    team: [
      { name: "Alexander Wright", role: "Principal Director", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
      { name: "Sophia Lin", role: "Managing Partner", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    ],
    faqs: [
      { q: `How do we begin a project with ${capitalized} Studio?`, a: "Simply send us an inquiry through our contact form. Our consultation team will schedule an introductory discovery session within 24 hours." },
      { q: "Are custom solutions and tailored packages available?", a: "Yes, every engagement is configured specifically to your timeline, requirements, and key performance indicators." },
      { q: "What guarantees do you offer?", a: "We back every deliverable with milestone reviews and our 100% satisfaction commitment." },
      { q: "How responsive is your customer care team?", a: "We provide dedicated account managers with direct priority communication lines." },
    ],
    contactInfo: {
      address: "100 Enterprise Way, Suite 400",
      email: `contact@${cleanTopic.replace(/[^a-z0-9]/g, '') || 'studio'}.com`,
      phone: "+1 (800) 555-0199",
      options: ["New Project Consultation", "Service Inquiry", "Custom Partnership", "Urgent Advisory"],
    },
  };
}
