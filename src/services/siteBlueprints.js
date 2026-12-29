/**
 * Nexio AI - Multi-Variant Domain Blueprints & Smart Edit Engine
 *
 * Provides deeply domain-specific, rich, non-repeating website blueprints
 * (including Travel Tour Packages, Food Order Menu w/ Cart, Restaurant Dishes,
 * Car Inventory, Hotel Rooms, Real Estate Listings, Courses, Products, etc.),
 * plus a deterministic fallback editor when Ollama is offline.
 */

import { getDomainKnowledge } from './domainKnowledge.js';

const USED_BRANDS_KEY = 'nexio_ai_used_brands_v1';

const ALL_PALETTES = ['ocean', 'emerald', 'sunset', 'amber', 'indigo', 'violet', 'rose', 'teal', 'gold', 'crimson', 'sky', 'lime'];
const ALL_APPEARANCES = ['dark', 'light', 'warm'];
const ALL_LAYOUTS = ['split', 'centered', 'editorial'];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickUnused(arr, usedSet, keyFn = (x) => x) {
  const fresh = arr.filter((item) => !usedSet.has(keyFn(item)));
  return pick(fresh.length ? fresh : arr);
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function getUsedBrandsLedger() {
  try {
    const raw = localStorage.getItem(USED_BRANDS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function recordUsedBrand(category, brandName, styleSignature = '') {
  try {
    const ledger = getUsedBrandsLedger();
    const entry = ledger[category] || { names: [], styles: [] };
    entry.names = [brandName, ...(entry.names || []).filter((n) => n !== brandName)].slice(0, 12);
    if (styleSignature) {
      entry.styles = [styleSignature, ...(entry.styles || []).filter((s) => s !== styleSignature)].slice(0, 6);
    }
    ledger[category] = entry;
    localStorage.setItem(USED_BRANDS_KEY, JSON.stringify(ledger));
  } catch {
    // ignore storage errors
  }
}

export function clearBrandAntiRepeatLedger() {
  try {
    localStorage.removeItem(USED_BRANDS_KEY);
  } catch {
    // ignore
  }
}

/**
 * Rich, multi-variant domain packs (brand variations + large catalog pools).
 */
const RICH_DOMAIN_PACKS = {
  travel: {
    palettes: ['ocean', 'teal', 'sunset', 'emerald', 'sky'],
    appearances: ['light', 'warm', 'dark'],
    brands: [
      { name: 'Horizon Trails & Tours', tag: 'Curated World Tours, Holiday Packages & Custom Itineraries', headline: 'Discover Extraordinary Journeys Across Every Continent', subheadline: 'Handcrafted domestic and international tour packages with verified stays, local expert guides, transparent pricing, and 24/7 trip support.', ctaPrimary: 'Explore Tour Packages', ctaSecondary: 'Plan Custom Trip' },
      { name: 'Atlas Voyages', tag: 'Bespoke Holiday Packages, Honeymoons & Guided Expeditions', headline: 'Travel Deeper With Tailored Tour Packages Built for You', subheadline: 'From turquoise Maldives lagoons to snowy Swiss peaks, every itinerary is crafted by destination specialists with zero hidden costs.', ctaPrimary: 'Browse Packages', ctaSecondary: 'Talk to Planner' },
      { name: 'NomadPeak Escapes', tag: 'Adventure Treks, Scenic Escapes & Group Holidays', headline: 'Unforgettable Destinations, Seamless Tours & Real Memories', subheadline: 'Choose from curated beach retreats, alpine road trips, cultural circuits, and family holidays with flexible dates and instant booking.', ctaPrimary: 'View All Tours', ctaSecondary: 'Request Quote' },
      { name: 'Solstice Travel Co.', tag: 'Boutique Holidays, Couple Retreats & Cultural Journeys', headline: 'Where Every Itinerary Feels Like It Was Written Just for You', subheadline: 'Thoughtfully paced tours across Europe, Asia, Africa, and the Middle East with boutique hotels, transfers, and insider experiences included.', ctaPrimary: 'See Tour Deals', ctaSecondary: 'Contact Experts' },
      { name: 'RoamCraft Holidays', tag: 'Smart Tour Packages, Visa Help & End-to-End Travel Care', headline: 'Explore the World Effortlessly — We Handle Every Detail', subheadline: 'Flights, handpicked hotels, guided sightseeing, meals, and visa guidance bundled into clear, affordable holiday packages.', ctaPrimary: 'Explore Tours', ctaSecondary: 'Customize My Trip' },
    ],
    stories: [
      'Born from a team of seasoned route planners and local hosts, we design trips that go far beyond crowded tourist checklists—balancing iconic landmarks with authentic neighborhood flavors and effortless logistics.',
      'Over the past decade, our destination specialists have personally walked every trail, vetted every boutique stay, and partnered with trusted local guides across 40+ countries so your only job is to enjoy the journey.',
      'We started because planning a great holiday should feel exciting, not stressful. Our flexible packages combine honest pricing, customizable day-by-day plans, and real humans on WhatsApp whenever you need help.',
    ],
    metrics: [
      { value: '120+', label: 'Global Destinations' },
      { value: '48k+', label: 'Happy Travelers' },
      { value: '4.9/5', label: 'Verified Rating' },
      { value: '24/7', label: 'On-Trip Support' },
    ],
    servicesHeading: 'Complete Travel Services Under One Roof',
    servicesSubheading: 'Everything you need from initial dream planning to smooth landing back home.',
    services: [
      { title: 'Custom Itinerary Design', desc: 'Day-by-day routes tailored to your budget, travel pace, interests, and preferred hotel style.', icon: 'fa-solid fa-route', imageTag: 'map planning itinerary' },
      { title: 'Flights & Airport Transfers', desc: 'Best-fare flight booking, private airport pickups, and seamless inter-city rail or coach connections.', icon: 'fa-solid fa-plane-departure', imageTag: 'europe travel roadtrip' },
      { title: 'Handpicked Stays & Resorts', desc: 'Verified 3-star boutique hotels, overwater villas, alpine chalets, and heritage palaces.', icon: 'fa-solid fa-hotel', imageTag: 'maldives overwater resort' },
      { title: 'Visa & Travel Insurance', desc: 'Guided documentation checks, appointment booking, and comprehensive medical & delay protection.', icon: 'fa-solid fa-passport', imageTag: 'paris city europe' },
      { title: 'Local Expert Guided Tours', desc: 'Small-group and private excursions led by storytellers, historians, and certified trek leaders.', icon: 'fa-solid fa-compass', imageTag: 'kyoto japan temple' },
      { title: 'Group & Corporate Retreats', desc: 'Dedicated trip managers for family reunions, destination weddings, and team offsites.', icon: 'fa-solid fa-people-group', imageTag: 'bali tropical nature' },
    ],
    showcase: {
      badge: 'Tour Packages',
      heading: 'Popular Holiday & Tour Packages',
      subheading: 'Pick a ready-to-book package or customize duration, hotels, and activities with our travel team.',
      actionLabel: 'Book Tour',
      itemType: 'tour',
    },
    catalogPool: [
      { title: 'Maldives Overwater Escape', subtitle: 'Maafushi & Private Atoll', badge: 'Honeymoon', duration: '5 Days / 4 Nights', price: '$1,899', rating: '4.9', category: 'Beach', desc: 'Stay in a turquoise-lagoon water villa with seaplane transfers, snorkeling reef tour, and sunset dolphin cruise.', highlights: ['Overwater Villa', 'Breakfast & Dinner', 'Seaplane Transfer'], imageTag: 'maldives overwater beach honeymoon' },
      { title: 'Swiss Alps Scenic Express', subtitle: 'Zurich • Interlaken • Zermatt', badge: 'Best Seller', duration: '7 Days / 6 Nights', price: '$2,250', rating: '4.9', category: 'Europe', desc: 'Ride panoramic mountain trains past glaciers, explore Jungfraujoch, and stroll lakeside alpine villages.', highlights: ['Swiss Travel Pass', 'Jungfraujoch Peak', '4★ Alpine Hotels'], imageTag: 'swiss alps mountain lake europe' },
      { title: 'Bali Tropical Culture Retreat', subtitle: 'Ubud • Seminyak • Nusa Penida', badge: 'Popular', duration: '6 Days / 5 Nights', price: '$899', rating: '4.8', category: 'Asia', desc: 'Lush rice terraces, sacred water temples, hidden waterfalls, beach clubs, and an island day-cruise.', highlights: ['Private Pool Villa', 'Temple & Waterfall Tour', 'Island Day Trip'], imageTag: 'bali indonesia tropical temple' },
      { title: 'Kyoto & Tokyo Heritage Trail', subtitle: 'Tokyo • Hakone • Kyoto • Osaka', badge: 'Trending', duration: '8 Days / 7 Nights', price: '$2,490', rating: '5.0', category: 'Asia', desc: 'Balance neon Tokyo energy with bamboo groves, Mount Fuji hot springs, traditional tea houses, and street food.', highlights: ['Bullet Train Pass', 'Mt. Fuji Onsen', 'Guided Kyoto Walk'], imageTag: 'kyoto japan temple tokyo' },
      { title: 'Santorini Sunset Getaway', subtitle: 'Athens • Oia • Caldera Cruise', badge: 'Romantic', duration: '6 Days / 5 Nights', price: '$1,740', rating: '4.9', category: 'Europe', desc: 'Cliffside whitewashed suites, Aegean catamaran sailing, local vineyard tasting, and ancient Athens history.', highlights: ['Caldera View Stay', 'Sunset Catamaran', 'Wine Tasting'], imageTag: 'santorini greece island honeymoon' },
      { title: 'Paris & Venice Classic Duo', subtitle: 'Paris • Louvre • Venice Canals', badge: 'Family', duration: '7 Days / 6 Nights', price: '$2,180', rating: '4.8', category: 'Europe', desc: 'Romantic boulevards, Eiffel Tower summit, museum skip-the-line passes, and private Venetian gondola ride.', highlights: ['Skip-the-Line Passes', 'Gondola Experience', 'City-Center Hotels'], imageTag: 'paris france eiffel romantic' },
      { title: 'Dubai Desert & Skyline Luxe', subtitle: 'Downtown • Marina • Desert Camp', badge: 'Popular', duration: '5 Days / 4 Nights', price: '$1,199', rating: '4.8', category: 'Middle East', desc: 'Burj Khalifa sky deck, Marina yacht cruise, thrilling dune bashing, and starlit Arabian BBQ dinner.', highlights: ['Desert Safari & BBQ', 'Burj Khalifa Entry', 'Yacht Cruise'], imageTag: 'dubai desert skyline luxury' },
      { title: 'Kenya Great Safari Adventure', subtitle: 'Nairobi • Maasai Mara • Amboseli', badge: 'Adventure', duration: '7 Days / 6 Nights', price: '$2,890', rating: '5.0', category: 'Adventure', desc: 'Witness the Big Five at sunrise in custom 4×4 cruisers with expert trackers and luxury tented lodges.', highlights: ['Daily Game Drives', 'Luxury Safari Lodge', 'Park Fees Included'], imageTag: 'safari africa kenya wildlife' },
      { title: 'Iceland Northern Lights Quest', subtitle: 'Reykjavik • Golden Circle • Vik', badge: 'Seasonal', duration: '6 Days / 5 Nights', price: '$2,390', rating: '4.9', category: 'Adventure', desc: 'Hunt dancing aurora skies, soak in geothermal lagoons, hike glacier caves, and walk black-sand beaches.', highlights: ['Aurora Hunt Tour', 'Geothermal Spa', 'Glacier Walk'], imageTag: 'northern lights iceland aurora winter' },
      { title: 'Thailand Island Hopper', subtitle: 'Bangkok • Krabi • Phi Phi', badge: 'Budget Pick', duration: '6 Days / 5 Nights', price: '$699', rating: '4.7', category: 'Beach', desc: 'Vibrant street markets, gilded temples, longtail boat island hopping, and emerald limestone bays.', highlights: ['Phi Phi Speedboat', 'Bangkok City Tour', 'Airport Transfers'], imageTag: 'thailand bangkok beach island' },
      { title: 'Vietnam Halong Bay Journey', subtitle: 'Hanoi • Halong • Hoi An', badge: 'Value', duration: '7 Days / 6 Nights', price: '$849', rating: '4.8', category: 'Asia', desc: 'Overnight cruise through emerald limestone islands, lantern-lit old towns, and authentic cooking classes.', highlights: ['Overnight Bay Cruise', 'Lantern Town Walk', 'Local Food Tour'], imageTag: 'vietnam halong bay boat' },
      { title: 'Cappadocia Balloon Escape', subtitle: 'Istanbul • Goreme • Cave Suite', badge: 'Bucket List', duration: '5 Days / 4 Nights', price: '$1,090', rating: '4.9', category: 'Adventure', desc: 'Float above fairy chimneys at sunrise, stay in a carved stone boutique cave hotel, and explore grand bazaars.', highlights: ['Hot Air Balloon', 'Boutique Cave Hotel', 'Guided Valley Tour'], imageTag: 'cappadocia turkey balloon sky' },
      { title: 'Royal Rajasthan Heritage Circuit', subtitle: 'Jaipur • Jodhpur • Udaipur', badge: 'Culture', duration: '6 Days / 5 Nights', price: '$790', rating: '4.9', category: 'Asia', desc: 'Majestic hill forts, sunset boat rides on Lake Pichola, palace stays, and colorful spice bazaars.', highlights: ['Heritage Palace Stay', 'Private Chauffeur', 'Fort Guided Tours'], imageTag: 'india taj mahal rajasthan heritage' },
      { title: 'Himalayan Basecamp Trek', subtitle: 'Manali • Kasol • Alpine Camps', badge: 'Adventure', duration: '5 Days / 4 Nights', price: '$499', rating: '4.8', category: 'Adventure', desc: 'Guided mountain trail through pine valleys, stargazing campfires, warm local meals, and summit vistas.', highlights: ['Certified Trek Lead', 'Camp Gear Included', 'All Trail Meals'], imageTag: 'camping trek himalaya mountain' },
    ],
    pricing: {
      heading: 'Flexible Travel Tiers',
      subheading: 'Customize any tour package across three comfort levels.',
      plans: [
        { name: 'Explorer (Budget)', price: '$599', period: '/starting', featured: false, features: ['Verified 3★ Boutique Stays', 'Daily Breakfast Included', 'Shared Transfers & Tours', 'WhatsApp Travel Desk'], cta: 'Explore Budget Tours' },
        { name: 'Signature (Popular)', price: '$1,299', period: '/starting', featured: true, features: ['Handpicked 4★ Hotels & Resorts', 'Private Airport Transfers', 'Guided Excursions & Tickets', 'Visa Check & Travel Insurance'], cta: 'Plan Signature Trip' },
        { name: 'Grand Luxe (VIP)', price: '$2,499', period: '/starting', featured: false, features: ['5★ Suites & Private Pool Villas', 'Private Chauffeur & Guide', 'Curated Dining & Experiences', 'Dedicated 24/7 Concierge'], cta: 'Request VIP Itinerary' },
      ],
    },
    faqs: [
      { q: 'Can I customize any tour package for my dates and budget?', a: 'Yes! Every package is fully flexible—adjust trip length, upgrade hotels, add or skip activities, and travel on your preferred dates.' },
      { q: 'Are flights, visas, and travel insurance included?', a: 'Hotel stays, breakfast, sightseeing, and transfers are included by default. International flights, visa assistance, and travel insurance can be added seamlessly.' },
      { q: 'How do payments and cancellations work?', a: 'Reserve your tour with a 20% deposit and pay the balance 21 days before departure. Free date changes or cancellations are available up to 15 days prior.' },
      { q: 'Do you organize solo, honeymoon, and family group trips?', a: 'Absolutely—we curate private honeymoon escapes, kid-friendly family tours, solo-safe adventures, and custom corporate group departures.' },
    ],
    contact: {
      heading: 'Plan Your Next Journey With Us',
      subheading: 'Share your dream destination, dates, and budget—our specialists reply with a custom itinerary within 24 hours.',
      options: ['Book a Tour Package', 'Custom Itinerary Request', 'Honeymoon / Couple Trip', 'Group or Family Tour', 'Visa & Flight Help'],
      submitLabel: 'Get Free Custom Itinerary',
    },
    testimonials: [
      { name: 'Ananya Verma', role: 'Traveled to Swiss Alps', quote: 'Every train transfer, hotel check-in, and mountain excursion ran like clockwork. Honestly the smoothest family holiday we have ever taken.', rating: 5 },
      { name: 'Daniel Brooks', role: 'Honeymoon in Maldives', quote: 'They upgraded our water villa sunset view and arranged a surprise beach dinner without blowing our budget. Pure perfection.', rating: 5 },
      { name: 'Maya Takahashi', role: 'Bali & Kyoto Trip', quote: 'Zero tourist-trap filler—every guide felt like a local friend showing us hidden spots we would never have found alone.', rating: 5 },
    ],
  },

  foodorder: {
    palettes: ['sunset', 'crimson', 'amber', 'emerald', 'rose'],
    appearances: ['light', 'warm', 'dark'],
    brands: [
      { name: 'CraveSwift Kitchen', tag: 'Fresh Meals Delivered Hot in 25 Minutes', headline: 'Hot, Fresh Food From Top Kitchens — Delivered Fast', subheadline: 'Browse chef-made dishes, add to your cart in one tap, and track your delivery live from kitchen to doorstep.', ctaPrimary: 'Order From Menu', ctaSecondary: 'Contact Support' },
      { name: 'ZestDrop Eats', tag: 'Instant Food Ordering, Live Tracking & Daily Deals', headline: 'Every Craving, Cooked Fresh & Delivered in Minutes', subheadline: 'Wood-fired pizzas, gourmet burgers, comforting curries, sushi rolls, and healthy bowls—all sealed fresh and delivered hot.', ctaPrimary: 'Browse Menu', ctaSecondary: 'Partner With Us' },
      { name: 'BiteDash Express', tag: 'Local Favorites & Cloud Kitchen Delivery', headline: 'Real Food, Real Flavor, Zero Waiting at Your Table', subheadline: 'Skip the kitchen tonight. Order handcrafted meals with transparent pricing, instant cart checkout, and contactless delivery.', ctaPrimary: 'Start Ordering', ctaSecondary: 'Catering Help' },
    ],
    stories: [
      'We built our kitchen network to solve one problem: delivery food should taste just as crisp, hot, and generous as dining straight off the chef’s pass.',
      'By combining neighborhood cloud kitchens with smart dispatch routing, your order goes straight from flame to insulated bag in minutes—never sitting on a counter.',
    ],
    metrics: [
      { value: '25 min', label: 'Avg Delivery' },
      { value: '500+', label: 'Partner Kitchens' },
      { value: '4.9/5', label: 'Customer Rating' },
      { value: '100%', label: 'Tamper-Sealed' },
    ],
    servicesHeading: 'Why People Order With Us Every Day',
    servicesSubheading: 'Built for speed, freshness, and stress-free mealtimes.',
    services: [
      { title: 'Express 25-Min Delivery', desc: 'Smart rider routing keeps fries crispy, pizzas bubbling, and bowls chilled from pickup to door.', icon: 'fa-solid fa-motorcycle', imageTag: 'delivery rider express' },
      { title: 'Live Kitchen-to-Door Tracking', desc: 'Watch preparation status and real-time rider ETA directly from your order screen.', icon: 'fa-solid fa-location-crosshairs', imageTag: 'food spread meal' },
      { title: 'Chef-Sealed Hygiene Packs', desc: 'Every meal is packed in insulated, tamper-evident, eco-friendly containers.', icon: 'fa-solid fa-shield-halved', imageTag: 'healthy vegan bowl' },
    ],
    showcase: {
      badge: 'Order Online',
      heading: 'Popular Dishes & Best Sellers',
      subheading: 'Add your favorite dishes to the cart for instant order summary.',
      actionLabel: 'Add to Cart',
      itemType: 'cart_item',
    },
    catalogPool: [
      { title: 'Wood-Fired Margherita Pizza', subtitle: 'Italian • Veg', badge: 'Best Seller', duration: '20–25 min', price: '$12.99', rating: '4.9', category: 'Pizza', desc: 'Hand-stretched sourdough crust, San Marzano tomatoes, fresh mozzarella, and sweet basil.', highlights: ['12-inch Crust', 'Fresh Basil', 'Garlic Dip'], imageTag: 'pizza margherita italian' },
      { title: 'Double Smash Cheese Burger', subtitle: 'American • Combo', badge: 'Popular', duration: '18–22 min', price: '$10.49', rating: '4.8', category: 'Burgers', desc: 'Crispy-edge seared patties, melted aged cheddar, caramelized onions, and house sauce.', highlights: ['Toasted Brioche', 'Seasoned Fries', 'House Sauce'], imageTag: 'burger fries gourmet' },
      { title: 'Salmon Dragon Sushi Roll', subtitle: 'Japanese • 8 pcs', badge: 'Chef Pick', duration: '25–30 min', price: '$15.99', rating: '4.9', category: 'Asian', desc: 'Fresh Atlantic salmon, creamy avocado, toasted sesame, and spicy yuzu drizzle.', highlights: ['8 Hand Rolls', 'Wasabi & Ginger', 'Soy Glaze'], imageTag: 'sushi japanese roll' },
      { title: 'Butter Chicken & Garlic Naan', subtitle: 'Indian • Mild Spice', badge: 'Best Seller', duration: '25–30 min', price: '$13.49', rating: '4.9', category: 'Indian', desc: 'Slow-simmered velvety tomato masala paired with char-baked flaky garlic naan.', highlights: ['Full Curry Bowl', '2 Garlic Naans', 'Mint Chutney'], imageTag: 'indian curry biryani naan' },
      { title: 'Avocado Harvest Poke Bowl', subtitle: 'Healthy • Vegan', badge: 'Fresh', duration: '15–20 min', price: '$11.99', rating: '4.8', category: 'Healthy', desc: 'Warm quinoa, ripe avocado, roasted sweet potato, edamame, and sesame-ginger dressing.', highlights: ['High Protein', 'Gluten Free', 'Fresh Greens'], imageTag: 'salad bowl healthy poke vegan' },
      { title: 'Truffle Creamy Alfredo Pasta', subtitle: 'Italian • Veg', badge: 'Comfort', duration: '22–28 min', price: '$13.99', rating: '4.8', category: 'Pasta', desc: 'Al dente fettuccine folded in aged parmesan cream with roasted garlic and cracked pepper.', highlights: ['Herb Breadstick', 'Aged Parmesan', 'Freshly Cooked'], imageTag: 'pasta noodles italian' },
      { title: 'Smoky Charcoal BBQ Skewers', subtitle: 'Grill • High Protein', badge: 'New', duration: '25–30 min', price: '$14.49', rating: '4.8', category: 'Grill', desc: 'Flame-grilled marinated skewers served with herb rice, charred peppers, and garlic dip.', highlights: ['4 Skewers', 'Herb Rice', 'Charred Veggies'], imageTag: 'bbq kebab skewer grill' },
      { title: 'Fluffy Berry Pancake Stack', subtitle: 'Dessert • Breakfast', badge: 'Sweet', duration: '15–20 min', price: '$8.99', rating: '4.9', category: 'Dessert', desc: 'Three buttermilk stacks layered with fresh berries, whipped cream, and warm maple syrup.', highlights: ['Warm Maple', 'Fresh Berries', 'Served All Day'], imageTag: 'breakfast pancake brunch sweet' },
    ],
    faqs: [
      { q: 'How fast is your food delivery?', a: 'Average delivery time is 20–30 minutes depending on your distance and kitchen prep time.' },
      { q: 'Is there a minimum order value?', a: 'No minimum order required. Delivery is free on orders over $25.' },
      { q: 'Can I customize spice levels and toppings?', a: 'Yes! Note allergies, spice preferences, or extra toppings right before checkout.' },
      { q: 'What if an item arrives cold or missing?', a: 'Report it in one tap for an instant replacement or full refund—no waiting.' },
    ],
    contact: {
      heading: 'Order Help & Restaurant Partnerships',
      subheading: 'Questions about an order, catering trays, or listing your restaurant? Reach out anytime.',
      options: ['Live Order Support', 'Bulk / Office Catering', 'List Your Restaurant', 'Delivery Partner Signup'],
      submitLabel: 'Send Message',
    },
    testimonials: [
      { name: 'Rohan Kapoor', role: 'Regular Customer', quote: 'Ordered the butter chicken and smash burger on a rainy Friday—arrived piping hot in 22 minutes flat.', rating: 5 },
      { name: 'Hannah Miller', role: 'Weekly Lunch Club', quote: 'Finally a food site where the healthy bowls actually look and taste fresh instead of soggy.', rating: 5 },
      { name: 'Carlos Mendez', role: 'Verified Order', quote: 'Cart checkout is effortless and the packaging keeps everything crisp. Our go-to dinner spot now.', rating: 5 },
    ],
  },

  automotive: {
    palettes: ['slate', 'crimson', 'indigo', 'gold', 'amber', 'emerald'].map((p) => (p === 'slate' ? 'sky' : p)),
    appearances: ['dark', 'light'],
    brands: [
      { name: 'Apex Prestige Motors', tag: 'Certified Luxury Cars, Supercars & Private Sourcing', headline: 'Hand-Selected Performance & Luxury Vehicles Ready to Drive', subheadline: 'Every vehicle passes a 150-point inspection, verified history audit, and white-glove concierge delivery straight to your driveway.', ctaPrimary: 'View Inventory', ctaSecondary: 'Book Test Drive' },
      { name: 'Meridian Auto Gallery', tag: 'Exotic Showroom, Classic Collectibles & EV Performance', headline: 'Curated Machines Engineered for Pure Driving Joy', subheadline: 'From track-bred coupes to executive electric grand tourers, discover transparent pricing and bespoke financing options.', ctaPrimary: 'Explore Showroom', ctaSecondary: 'Value Trade-In' },
      { name: 'Veloce Drive Collection', tag: 'Performance Coupes, Luxury SUVs & Concierge Care', headline: 'Where Precision Engineering Meets Effortless Acquisition', subheadline: 'Browse inspected luxury inventory, compare specs side by side, and reserve your private showroom viewing today.', ctaPrimary: 'Browse Cars', ctaSecondary: 'Contact Advisor' },
      { name: 'IronCrest Automotive', tag: 'Modern Performance, SUVs & Certified Pre-Owned', headline: 'Drive Smarter With Verified Luxury & Exotic Cars', subheadline: 'No dealership guesswork—every listing includes verified mileage, warranty protection, and nationwide enclosed delivery.', ctaPrimary: 'See All Vehicles', ctaSecondary: 'Schedule Visit' },
    ],
    stories: [
      'Founded by former motorsport engineers and collectors, we treat every car acquisition like a curated piece of engineering—prioritizing clean history, mechanical perfection, and honest communication.',
      'We stripped away high-pressure sales floors to create a calm, transparent buying experience backed by factory-trained inspectors and flexible global delivery.',
    ],
    metrics: [
      { value: '150-pt', label: 'Inspection Check' },
      { value: '420+', label: 'Cars Delivered' },
      { value: '4.9/5', label: 'Buyer Rating' },
      { value: '24 mo', label: 'Warranty Option' },
    ],
    servicesHeading: 'Showroom & Ownership Services',
    servicesSubheading: 'Complete support before, during, and long after you get the keys.',
    services: [
      { title: 'Certified Vehicle Sourcing', desc: 'Can’t spot the exact trim or color? Our scouts locate off-market specs worldwide.', icon: 'fa-solid fa-magnifying-glass', imageTag: 'supercar showroom dark' },
      { title: 'Tailored Finance & Leasing', desc: 'Competitive prime APR, balloon leases, and instant trade-in equity appraisals.', icon: 'fa-solid fa-calculator', imageTag: 'luxury sedan interior' },
      { title: 'Ceramic Coating & Detailing', desc: 'Self-healing PPF wraps, paint correction, and interior leather preservation in-house.', icon: 'fa-solid fa-spray-can-sparkles', imageTag: 'detailing wash ceramic polish' },
    ],
    showcase: {
      badge: 'Inventory',
      heading: 'Featured Showroom Vehicles',
      subheading: 'Inspect specs, compare categories, and book a private test drive or video walkthrough.',
      actionLabel: 'Reserve Viewing',
      itemType: 'vehicle',
    },
    catalogPool: [
      { title: 'Porsche 911 Carrera GTS', subtitle: '2024 • 473 HP • 3,200 mi', badge: 'Featured', duration: '0–60 in 3.2s', price: '$158,900', rating: '5.0', category: 'Coupe', desc: 'Finished in jet black metallic with Sport Chrono package, carbon ceramics, and full PPF protection.', highlights: ['Twin-Turbo Flat-6', 'Sport Chrono', 'Clean CarFax'], imageTag: 'porsche supercar black' },
      { title: 'Ferrari 296 GTB Hybrid', subtitle: '2024 • 819 HP • 1,450 mi', badge: 'Exotic', duration: '0–60 in 2.7s', price: '$349,000', rating: '5.0', category: 'Supercar', desc: 'Rosso Corsa masterpiece blending twin-turbo V6 precision with instantaneous hybrid thrust.', highlights: ['Carbon Driver Zone', 'Front Lift System', 'Factory Warranty'], imageTag: 'ferrari red supercar italian' },
      { title: 'Lamborghini Huracán EVO', subtitle: '2023 • 630 HP • 4,800 mi', badge: 'Hot', duration: '0–60 in 2.9s', price: '$264,500', rating: '4.9', category: 'Supercar', desc: 'Naturally aspirated V10 symphony with rear-wheel steering, Alcantara cabin, and forged rims.', highlights: ['5.2L V10 Engine', 'Carbon Seats', 'Exhaust Valve'], imageTag: 'lamborghini supercar orange exotic' },
      { title: 'Audi R8 V10 Performance', subtitle: '2023 • 602 HP • 6,100 mi', badge: 'Collector', duration: '0–60 in 3.1s', price: '$179,000', rating: '4.9', category: 'Coupe', desc: 'Everyday supercar comfort with quattro grip, crisp white finish, and Bang & Olufsen audio.', highlights: ['Quattro AWD', 'Carbon Trim', 'Full PPF'], imageTag: 'audi r8 white supercar' },
      { title: 'Mercedes-AMG G63 SUV', subtitle: '2024 • 577 HP • 2,900 mi', badge: 'Luxury SUV', duration: '4.0L V8 Biturbo', price: '$194,800', rating: '4.9', category: 'SUV', desc: 'Commanding presence with diamond-stitched Nappa leather, adaptive suspension, and night package.', highlights: ['Night Package', 'Burmester Audio', 'Heated/Cooled Seats'], imageTag: 'mercedes amg suv silver' },
      { title: 'Tesla Model S Plaid', subtitle: '2024 • 1,020 HP • 5,400 mi', badge: 'Electric', duration: '0–60 in 1.99s', price: '$84,900', rating: '4.8', category: 'EV', desc: 'Tri-motor electric hyper-sedan delivering 396 miles of range and track-grade acceleration.', highlights: ['Tri-Motor AWD', '396 mi Range', 'Autopilot'], imageTag: 'tesla ev electric sedan modern' },
      { title: 'Range Rover Autobiography', subtitle: '2024 • 523 HP • 4,100 mi', badge: 'Executive', duration: 'LWB Edition', price: '$162,000', rating: '4.9', category: 'SUV', desc: 'First-class rear executive lounge seating, whisper-quiet air ride, and panoramic glass roof.', highlights: ['Executive Rear', 'Air Suspension', '360° Cameras'], imageTag: 'range rover suv luxury' },
      { title: 'BMW M4 Competition Coupe', subtitle: '2024 • 503 HP • 7,200 mi', badge: 'Track Ready', duration: '0–60 in 3.4s', price: '$78,500', rating: '4.8', category: 'Coupe', desc: 'Razor-sharp handling, carbon bucket seats, and full dealership maintenance records.', highlights: ['Carbon Buckets', 'Head-Up Display', 'M Driver Pack'], imageTag: 'bmw sedan coupe german' },
    ],
    faqs: [
      { q: 'Can I book a live video walkaround before visiting?', a: 'Yes! We offer HD FaceTime/Zoom walkarounds including cold-start audio, paint meter readings, and undercarriage views.' },
      { q: 'Do you accept trade-ins and offer financing?', a: 'We accept most luxury and performance trade-ins with same-day valuation and partner with top auto lenders.' },
      { q: 'Can you deliver the car directly to my home?', a: 'Yes, we provide fully insured enclosed carrier delivery nationwide right to your driveway.' },
      { q: 'Are all cars inspected and warranty eligible?', a: 'Every vehicle passes a 150-point inspection and qualifies for extended bumper-to-bumper coverage.' },
    ],
    contact: {
      heading: 'Schedule a Private Viewing or Appraisal',
      subheading: 'Reach our showroom advisors for test drives, custom sourcing, or trade-in valuations.',
      options: ['Book Test Drive', 'Request Video Walkaround', 'Sell or Trade My Car', 'Financing Quote', 'Custom Car Sourcing'],
      submitLabel: 'Request Showroom Appointment',
    },
    testimonials: [
      { name: 'Vikram Singh', role: 'Purchased 911 Carrera', quote: 'Zero pushiness, crystal-clear inspection report, and enclosed delivery arrived exactly on schedule.', rating: 5 },
      { name: 'Mark Reynolds', role: 'Purchased AMG G63', quote: 'They sourced the exact matte-silver spec I searched six months for in less than ten days.', rating: 5 },
      { name: 'Sophia Alvarez', role: 'Trade-In & Upgrade', quote: 'Fair trade-in value and paperwork completed in under an hour. Best car buying experience I have had.', rating: 5 },
    ],
  },

  hotel: {
    palettes: ['gold', 'amber', 'teal', 'ocean', 'emerald'],
    appearances: ['warm', 'light', 'dark'],
    brands: [
      { name: 'The Grand Azure Resort', tag: 'Coastal Luxury Suites, Private Beach & Spa', headline: 'Wake Up to Ocean Horizons & Unhurried Luxury', subheadline: 'Sunlit suites, private plunge pools, chef-crafted dining, and a tranquil coastal spa designed for restorative stays.', ctaPrimary: 'View Rooms & Suites', ctaSecondary: 'Book Stay' },
      { name: 'Aurum Sanctuary Hotel', tag: 'Boutique Architecture, Rooftop Pool & Fine Dining', headline: 'A Calm Boutique Escape Crafted for Modern Travelers', subheadline: 'Thoughtfully designed king suites, organic morning breakfasts, heated rooftop infinity pool, and warm personal hospitality.', ctaPrimary: 'Explore Suites', ctaSecondary: 'Reserve Room' },
    ],
    showcase: {
      badge: 'Accommodations',
      heading: 'Signature Rooms, Suites & Villas',
      subheading: 'Compare nightly rates and amenities, then reserve directly for best-rate perks.',
      actionLabel: 'Book Room',
      itemType: 'room',
    },
    catalogPool: [
      { title: 'Deluxe Ocean View King', subtitle: '480 sq ft • 2 Guests • Balcony', badge: 'Popular', duration: 'Per Night', price: '$289', rating: '4.9', category: 'Rooms', desc: 'Private sea-facing balcony, rainfall marble shower, Egyptian cotton linens, and espresso bar.', highlights: ['Free Breakfast', 'Sea View Balcony', 'Late Checkout'], imageTag: 'deluxe room bed minimal hotel' },
      { title: 'Panoramic Infinity Suite', subtitle: '820 sq ft • 3 Guests • Terrace', badge: 'Best Seller', duration: 'Per Night', price: '$495', rating: '5.0', category: 'Suites', desc: 'Separate lounge, soaking tub overlooking the bay, and complimentary evening cocktail hour.', highlights: ['Living Lounge', 'Club Lounge Access', 'Airport Pickup'], imageTag: 'suite bedroom room king luxury' },
      { title: 'Private Plunge Pool Villa', subtitle: '1,450 sq ft • 4 Guests • Garden', badge: 'Luxury', duration: 'Per Night', price: '$890', rating: '5.0', category: 'Villas', desc: 'Walled tropical sanctuary with heated plunge pool, outdoor daybed, and dedicated butler service.', highlights: ['Private Pool', 'Dedicated Butler', 'In-Villa Dining'], imageTag: 'cabana beach ocean sun villa' },
      { title: 'Coastal Penthouse Residence', subtitle: '2,100 sq ft • 6 Guests • Rooftop', badge: 'VIP', duration: 'Per Night', price: '$1,450', rating: '5.0', category: 'Villas', desc: 'Two-bedroom top-floor residence with panoramic sunset terrace, private dining table, and spa perks.', highlights: ['2 Bedrooms', 'Sunset Terrace', 'Free Spa Pass'], imageTag: 'penthouse suite ocean view' },
      { title: 'Garden Courtyard Twin', subtitle: '450 sq ft • 2 Guests • Patio', badge: 'Value', duration: 'Per Night', price: '$229', rating: '4.8', category: 'Rooms', desc: 'Peaceful botanical courtyard patio, dual plush beds, fast Wi-Fi, and complimentary pool access.', highlights: ['Garden Patio', 'High-Speed Wi-Fi', 'Spa Access'], imageTag: 'room interior modern suite' },
      { title: 'Spa Wellness Retreat Suite', subtitle: '680 sq ft • 2 Guests • Sauna', badge: 'Wellness', duration: 'Per Night', price: '$420', rating: '4.9', category: 'Suites', desc: 'Includes private steam room, aromatherapy turndown, daily yoga class, and 60-min massage credit.', highlights: ['Private Sauna', 'Yoga Included', 'Massage Credit'], imageTag: 'spa pool wellness relax' },
    ],
  },

  restaurant: {
    palettes: ['amber', 'crimson', 'sunset', 'gold', 'emerald'],
    appearances: ['warm', 'dark', 'light'],
    brands: [
      { name: 'Ember & Olive Bistro', tag: 'Wood-Fired Cuisine, Seasonal Plates & Wine Bar', headline: 'Seasonal Ingredients Fired Over Oak & Served With Heart', subheadline: 'Fresh handmade pasta, charred small plates, organic wines, and a glowing neighborhood dining room made for long evenings.', ctaPrimary: 'View Menu', ctaSecondary: 'Reserve Table' },
      { name: 'Saffron & Hearth Kitchen', tag: 'Contemporary Dining, Chef Tasting Menu & Cocktails', headline: 'Bold Flavors, Warm Hospitality & Unforgettable Evenings', subheadline: 'From intimate date nights to celebratory dinners, explore plates crafted fresh every day from local partner farms.', ctaPrimary: 'Explore Dishes', ctaSecondary: 'Book a Table' },
    ],
    showcase: {
      badge: 'Signature Menu',
      heading: 'Chef’s Favorite Dishes & Pairings',
      subheading: 'Prepared daily with peak-season produce. Tap any dish to reserve a table.',
      actionLabel: 'Reserve Table',
      itemType: 'dish',
    },
    catalogPool: [
      { title: 'Wood-Fired Ribeye Steak', subtitle: 'Main • Gluten-Free', badge: 'Signature', duration: '350g Dry-Aged', price: '$38', rating: '4.9', category: 'Mains', desc: 'Oak-grilled 28-day dry-aged ribeye finished with rosemary bone-marrow butter and sea salt.', highlights: ['28-Day Aged', 'Garlic Herb Butter', 'Charred Shallot'], imageTag: 'steak grill ribs meat signature' },
      { title: 'Hand-Rolled Truffle Pasta', subtitle: 'Pasta • Vegetarian', badge: 'Best Seller', duration: 'Fresh Daily', price: '$26', rating: '4.9', category: 'Pasta', desc: 'Silky tagliatelle tossed in aged pecorino emulsion and shaved seasonal black truffle.', highlights: ['Handmade Pasta', 'Black Truffle', 'Aged Pecorino'], imageTag: 'pasta italian handmade dish' },
      { title: 'Heirloom Burrata & Fig Salad', subtitle: 'Starter • Veg', badge: 'Fresh', duration: 'Seasonal', price: '$16', rating: '4.8', category: 'Starters', desc: 'Creamy artisanal burrata with roasted figs, pistachio crunch, mint, and aged balsamic.', highlights: ['Farm Burrata', 'Roasted Figs', 'Olive Oil'], imageTag: 'salad starter fresh plating' },
      { title: 'Chef’s 6-Course Tasting Menu', subtitle: 'Experience • Wine Optional', badge: 'Chef Pick', duration: 'Per Guest', price: '$89', rating: '5.0', category: 'Tasting', desc: 'Six seasonal courses celebrating local harvests, hearth roasting, and house-made pastries.', highlights: ['6 Courses', 'Veg Option', 'Cellar Pairing'], imageTag: 'fine dining plating chef gourmet' },
      { title: 'Smoked Citrus Negroni', subtitle: 'Bar • Signature Cocktail', badge: 'Popular', duration: 'Crafted Live', price: '$14', rating: '4.9', category: 'Drinks', desc: 'Small-batch botanical gin, sweet vermouth, bitter aperitivo, and cedar-smoked orange peel.', highlights: ['House Infusion', 'Hand-Cut Ice', 'Smoked Citrus'], imageTag: 'cocktail mixology bar drink' },
      { title: 'Sommelier Vintage Flight', subtitle: 'Cellar • 3 Glasses', badge: 'Pairing', duration: 'Tasting Flight', price: '$29', rating: '4.9', category: 'Drinks', desc: 'Three curated natural and Grand Cru pours selected to complement your dinner courses.', highlights: ['3 Curated Pours', 'Tasting Notes', 'Old & New World'], imageTag: 'wine cellar sommelier pairing' },
    ],
  },

  realestate: {
    palettes: ['gold', 'amber', 'emerald', 'indigo', 'teal'],
    appearances: ['light', 'warm', 'dark'],
    brands: [
      { name: 'Aura Crest Estates', tag: 'Modern Residences, Coastal Villas & Advisory', headline: 'Find Architectural Homes Built for Extraordinary Living', subheadline: 'Browse verified listings, transparent pricing, private tours, and expert guidance across premier neighborhoods.', ctaPrimary: 'Browse Listings', ctaSecondary: 'Book Viewing' },
      { name: 'Keystone Living Properties', tag: 'Luxury Homes, Penthouses & Investment Estates', headline: 'Spaces That Elevate Everyday Life & Long-Term Value', subheadline: 'Handpicked residential homes, sunlit apartments, and off-market opportunities backed by trusted local brokers.', ctaPrimary: 'View Properties', ctaSecondary: 'List Your Home' },
    ],
    showcase: {
      badge: 'Featured Listings',
      heading: 'Properties Open for Private Viewing',
      subheading: 'Filter by property type and schedule a personal walkthrough with an advisor.',
      actionLabel: 'Book Viewing',
      itemType: 'property',
    },
    catalogPool: [
      { title: 'The Glass Pavilion Villa', subtitle: '4 Beds • 4.5 Baths • 3,800 sq ft', badge: 'Featured', duration: 'Coastal Hills', price: '$2,450,000', rating: '5.0', category: 'Villas', desc: 'Floor-to-ceiling ocean glass walls, heated infinity pool, chef kitchen, and smart climate control.', highlights: ['Infinity Pool', 'Ocean Views', '3-Car Garage'], imageTag: 'villa modern luxury house' },
      { title: 'Skyline Corner Penthouse', subtitle: '3 Beds • 3 Baths • 2,400 sq ft', badge: 'New', duration: 'Downtown Core', price: '$1,680,000', rating: '4.9', category: 'Penthouses', desc: 'Wraparound sunset terrace, private elevator foyer, marble island kitchen, and concierge lobby.', highlights: ['Private Elevator', 'Sunset Terrace', 'Gym & Spa'], imageTag: 'living sofa bright penthouse' },
      { title: 'Minimalist Garden Residence', subtitle: '3 Beds • 2.5 Baths • 2,150 sq ft', badge: 'Family', duration: 'Oakwood Park', price: '$985,000', rating: '4.8', category: 'Homes', desc: 'Warm oak flooring, landscaped courtyard deck, energy-efficient solar roof, and top school zone.', highlights: ['Solar Ready', 'Private Garden', 'Quiet Street'], imageTag: 'minimal facade house garden' },
      { title: 'Poolside Courtyard Estate', subtitle: '5 Beds • 5 Baths • 4,600 sq ft', badge: 'Exclusive', duration: 'West Ridge', price: '$3,190,000', rating: '5.0', category: 'Villas', desc: 'Resort-style backyard with lap pool, guest casita, wine cellar, and acoustic cinema lounge.', highlights: ['Guest Casita', 'Wine Cellar', 'Lap Pool'], imageTag: 'pool deck modern villa' },
      { title: 'Modern Loft Apartment', subtitle: '2 Beds • 2 Baths • 1,350 sq ft', badge: 'Hot Deal', duration: 'Arts District', price: '$690,000', rating: '4.8', category: 'Apartments', desc: 'Open-plan living with chef island, tall timber ceilings, and walkable cafés right downstairs.', highlights: ['Walkable Area', 'Designer Kitchen', 'Balcony'], imageTag: 'kitchen island interior apartment' },
      { title: 'Architectural Duplex Home', subtitle: '4 Beds • 3.5 Baths • 2,950 sq ft', badge: 'Move-In Ready', duration: 'Harbor View', price: '$1,320,000', rating: '4.9', category: 'Homes', desc: 'Contemporary facade, sunlit double-height atrium, custom wardrobes, and rooftop lounge deck.', highlights: ['Rooftop Deck', 'Double Height', 'EV Charger'], imageTag: 'architecture house luxury design' },
    ],
  },

  ecommerce: {
    palettes: ['violet', 'indigo', 'emerald', 'rose', 'amber'],
    appearances: ['light', 'dark'],
    brands: [
      { name: 'Velour Goods Co.', tag: 'Curated Essentials, Fast Shipping & Easy Returns', headline: 'Thoughtfully Made Everyday Goods — Delivered Fast', subheadline: 'Shop minimalist tech accessories, apparel, home upgrades, and lifestyle favorites backed by 30-day free returns.', ctaPrimary: 'Shop Featured', ctaSecondary: 'Support' },
      { name: 'Kora Market', tag: 'Modern Lifestyle Store & Daily Drops', headline: 'Quality Products You Will Love Using Every Single Day', subheadline: 'Handpicked design-led gear across electronics, fashion, audio, and home living—no clutter, just great craft.', ctaPrimary: 'Browse Store', ctaSecondary: 'Contact Us' },
    ],
    showcase: {
      badge: 'Shop Now',
      heading: 'Trending Products & Best Sellers',
      subheading: 'Tap Add to Cart to build your bag with live subtotal calculation.',
      actionLabel: 'Add to Cart',
      itemType: 'cart_item',
    },
    catalogPool: [
      { title: 'Studio ANC Wireless Headphones', subtitle: 'Audio • 40h Battery', badge: 'Best Seller', duration: 'In Stock', price: '$149', rating: '4.9', category: 'Tech', desc: 'Adaptive noise cancellation, plush memory-foam cups, and crystal-clear dual-mic calls.', highlights: ['40h Playback', 'USB-C Fast Charge', '2-Year Warranty'], imageTag: 'headphones audio gadget' },
      { title: 'Chrono Minimalist Steel Watch', subtitle: 'Accessories • Waterproof', badge: 'Popular', duration: 'In Stock', price: '$119', rating: '4.8', category: 'Accessories', desc: 'Sapphire crystal glass, brushed stainless case, and interchangeable Italian leather strap.', highlights: ['5 ATM Water Resist', 'Sapphire Glass', 'Gift Box'], imageTag: 'watch minimal product accessory' },
      { title: 'AeroRun Knit Sneakers', subtitle: 'Footwear • Unisex', badge: 'Trending', duration: 'Sizes 6–12', price: '$94', rating: '4.9', category: 'Fashion', desc: 'Featherlight breathable knit upper paired with responsive cushioned sole for all-day wear.', highlights: ['Breathable Knit', 'Memory Insole', 'Free Exchange'], imageTag: 'shoes sneaker sport' },
      { title: 'Retro Instant Film Camera', subtitle: 'Gadgets • Classic Edition', badge: 'New', duration: 'In Stock', price: '$129', rating: '4.8', category: 'Tech', desc: 'Capture crisp nostalgic prints in seconds with auto exposure and built-in selfie lens.', highlights: ['Auto Flash', '20 Prints Pack', 'Strap Included'], imageTag: 'camera product minimal retro' },
      { title: 'Scandi Lounge Accent Sofa', subtitle: 'Home • 3-Seater', badge: 'Free Ship', duration: 'Ships 3–5d', price: '$680', rating: '4.9', category: 'Home', desc: 'Stain-resistant woven upholstery over solid kiln-dried hardwood legs for lasting comfort.', highlights: ['Solid Hardwood', 'Washable Covers', '5-Year Frame'], imageTag: 'sofa furniture home decor' },
      { title: 'Pro Creator Tech Bundle', subtitle: 'Tech • 3-Piece Kit', badge: 'Save 20%', duration: 'Limited', price: '$219', rating: '4.9', category: 'Tech', desc: 'Curated desk setup kit including wireless audio, charging dock, and minimalist travel pouch.', highlights: ['Save $55', 'Fast Shipping', '30-Day Trial'], imageTag: 'electronics gadgets tech' },
    ],
  },

  education: {
    palettes: ['indigo', 'sky', 'emerald', 'violet', 'teal'],
    appearances: ['light', 'dark'],
    brands: [
      { name: 'BrightPath Academy', tag: 'Practical Courses, Live Mentorship & Career Outcomes', headline: 'Learn Modern Skills That Open Real Career Doors', subheadline: 'Project-based bootcamps, expert instructors, recognized certificates, and small cohorts designed for steady growth.', ctaPrimary: 'Explore Courses', ctaSecondary: 'Book Counseling' },
      { name: 'NexLearn Institute', tag: 'Live Cohorts, STEM Tracks & Global Certifications', headline: 'Build Future-Ready Knowledge With Hands-On Mentors', subheadline: 'From coding and AI to design and business strategy, master in-demand disciplines at your own pace.', ctaPrimary: 'Browse Programs', ctaSecondary: 'Admissions' },
    ],
    showcase: {
      badge: 'Programs',
      heading: 'Featured Courses & Learning Tracks',
      subheading: 'Compare durations, projects, and tuition—enroll or request a free syllabus.',
      actionLabel: 'Enroll / Syllabus',
      itemType: 'course',
    },
    catalogPool: [
      { title: 'Full-Stack Web Engineering', subtitle: 'Live Cohort • Certificate', badge: 'Best Seller', duration: '12 Weeks', price: '$499', rating: '4.9', category: 'Tech', desc: 'Build 5 real production apps using React, Node.js, databases, and cloud deployment.', highlights: ['5 Live Projects', 'Mentor Reviews', 'Job Prep'], imageTag: 'students laptop study group' },
      { title: 'AI & Data Science Foundations', subtitle: 'Hybrid • Beginner Friendly', badge: 'Trending', duration: '10 Weeks', price: '$549', rating: '4.9', category: 'AI & Data', desc: 'Master Python, data storytelling, machine learning models, and real-world LLM workflows.', highlights: ['Hands-On Labs', 'Capstone App', 'Certificate'], imageTag: 'online course remote laptop' },
      { title: 'UI/UX Product Design Studio', subtitle: 'Portfolio Track • Live', badge: 'Popular', duration: '8 Weeks', price: '$399', rating: '4.8', category: 'Design', desc: 'Design complete mobile and web case studies in Figma with weekly design-critique sessions.', highlights: ['3 Case Studies', 'Figma Systems', '1:1 Feedback'], imageTag: 'chalkboard math teacher class' },
      { title: 'Global Exam & College Prep', subtitle: 'Small Group • 1:12 Ratio', badge: 'Top Rated', duration: '16 Weeks', price: '$349', rating: '4.9', category: 'Academics', desc: 'Structured test strategies, essay coaching, mock exams, and scholarship application guidance.', highlights: ['Weekly Mocks', 'Essay Review', 'Parent Reports'], imageTag: 'campus graduation university' },
    ],
  },

  fitness: {
    palettes: ['emerald', 'crimson', 'amber', 'sky', 'lime'],
    appearances: ['dark', 'light'],
    brands: [
      { name: 'IronForge Athletic Club', tag: 'Strength, Conditioning & Recovery Studio', headline: 'Stronger Every Week With Coaching That Actually Works', subheadline: 'Periodized strength programming, high-energy group sessions, recovery suites, and real accountability coaches.', ctaPrimary: 'View Programs', ctaSecondary: 'Book Free Trial' },
      { name: 'Kinetic Performance Lab', tag: 'Smart Training, Mobility & Athletic Nutrition', headline: 'Train Smarter, Move Pain-Free & Reach Peak Energy', subheadline: 'Science-backed training plans designed for busy professionals, athletes, and complete beginners alike.', ctaPrimary: 'See Memberships', ctaSecondary: 'Start Trial' },
    ],
    showcase: {
      badge: 'Programs',
      heading: 'Training Programs & Class Tracks',
      subheading: 'Choose a focused program or mix classes flexibly with any club membership.',
      actionLabel: 'Start Free Trial',
      itemType: 'program',
    },
    catalogPool: [
      { title: '1-on-1 Strength Coaching', subtitle: 'Personal • Custom Plan', badge: 'Most Popular', duration: '3x / Week', price: '$199/mo', rating: '5.0', category: 'Strength', desc: 'Individual movement screening, progressive lifting plan, and weekly nutrition check-ins.', highlights: ['Body Scan', 'Custom App Plan', 'Coach Chat'], imageTag: 'coach personal training fitness' },
      { title: 'HIIT & Metabolic Burn', subtitle: 'Small Group • 45 Min', badge: 'High Energy', duration: 'Unlimited', price: '$89/mo', rating: '4.9', category: 'Conditioning', desc: 'Heart-rate guided intervals combining kettlebells, sleds, and ergs for maximum stamina.', highlights: ['All Levels', 'Live HR Board', 'Coach Led'], imageTag: 'crossfit kettlebell conditioning' },
      { title: 'Mobility, Core & Pilates', subtitle: 'Studio Class • 50 Min', badge: 'Recovery', duration: 'Unlimited', price: '$79/mo', rating: '4.9', category: 'Mobility', desc: 'Restore joint range, build deep core stability, and leave feeling lighter after work.', highlights: ['Mats Included', 'Small Class', 'Breathwork'], imageTag: 'pilates group cardio class' },
      { title: 'Total Transformation Pass', subtitle: 'All Access + Recovery', badge: 'Best Value', duration: 'Monthly', price: '$149/mo', rating: '5.0', category: 'All Access', desc: 'Full gym access, unlimited classes, sauna & cold plunge recovery, and monthly coaching review.', highlights: ['Sauna & Plunge', 'All Classes', 'Guest Passes'], imageTag: 'gym studio equipment modern' },
    ],
  },
};

/**
 * Generates a unique, richly populated Website Blueprint for any category/prompt
 * WITHOUT repeating recent brand names, themes, layouts, or images.
 */
export function buildBaseBlueprint(prompt, categoryOverride = null, mode = 'single_page') {
  const baseDomain = getDomainKnowledge(prompt || '');
  const category = categoryOverride || (baseDomain?.category && baseDomain.category !== 'custom' ? baseDomain.category : 'custom');
  const richPack = RICH_DOMAIN_PACKS[category];

  const ledger = getUsedBrandsLedger();
  const usedNames = new Set(ledger[category]?.names || []);
  const usedStyles = new Set(ledger[category]?.styles || []);

  // Select brand — prefer unused variant
  let brand;
  if (richPack?.brands?.length) {
    brand = { ...pickUnused(richPack.brands, usedNames, (b) => b.name) };
  } else {
    brand = {
      name: baseDomain.brand?.name || 'Vanguard Studio',
      tag: baseDomain.brand?.tag || 'Tailored Modern Solutions',
      headline: baseDomain.brand?.headline || 'Quality Built Around Your Vision',
      subheadline: baseDomain.brand?.subheadline || 'Modern experiences crafted with precision and personal care.',
      ctaPrimary: 'Explore Offerings',
      ctaSecondary: 'Contact Us',
    };
  }

  // Respect explicit brand name in user prompt e.g. named "SkyJet"
  const customNameMatch = (prompt || '').match(/(?:called|named|brand)\s+["']?([^"',.]+)["']?/i);
  if (customNameMatch?.[1]) {
    brand.name = customNameMatch[1].trim();
  }

  // Choose varied visual style that wasn't just used for this category
  const paletteChoices = richPack?.palettes || ALL_PALETTES;
  const appearanceChoices = richPack?.appearances || ALL_APPEARANCES;

  let chosenStyle = {
    palette: pick(paletteChoices),
    appearance: pick(appearanceChoices),
    layoutVariant: pick(ALL_LAYOUTS),
  };
  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = {
      palette: pick(paletteChoices),
      appearance: pick(appearanceChoices),
      layoutVariant: pick(ALL_LAYOUTS),
    };
    const sig = `${candidate.palette}-${candidate.appearance}-${candidate.layoutVariant}`;
    if (!usedStyles.has(sig)) {
      chosenStyle = candidate;
      break;
    }
  }

  // Respect explicit appearance requests inside the prompt itself!
  const lower = (prompt || '').toLowerCase();
  if (lower.includes('light mode') || lower.includes('light theme') || lower.includes('white theme') || lower.includes('clean bright')) {
    chosenStyle.appearance = 'light';
  } else if (lower.includes('dark mode') || lower.includes('dark theme')) {
    chosenStyle.appearance = 'dark';
  } else if (lower.includes('warm theme') || lower.includes('cream') || lower.includes('beige')) {
    chosenStyle.appearance = 'warm';
  }

  // Explicit palette keywords in prompt
  const paletteHits = {
    emerald: ['green', 'emerald', 'nature', 'eco'],
    ocean: ['blue', 'ocean', 'navy', 'sea'],
    sunset: ['orange', 'sunset', 'warm orange', 'coral'],
    rose: ['pink', 'rose', 'floral', 'romantic'],
    violet: ['purple', 'violet'],
    gold: ['gold', 'luxury gold'],
    crimson: ['red', 'crimson'],
    teal: ['teal', 'aqua', 'cyan'],
    amber: ['amber', 'yellow', 'coffee'],
    indigo: ['indigo'],
  };
  for (const [pal, words] of Object.entries(paletteHits)) {
    if (words.some((w) => lower.includes(w))) {
      chosenStyle.palette = pal;
      break;
    }
  }

  // Image density preference
  let imageDensity = 'balanced';
  if (lower.includes('no image') || lower.includes('without image') || lower.includes('text only')) {
    imageDensity = 'none';
  } else if (lower.includes('minimal image') || lower.includes('less image') || lower.includes('no unnecessary image') || lower.includes('fewer image')) {
    imageDensity = 'minimal';
  }

  // Story
  const story = richPack?.stories?.length
    ? pick(richPack.stories)
    : baseDomain.aboutStory || `At ${brand.name}, we combine craft, reliability, and genuine customer care to deliver results that last.`;

  // Metrics
  const metrics = richPack?.metrics || [
    { value: '99%', label: 'Client Satisfaction' },
    { value: '12k+', label: 'Happy Customers' },
    { value: '4.9/5', label: 'Average Rating' },
    { value: '24/7', label: 'Dedicated Care' },
  ];

  // Services
  const services = (richPack?.services || baseDomain.services || []).map((s) => ({
    title: s.title,
    desc: s.desc,
    icon: s.icon || 'fa-solid fa-sparkles',
    imageTag: s.imageTag || s.title,
  }));

  // Showcase (Tour Packages / Menu / Vehicles / Rooms / Listings / Products / Courses)
  let showcase = null;
  if (richPack?.catalogPool?.length) {
    let pool = [...richPack.catalogPool];
    // Contextual focus filtering if user asks for a sub-niche (e.g. "honeymoon", "adventure", "europe", "healthy", "suv")
    if (lower.includes('honeymoon') || lower.includes('couple') || lower.includes('romantic')) {
      const focused = pool.filter((it) => `${it.title} ${it.badge} ${it.category} ${it.desc}`.toLowerCase().match(/honeymoon|romantic|maldives|santorini|paris|bali|villa|couple/));
      if (focused.length >= 3) pool = [...focused, ...pool.filter((p) => !focused.includes(p))];
    } else if (lower.includes('adventure') || lower.includes('trek') || lower.includes('safari')) {
      const focused = pool.filter((it) => `${it.title} ${it.badge} ${it.category} ${it.desc}`.toLowerCase().match(/adventure|safari|trek|lights|balloon|mountain|camp/));
      if (focused.length >= 3) pool = [...focused, ...pool.filter((p) => !focused.includes(p))];
    } else if (lower.includes('budget') || lower.includes('cheap') || lower.includes('affordable')) {
      const focused = pool.filter((it) => `${it.badge} ${it.desc}`.toLowerCase().includes('budget') || parseFloat((it.price || '9999').replace(/[^0-9.]/g, '')) < 1000);
      if (focused.length >= 3) pool = [...focused, ...pool.filter((p) => !focused.includes(p))];
    } else {
      pool = shuffle(pool);
    }
    const desiredCount = category === 'travel' || category === 'foodorder' || category === 'automotive' ? 6 : 6;
    const selectedItems = pool.slice(0, Math.min(desiredCount, pool.length)).map((it, idx) => ({
      ...it,
      id: `item_${Date.now()}_${idx}`,
    }));
    showcase = {
      ...richPack.showcase,
      items: selectedItems,
    };
  } else if (baseDomain.services?.length) {
    showcase = {
      badge: 'Featured Offerings',
      heading: `Signature ${brand.name.split(' ')[0]} Experiences`,
      subheading: 'Explore tailored offerings crafted around your goals.',
      actionLabel: 'Inquire Now',
      itemType: 'offering',
      items: baseDomain.services.map((s, idx) => ({
        id: `item_${Date.now()}_${idx}`,
        title: s.title,
        subtitle: category.charAt(0).toUpperCase() + category.slice(1),
        badge: idx === 0 ? 'Popular' : 'Featured',
        duration: 'Flexible',
        price: 'Custom Quote',
        rating: '4.9',
        category: 'Services',
        desc: s.desc,
        highlights: ['Verified Quality', 'Dedicated Expert', 'Fast Turnaround'],
        imageTag: s.title,
      })),
    };
  }

  // Sections order (omit unnecessary gallery if minimal/none!)
  const sections = ['hero', 'metrics'];
  if (showcase?.items?.length) sections.push('showcase');
  if (services.length) sections.push('services');
  sections.push('about');
  if (imageDensity !== 'minimal' && imageDensity !== 'none' && !lower.includes('no gallery')) {
    sections.push('gallery');
  }
  if (richPack?.pricing && (lower.includes('pricing') || lower.includes('plan') || category === 'travel' || category === 'fitness')) {
    sections.push('pricing');
  }
  sections.push('testimonials', 'faq', 'contact');

  // Clean testimonials without "Nexio AI" self-promo
  const testimonials = richPack?.testimonials
    ? shuffle(richPack.testimonials)
    : [
        { name: 'Priya Nair', role: 'Verified Client', quote: `The attention to detail from ${brand.name} exceeded every expectation. Smooth communication from start to finish.`, rating: 5 },
        { name: 'Marcus Hale', role: 'Long-Term Customer', quote: 'Dependable, transparent, and genuinely focused on getting the details right. Happily recommended to colleagues.', rating: 5 },
        { name: 'Claire Bennett', role: 'Recent Booking', quote: 'Easy to browse, quick to respond, and outstanding quality when it mattered most.', rating: 5 },
      ];

  const domainSlug = brand.name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'nexiobrand';
  const contact = {
    heading: richPack?.contact?.heading || `Connect With ${brand.name}`,
    subheading: richPack?.contact?.subheading || 'Send us a quick note and our team will respond promptly.',
    address: baseDomain.contactInfo?.address || '240 Central Avenue, Suite 300',
    email: `hello@${domainSlug}.com`,
    phone: baseDomain.contactInfo?.phone || '+1 (800) 555-0194',
    hours: 'Mon – Sun: 9:00 AM – 9:00 PM',
    options: richPack?.contact?.options || baseDomain.contactInfo?.options || ['General Inquiry', 'Booking Request', 'Custom Package', 'Support'],
    submitLabel: richPack?.contact?.submitLabel || 'Send Inquiry',
  };

  recordUsedBrand(category, brand.name, `${chosenStyle.palette}-${chosenStyle.appearance}-${chosenStyle.layoutVariant}`);

  return {
    id: `site_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    category,
    mode,
    sourcePrompt: prompt,
    brand,
    style: chosenStyle,
    imageDensity,
    sections,
    metrics,
    about: {
      badge: 'About Us',
      heading: `Why Travelers & Clients Trust ${brand.name}`,
      story,
      pillars: baseDomain.pillars || [
        { title: 'Transparent Value', desc: 'Honest details and zero hidden surprises.' },
        { title: 'Curated Quality', desc: 'Every experience is vetted before it reaches you.' },
        { title: 'Human Support', desc: 'Real specialists ready whenever you have questions.' },
      ],
    },
    servicesHeading: richPack?.servicesHeading || 'Our Core Services',
    servicesSubheading: richPack?.servicesSubheading || 'Practical, reliable offerings built around your needs.',
    services,
    showcase,
    pricing: richPack?.pricing || null,
    ctaBanner: {
      heading: `Ready to Get Started With ${brand.name}?`,
      subheading: 'Lock in preferred dates, pricing, and personalized guidance today.',
      ctaLabel: brand.ctaPrimary || 'Get Started',
    },
    testimonials,
    faqs: richPack?.faqs || baseDomain.faqs || [
      { q: `How do I get started with ${brand.name}?`, a: 'Simply submit the inquiry form below or tap any offering to reserve your spot.' },
      { q: 'Are packages and services customizable?', a: 'Yes—everything can be tailored to your schedule, preferences, and budget.' },
    ],
    contact,
    generatedBy: 'engine:smart-blueprint',
    createdAt: Date.now(),
  };
}

/**
 * Deterministic fallback website editor — mutates the CURRENT blueprint directly
 * when Ollama is offline or unavailable.
 */
export function editBlueprintDeterministic(currentBlueprint, commandText) {
  if (!currentBlueprint) return null;
  const next = JSON.parse(JSON.stringify(currentBlueprint));
  const lower = (commandText || '').toLowerCase();
  const changes = [];

  // 1. Appearance (light / dark / warm)
  if (lower.includes('light mode') || lower.includes('light theme') || lower.includes('white background') || lower.includes('make it light')) {
    next.style.appearance = 'light';
    changes.push('switched to Light theme');
  } else if (lower.includes('dark mode') || lower.includes('dark theme') || lower.includes('make it dark')) {
    next.style.appearance = 'dark';
    changes.push('switched to Dark theme');
  } else if (lower.includes('warm theme') || lower.includes('warm mode') || lower.includes('cream')) {
    next.style.appearance = 'warm';
    changes.push('switched to Warm Cream theme');
  }

  // 2. Color palette
  const paletteMap = {
    emerald: ['green', 'emerald'],
    ocean: ['ocean', 'navy', 'deep blue'],
    sky: ['sky', 'blue'],
    sunset: ['orange', 'sunset', 'coral'],
    crimson: ['red', 'crimson'],
    rose: ['pink', 'rose'],
    violet: ['purple', 'violet'],
    indigo: ['indigo'],
    teal: ['teal', 'aqua', 'turquoise'],
    gold: ['gold', 'golden'],
    amber: ['amber', 'yellow'],
    lime: ['lime'],
  };
  for (const [pal, words] of Object.entries(paletteMap)) {
    if (words.some((w) => lower.includes(w))) {
      next.style.palette = pal;
      changes.push(`changed accent color to ${pal}`);
      break;
    }
  }

  // 3. Layout variant
  if (lower.includes('centered') || lower.includes('center hero')) {
    next.style.layoutVariant = 'centered';
    changes.push('changed hero layout to Centered Banner');
  } else if (lower.includes('editorial') || lower.includes('magazine')) {
    next.style.layoutVariant = 'editorial';
    changes.push('changed hero layout to Editorial');
  } else if (lower.includes('split layout') || lower.includes('split hero')) {
    next.style.layoutVariant = 'split';
    changes.push('changed hero layout to Split');
  } else if (lower.includes('change layout') || lower.includes('different layout')) {
    const others = ALL_LAYOUTS.filter((l) => l !== next.style.layoutVariant);
    next.style.layoutVariant = pick(others);
    changes.push(`switched layout to ${next.style.layoutVariant}`);
  }

  // 4. Image density / unnecessary images removal
  if (lower.includes('no image') || lower.includes('remove all image') || lower.includes('without image')) {
    next.imageDensity = 'none';
    next.sections = next.sections.filter((s) => s !== 'gallery');
    changes.push('removed unnecessary images');
  } else if (lower.includes('minimal image') || lower.includes('less image') || lower.includes('fewer image') || lower.includes('unnecessary image') || lower.includes('remove gallery') || lower.includes('hide gallery')) {
    next.imageDensity = 'minimal';
    next.sections = next.sections.filter((s) => s !== 'gallery');
    changes.push('removed gallery and minimized images');
  } else if (lower.includes('add gallery') || lower.includes('show gallery') || lower.includes('more image')) {
    next.imageDensity = 'rich';
    if (!next.sections.includes('gallery')) {
      const idx = next.sections.indexOf('testimonials');
      next.sections.splice(idx > 0 ? idx : next.sections.length - 1, 0, 'gallery');
    }
    changes.push('enabled gallery showcase');
  }

  // 5. Add more showcase items / tour packages
  if ((lower.includes('add') || lower.includes('more')) && (lower.includes('package') || lower.includes('tour') || lower.includes('item') || lower.includes('dish') || lower.includes('car') || lower.includes('room') || lower.includes('product') || lower.includes('course'))) {
    const pack = RICH_DOMAIN_PACKS[next.category];
    if (pack?.catalogPool?.length) {
      const existingTitles = new Set((next.showcase?.items || []).map((it) => it.title));
      const extras = shuffle(pack.catalogPool.filter((it) => !existingTitles.has(it.title)));
      const numMatch = lower.match(/\b([1-6])\b/);
      const count = numMatch ? Number(numMatch[1]) : 3;
      const toAdd = extras.slice(0, count).map((it, idx) => ({ ...it, id: `item_add_${Date.now()}_${idx}` }));
      if (toAdd.length > 0) {
        next.showcase.items = [...(next.showcase?.items || []), ...toAdd];
        changes.push(`added ${toAdd.length} new ${next.showcase?.itemType || 'item'}(s)`);
      }
    }
  }

  // 6. Currency conversion (USD -> INR ₹ or EUR €)
  if (lower.includes('inr') || lower.includes('rupee') || lower.includes('₹') || lower.includes('indian price')) {
    const convert = (p) => {
      const n = parseFloat(String(p || '').replace(/[^0-9.]/g, ''));
      if (!n) return p;
      const inr = Math.round((n * 84) / 100) * 100;
      return `₹${inr.toLocaleString('en-IN')}`;
    };
    if (next.showcase?.items) {
      next.showcase.items = next.showcase.items.map((it) => ({ ...it, price: convert(it.price) }));
    }
    if (next.pricing?.plans) {
      next.pricing.plans = next.pricing.plans.map((pl) => ({ ...pl, price: convert(pl.price) }));
    }
    changes.push('converted prices to INR (₹)');
  } else if (lower.includes('eur') || lower.includes('euro') || lower.includes('€')) {
    const convert = (p) => {
      const n = parseFloat(String(p || '').replace(/[^0-9.]/g, ''));
      if (!n) return p;
      return `€${Math.round(n * 0.92).toLocaleString()}`;
    };
    if (next.showcase?.items) {
      next.showcase.items = next.showcase.items.map((it) => ({ ...it, price: convert(it.price) }));
    }
    changes.push('converted prices to EUR (€)');
  }

  // 7. Brand rename
  const renameMatch = commandText.match(/(?:rename|change (?:the )?(?:brand |site |website )?name)(?:\s+to)?\s+["']?([^"',.!]+)["']?/i);
  if (renameMatch?.[1]) {
    const newName = renameMatch[1].trim();
    next.brand.name = newName;
    const slug = newName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'brand';
    next.contact.email = `hello@${slug}.com`;
    changes.push(`renamed brand to "${newName}"`);
  }

  // 8. Contact email / phone updates
  const emailMatch = commandText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) {
    next.contact.email = emailMatch[0];
    changes.push(`updated email to ${emailMatch[0]}`);
  }
  const phoneMatch = commandText.match(/(\+?\d[\d\s\-()]{7,}\d)/);
  if (phoneMatch && (lower.includes('phone') || lower.includes('number') || lower.includes('call') || lower.includes('contact'))) {
    next.contact.phone = phoneMatch[1].trim();
    changes.push(`updated phone to ${phoneMatch[1].trim()}`);
  }

  // 9. Section toggles (pricing, faq, testimonials, cta_banner)
  if ((lower.includes('add') || lower.includes('show')) && lower.includes('pricing')) {
    if (!next.pricing) {
      next.pricing = {
        heading: 'Transparent Pricing Plans',
        subheading: 'Simple tiers designed to fit your needs.',
        plans: [
          { name: 'Starter', price: '$199', period: '', featured: false, features: ['Core Features', 'Email Support', 'Fast Setup'], cta: 'Choose Starter' },
          { name: 'Signature', price: '$499', period: '', featured: true, features: ['Full Package Access', 'Priority Support', 'Custom Options'], cta: 'Choose Signature' },
          { name: 'Premium VIP', price: '$999', period: '', featured: false, features: ['White-Glove Care', 'Dedicated Manager', 'Unlimited Tweaks'], cta: 'Go VIP' },
        ],
      };
    }
    if (!next.sections.includes('pricing')) {
      const idx = next.sections.indexOf('contact');
      next.sections.splice(idx > 0 ? idx : next.sections.length, 0, 'pricing');
    }
    changes.push('added Pricing section');
  }
  if (lower.includes('remove faq') || lower.includes('hide faq')) {
    next.sections = next.sections.filter((s) => s !== 'faq');
    changes.push('removed FAQ section');
  }
  if (lower.includes('remove testimonial') || lower.includes('hide testimonial') || lower.includes('remove review')) {
    next.sections = next.sections.filter((s) => s !== 'testimonials');
    changes.push('removed Testimonials section');
  }
  if ((lower.includes('add') || lower.includes('show')) && (lower.includes('banner') || lower.includes('offer') || lower.includes('promo'))) {
    next.ctaBanner = {
      heading: `Limited-Time Offer — Save 15% With ${next.brand.name}`,
      subheading: 'Book or inquire this week to unlock priority perks and exclusive seasonal pricing.',
      ctaLabel: 'Claim Offer Now',
    };
    if (!next.sections.includes('cta_banner')) {
      const idx = next.sections.indexOf('contact');
      next.sections.splice(idx > 0 ? idx : next.sections.length, 0, 'cta_banner');
    }
    changes.push('added Promotional Offer banner');
  }

  // Fallback: if nothing matched, refresh style & headline slightly so user still sees response
  if (changes.length === 0) {
    return {
      blueprint: next,
      matched: false,
      agentNote: `Couldn't apply an exact rule without Ollama running. Try commands like "switch to light mode", "change color to emerald", "add 3 more tour packages", "convert prices to INR", "remove gallery", or "rename to MyBrand"—or start Ollama for full AI editing!`,
    };
  }

  next.updatedAt = Date.now();
  next.generatedBy = 'engine:smart-editor';
  return {
    blueprint: next,
    matched: true,
    agentNote: `Updated your website: ${changes.join(', ')}.`,
  };
}

export { RICH_DOMAIN_PACKS };
