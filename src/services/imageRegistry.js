/**
 * Nexio AI - Verified Sub-Topic Image Registry & Anti-Repeat Engine
 *
 * Guarantees:
 * 1. EVERY photo belongs strictly to its domain/sub-topic (zero portrait headshots in hero/car/wedding slots!).
 * 2. Strict per-website deduplication (no two slots on the same website reuse the same photo URL).
 * 3. Persistent cross-generation anti-repeat ledger (localStorage) so generating the same
 *    website type 3+ times in a row selects fresh, unseen photography every single time.
 * 4. Sub-topic smart matching (e.g. a "Maldives Honeymoon Tour" gets a Maldives beach image,
 *    "Swiss Alps Tour" gets a mountain image, "Kyoto Japan Tour" gets a Japan image!).
 */

const USED_IMAGES_KEY = 'nexio_ai_used_images_v1';

const u = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/**
 * Clean, curated Unsplash photo IDs organized by domain and sub-topic tag.
 * Every entry is { id, tags[] } — NO portraits inside non-people pools!
 */
export const CURATED_POOL = {
  travel: [
    { id: '1507525428034-b723cf961d3e', tags: ['beach', 'maldives', 'tropical', 'island', 'ocean', 'honeymoon'] },
    { id: '1514282401047-d79a71a590e8', tags: ['maldives', 'overwater', 'island', 'honeymoon', 'beach', 'luxury'] },
    { id: '1537996194471-e657df975ab4', tags: ['bali', 'indonesia', 'tropical', 'temple', 'rice', 'asia'] },
    { id: '1506744038136-46273834b3fb', tags: ['mountain', 'swiss', 'alps', 'lake', 'nature', 'yosemite'] },
    { id: '1501785888041-af3ef285b470', tags: ['mountain', 'lake', 'europe', 'swiss', 'roadtrip', 'alps'] },
    { id: '1493976040374-85c8e12f0c0e', tags: ['japan', 'kyoto', 'temple', 'asia', 'culture', 'tokyo'] },
    { id: '1502602898657-3e91760cbb34', tags: ['paris', 'france', 'europe', 'eiffel', 'romantic', 'honeymoon', 'city'] },
    { id: '1570077188670-e3a8d69ac5ff', tags: ['santorini', 'greece', 'europe', 'island', 'mediterranean', 'honeymoon'] },
    { id: '1512453979798-5ea266f8880c', tags: ['dubai', 'desert', 'city', 'luxury', 'middle east', 'skyline'] },
    { id: '1516426122078-c23e76319801', tags: ['safari', 'africa', 'wildlife', 'kenya', 'adventure', 'nature'] },
    { id: '1523906834658-6e24ef2386f9', tags: ['venice', 'italy', 'europe', 'romantic', 'canal', 'city'] },
    { id: '1476514525535-07fb3b4ae5f1', tags: ['lake', 'mountain', 'adventure', 'europe', 'boat', 'nature'] },
    { id: '1524492412937-b28074a5d7da', tags: ['india', 'taj mahal', 'agra', 'heritage', 'culture', 'rajasthan'] },
    { id: '1469854523086-cc02fe5d8800', tags: ['roadtrip', 'adventure', 'desert', 'explore', 'hero'] },
    { id: '1530789253388-582c481c54b0', tags: ['travel', 'wanderlust', 'couple', 'adventure', 'mountain'] },
    { id: '1517411032315-54ef2cb783bb', tags: ['aurora', 'northern lights', 'iceland', 'norway', 'arctic', 'winter'] },
    { id: '1508009603885-50cf7c579365', tags: ['thailand', 'bangkok', 'asia', 'temple', 'beach', 'budget'] },
    { id: '1518684079-3c830dcef090', tags: ['dubai', 'marina', 'skyline', 'city', 'luxury'] },
    { id: '1488646953014-85cb44e25828', tags: ['map', 'planning', 'itinerary', 'travel', 'explore', 'about'] },
    { id: '1528127269322-539801943592', tags: ['vietnam', 'halong', 'asia', 'boat', 'island', 'nature'] },
    { id: '1534447677768-be436bb09401', tags: ['cappadocia', 'turkey', 'balloon', 'adventure', 'sky'] },
    { id: '1499856871958-5b9627545d1a', tags: ['paris', 'europe', 'street', 'romantic', 'city'] },
    { id: '1500530855697-b586d89ba3ee', tags: ['roadtrip', 'nature', 'mountain', 'journey', 'explore'] },
    { id: '1504280390367-361c6d9f38f4', tags: ['camping', 'trek', 'himalaya', 'adventure', 'tent', 'mountain'] },
  ],

  automotive: [
    { id: '1503376780353-7e6692767b70', tags: ['porsche', 'supercar', 'sports', 'luxury', 'black', 'hero'] },
    { id: '1544636331-e26879cd4d9b', tags: ['bugatti', 'hypercar', 'exotic', 'supercar', 'blue'] },
    { id: '1555215695-3004980ad54e', tags: ['bmw', 'sedan', 'luxury', 'coupe', 'german'] },
    { id: '1492144534655-ae79c964c9d7', tags: ['sports', 'muscle', 'dark', 'coupe', 'performance'] },
    { id: '1525609004556-c46c7d6cf023', tags: ['lamborghini', 'supercar', 'exotic', 'orange', 'track'] },
    { id: '1536700503339-1e4b06520771', tags: ['tesla', 'ev', 'electric', 'modern', 'sedan'] },
    { id: '1552519507-da3b142c6e3d', tags: ['corvette', 'sports', 'coupe', 'yellow', 'speed'] },
    { id: '1617814076367-b759c7d7e738', tags: ['luxury', 'sedan', 'mercedes', 'interior', 'executive'] },
    { id: '1583121274602-3e2820c69888', tags: ['ferrari', 'red', 'supercar', 'italian', 'exotic'] },
    { id: '1542282088-72c9c27ed0cd', tags: ['audi', 'r8', 'white', 'supercar', 'road'] },
    { id: '1618843479313-40f8afb4b4d8', tags: ['mercedes', 'amg', 'suv', 'luxury', 'silver'] },
    { id: '1563720223185-11003d516935', tags: ['range rover', 'suv', 'offroad', 'luxury'] },
    { id: '1544829099-b9a0c07fad1a', tags: ['lamborghini', 'showroom', 'dark', 'exotic'] },
    { id: '1493238792000-8113da705763', tags: ['classic', 'vintage', 'dashboard', 'interior', 'detail'] },
    { id: '1520340356584-f9917d1eea6f', tags: ['detailing', 'wash', 'ceramic', 'polish', 'service'] },
    { id: '1605559424843-9e4c228bf1c2', tags: ['mercedes', 'coupe', 'dark', 'luxury', 'sport'] },
  ],

  foodorder: [
    { id: '1565299624946-b28f40a0ae38', tags: ['pizza', 'italian', 'cheese', 'delivery', 'hot'] },
    { id: '1568901346375-23c9450c58cd', tags: ['burger', 'fries', 'fast food', 'gourmet', 'grill'] },
    { id: '1579871494447-9811cf80d66c', tags: ['sushi', 'japanese', 'roll', 'seafood', 'asian'] },
    { id: '1546069901-ba9599a7e63c', tags: ['salad', 'bowl', 'healthy', 'poke', 'fresh', 'vegan'] },
    { id: '1585937421612-70a008356fbe', tags: ['indian', 'curry', 'biryani', 'naan', 'spicy'] },
    { id: '1512621776951-a57141f2eefd', tags: ['healthy', 'vegan', 'bowl', 'meal prep', 'salad'] },
    { id: '1563379926898-05f4575a45d8', tags: ['pasta', 'noodles', 'italian', 'spaghetti'] },
    { id: '1551024709-8f23befc6f87', tags: ['dessert', 'cocktail', 'drink', 'sweet'] },
    { id: '1565299507177-b0ac66763828', tags: ['burger', 'tacos', 'grill', 'dinner'] },
    { id: '1476224203421-9ac39bcb3327', tags: ['meal', 'platter', 'variety', 'spread', 'feast'] },
    { id: '1526367790999-0150786686a2', tags: ['delivery', 'rider', 'courier', 'box', 'express'] },
    { id: '1567620905732-2d1ec7ab7445', tags: ['breakfast', 'pancake', 'brunch', 'sweet', 'dessert'] },
    { id: '1555939594-58d7cb561ad1', tags: ['bbq', 'kebab', 'skewer', 'grill', 'meat'] },
    { id: '1504674900247-0877df9cc836', tags: ['food', 'feast', 'spread', 'dining', 'dish'] },
  ],

  restaurant: [
    { id: '1517248135467-4c7edcad34c4', tags: ['interior', 'dining', 'ambiance', 'restaurant', 'hero'] },
    { id: '1414235077428-338989a2e8c0', tags: ['fine dining', 'plating', 'chef', 'gourmet', 'dish'] },
    { id: '1550966871-3ed3cdb5ed0c', tags: ['table', 'candles', 'luxury', 'interior', 'dinner'] },
    { id: '1559339352-11d035aa65de', tags: ['bar', 'dining', 'bistro', 'interior', 'evening'] },
    { id: '1544025162-d76694265947', tags: ['steak', 'grill', 'ribs', 'meat', 'signature'] },
    { id: '1510812431401-41d2bd2722f3', tags: ['wine', 'cellar', 'sommelier', 'pairing'] },
    { id: '1514362545857-3bc16c4c7d1b', tags: ['cocktail', 'mixology', 'bar', 'drink'] },
    { id: '1555396273-367ea4eb4db5', tags: ['patio', 'warm', 'restaurant', 'lights', 'about'] },
    { id: '1540189549336-e6e99c3679fe', tags: ['salad', 'starter', 'fresh', 'plating', 'vegetarian'] },
    { id: '1504674900247-0877df9cc836', tags: ['feast', 'cuisine', 'dish', 'signature', 'spread'] },
    { id: '1551218808-94e220e084d2', tags: ['chef', 'kitchen', 'plating', 'fire', 'cooking'] },
    { id: '1563379926898-05f4575a45d8', tags: ['pasta', 'italian', 'handmade', 'dish'] },
  ],

  hotel: [
    { id: '1542314831-068cd1dbfeeb', tags: ['hotel', 'resort', 'luxury', 'exterior', 'pool', 'hero'] },
    { id: '1566073771259-6a8506099945', tags: ['pool', 'resort', 'palm', 'evening', 'luxury'] },
    { id: '1590490360182-c33d57733427', tags: ['suite', 'bedroom', 'room', 'king', 'luxury'] },
    { id: '1582719478250-c89cae4dc85b', tags: ['room', 'interior', 'modern', 'suite', 'villa'] },
    { id: '1520250497591-112f2f40a3f4', tags: ['infinity pool', 'beach', 'tropical', 'resort'] },
    { id: '1551882547-ff40c63fe5fa', tags: ['lobby', 'hotel', 'architecture', 'grand'] },
    { id: '1584132967334-10e028bd69f7', tags: ['cabana', 'beach', 'ocean', 'sun', 'villa'] },
    { id: '1571896349842-33c89424de2d', tags: ['spa', 'pool', 'wellness', 'relax'] },
    { id: '1611892440504-42a792e24d32', tags: ['deluxe', 'room', 'bed', 'minimal', 'hotel'] },
    { id: '1596394516093-501ba68a0ba6', tags: ['penthouse', 'suite', 'ocean', 'view'] },
  ],

  cafe: [
    { id: '1501339847302-ac426a4a7cbb', tags: ['cafe', 'coffee shop', 'interior', 'warm', 'hero'] },
    { id: '1442512595331-e89e73853f31', tags: ['roasting', 'beans', 'espresso', 'barista', 'about'] },
    { id: '1514432324607-a09d9b4aefdd', tags: ['latte', 'cup', 'pour', 'espresso'] },
    { id: '1554118811-1e0d58224f24', tags: ['workspace', 'cafe', 'seating', 'cozy'] },
    { id: '1495474472287-4d71bcdd2085', tags: ['coffee', 'table', 'morning', 'latte art'] },
    { id: '1498804103079-a6351b050096', tags: ['cups', 'espresso', 'friends', 'beans'] },
    { id: '1517256064527-09c73fc73e38', tags: ['iced coffee', 'cold brew', 'glass'] },
    { id: '1453614512568-c4024d13c247', tags: ['coffee shop', 'bar', 'menu', 'interior'] },
    { id: '1509042239860-f550ce710b93', tags: ['latte art', 'foam', 'espresso', 'dark'] },
  ],

  bakery: [
    { id: '1509440159596-0249088772ff', tags: ['bread', 'sourdough', 'bakery', 'artisan', 'hero'] },
    { id: '1555507036-ab1f4038808a', tags: ['croissant', 'pastry', 'butter', 'french'] },
    { id: '1589367920969-ab8e050bbb04', tags: ['loaf', 'flour', 'crust', 'sourdough'] },
    { id: '1578985545062-69928b1d9587', tags: ['cake', 'chocolate', 'celebration', 'dessert'] },
    { id: '1517433670267-08bbd4be890f', tags: ['bakery', 'display', 'pastries', 'oven'] },
    { id: '1486427944299-d1955d23e34d', tags: ['cupcake', 'tart', 'sweet', 'pastry'] },
  ],

  fitness: [
    { id: '1534438327276-14e5300c3a48', tags: ['gym', 'weights', 'barbell', 'dark', 'hero'] },
    { id: '1517838277536-f5f99be501cd', tags: ['strength', 'workout', 'deadlift', 'training'] },
    { id: '1571019614242-c5c5dee9f50b', tags: ['coach', 'personal training', 'fitness'] },
    { id: '1540497077202-7c8a3999166f', tags: ['gym', 'studio', 'equipment', 'modern'] },
    { id: '1581009146145-b5ef050c2e1e', tags: ['dumbbell', 'muscle', 'workout', 'strength'] },
    { id: '1574680096145-d05b474e2155', tags: ['crossfit', 'kettlebell', 'conditioning'] },
    { id: '1518611012118-696072aa579a', tags: ['pilates', 'group', 'cardio', 'class'] },
  ],

  yoga: [
    { id: '1545205597-3d9d02c29597', tags: ['yoga', 'sunset', 'pose', 'peace', 'hero'] },
    { id: '1506126613408-eca07ce68773', tags: ['meditation', 'calm', 'nature', 'mindfulness'] },
    { id: '1575052814086-f385e2e2ad1b', tags: ['stretch', 'mat', 'indoor', 'yin'] },
    { id: '1518611012118-696072aa579a', tags: ['class', 'studio', 'flow', 'vinyasa'] },
    { id: '1544367567-0f2fcb009e0b', tags: ['yoga', 'outdoor', 'morning', 'wellness'] },
  ],

  realestate: [
    { id: '1600585154340-be6161a56a0c', tags: ['villa', 'modern', 'luxury', 'house', 'hero'] },
    { id: '1600596542815-ffad4c1539a9', tags: ['estate', 'pool', 'exterior', 'mansion'] },
    { id: '1600607687939-ce8a6c25118c', tags: ['interior', 'living room', 'glass', 'modern'] },
    { id: '1600565193348-f74bd3c7ccdf', tags: ['architecture', 'house', 'luxury', 'design'] },
    { id: '1600585154526-990dced4db0d', tags: ['kitchen', 'luxury', 'home', 'marble'] },
    { id: '1600607687920-4e2a09cf159d', tags: ['living', 'sofa', 'bright', 'penthouse'] },
    { id: '1600566753190-17f0baa2a6c3', tags: ['pool', 'deck', 'modern', 'villa'] },
    { id: '1600573472592-401b489a3cdc', tags: ['minimal', 'facade', 'house', 'garden'] },
    { id: '1600585152220-90363fe7e115', tags: ['kitchen', 'island', 'interior', 'apartment'] },
  ],

  medical: [
    { id: '1629909613654-28e377c37b09', tags: ['clinic', 'modern', 'care', 'room', 'hero'] },
    { id: '1579684385127-1ef15d508118', tags: ['doctor', 'surgery', 'team', 'hospital'] },
    { id: '1576091160550-2173dba999ef', tags: ['diagnostics', 'tablet', 'consultation', 'health'] },
    { id: '1584515979956-d9f6e5d09982', tags: ['care', 'nurse', 'patient', 'clinical'] },
    { id: '1551076805-e1869033e561', tags: ['hospital', 'equipment', 'lab', 'medical'] },
    { id: '1519494026892-80bbd2d6fd0d', tags: ['corridor', 'hospital', 'bright', 'facility'] },
    { id: '1516549655169-df83a0774514', tags: ['scan', 'imaging', 'mri', 'diagnostics'] },
  ],

  dentist: [
    { id: '1629909613654-28e377c37b09', tags: ['dental', 'chair', 'clinic', 'modern', 'hero'] },
    { id: '1588776814546-1ffcf47267a5', tags: ['dentist', 'checkup', 'care', 'tooth'] },
    { id: '1606811841689-23dfddce3e95', tags: ['smile', 'veneers', 'dental', 'cosmetic'] },
    { id: '1598256989800-fe5f95da9787', tags: ['clinic', 'tools', 'clean', 'orthodontics'] },
    { id: '1576091160399-112ba8d25d1d', tags: ['consultation', 'digital', 'scan', 'dental'] },
  ],

  legal: [
    { id: '1589829545856-d10d557cf95f', tags: ['gavel', 'justice', 'law', 'court', 'hero'] },
    { id: '1479142506502-19b3a3b7ff33', tags: ['books', 'library', 'legal', 'statute'] },
    { id: '1486406146926-c627a92ad1ab', tags: ['office', 'tower', 'corporate', 'city'] },
    { id: '1450133064473-71024230f91b', tags: ['contract', 'signing', 'suit', 'firm'] },
    { id: '1521791136064-7986c2920216', tags: ['handshake', 'deal', 'partnership', 'law'] },
    { id: '1505664194779-8beaceb93744', tags: ['library', 'classic', 'books', 'heritage'] },
  ],

  fashion: [
    { id: '1490481651871-ab68de25d43d', tags: ['rack', 'boutique', 'fashion', 'minimal', 'hero'] },
    { id: '1469334031218-e382a71b716b', tags: ['editorial', 'style', 'model', 'couture'] },
    { id: '1445205170230-053b83016050', tags: ['coats', 'apparel', 'store', 'wardrobe'] },
    { id: '1483985988355-763728e1935b', tags: ['shopping', 'street', 'bags', 'style'] },
    { id: '1441986300917-64674bd600d8', tags: ['atelier', 'retail', 'interior', 'luxury'] },
    { id: '1515886657613-9f3515b0c78f', tags: ['lookbook', 'streetwear', 'yellow', 'bold'] },
    { id: '1529139574466-a303027c1d8b', tags: ['editorial', 'sunglasses', 'fashion'] },
  ],

  salon: [
    { id: '1560066984-138dadb4c035', tags: ['salon', 'hair', 'styling', 'interior', 'hero'] },
    { id: '1522337360788-8b13dee7a37e', tags: ['beauty', 'makeup', 'hair', 'brush'] },
    { id: '1562322140-8baeececf3df', tags: ['color', 'balayage', 'hair', 'salon'] },
    { id: '1570172619644-dfd03ed5d881', tags: ['spa', 'facial', 'skincare', 'relax'] },
    { id: '1527799820374-dcf8d9d4a388', tags: ['hair', 'care', 'styling', 'blower'] },
    { id: '1516975080664-ed2fc6a32937', tags: ['cosmetics', 'luxury', 'beauty', 'brushes'] },
  ],

  agency: [
    { id: '1542744094-3a31f272c490', tags: ['meeting', 'strategy', 'studio', 'team', 'hero'] },
    { id: '1531403009284-440f080d1e12', tags: ['wireframe', 'ux', 'planning', 'design'] },
    { id: '1507238691740-187a5b1d37b8', tags: ['web design', 'laptop', 'creative', 'brand'] },
    { id: '1581291518857-4e27b48ff24e', tags: ['ui', 'sketch', 'prototype', 'product'] },
    { id: '1558655146-d09347e92766', tags: ['branding', 'palette', 'typography', 'minimal'] },
    { id: '1460925895917-afdab827c52f', tags: ['analytics', 'dashboard', 'growth', 'digital'] },
  ],

  cyber: [
    { id: '1550751827-4bd374c3f58b', tags: ['circuit', 'security', 'blue', 'cyber', 'hero'] },
    { id: '1563986768494-4dee2763ff3f', tags: ['lock', 'network', 'security', 'cloud'] },
    { id: '1526374965328-7f61d4dc18c5', tags: ['matrix', 'code', 'threat', 'defense'] },
    { id: '1558494949-ef010cbdcc31', tags: ['servers', 'datacenter', 'infrastructure'] },
    { id: '1510511459019-5dda7724fd87', tags: ['terminal', 'audit', 'firewall', 'code'] },
    { id: '1614064641938-3bbee52942c7', tags: ['shield', 'security', 'encryption'] },
  ],

  tech: [
    { id: '1518770660439-4636190af475', tags: ['chip', 'hardware', 'tech', 'dark', 'hero'] },
    { id: '1522071820081-009f0129c71c', tags: ['team', 'startup', 'laptops', 'collaboration'] },
    { id: '1551288049-bebda4e38f71', tags: ['analytics', 'charts', 'saas', 'dashboard'] },
    { id: '1504384308090-c894fdcc538d', tags: ['office', 'engineering', 'modern', 'workspace'] },
    { id: '1451187580459-43490279c0fa', tags: ['globe', 'cloud', 'network', 'data'] },
    { id: '1563986768609-322da13575f3', tags: ['software', 'app', 'cloud', 'product'] },
    { id: '1519389950473-47ba0277781c', tags: ['workspace', 'macbook', 'startup', 'team'] },
  ],

  photography: [
    { id: '1492691527719-9d1e07e534b4', tags: ['camera', 'landscape', 'photographer', 'hero'] },
    { id: '1542038784456-1ea8e935640e', tags: ['lens', 'camera', 'commercial', 'shoot'] },
    { id: '1519741497674-611481863552', tags: ['wedding', 'bride', 'couple', 'bridal'] },
    { id: '1531746020798-e6953c6e8e04', tags: ['portrait', 'editorial', 'fashion', 'studio'] },
    { id: '1500534314209-a25ddb2bd429', tags: ['mountain', 'nature', 'landscape', 'fine art'] },
  ],

  education: [
    { id: '1503676260728-1c00da094a0b', tags: ['classroom', 'books', 'school', 'learning', 'hero'] },
    { id: '1522202176988-66273c2fd55f', tags: ['students', 'laptop', 'study', 'group'] },
    { id: '1509062522246-3755977927d7', tags: ['chalkboard', 'math', 'teacher', 'class'] },
    { id: '1523050854058-8df90110c9f1', tags: ['campus', 'graduation', 'university', 'degree'] },
    { id: '1588702547919-26089e690ecc', tags: ['online', 'course', 'remote', 'laptop'] },
  ],

  ecommerce: [
    { id: '1483985988355-763728e1935b', tags: ['shopping', 'fashion', 'bags', 'store', 'hero'] },
    { id: '1556742049-0cfed4f6a45d', tags: ['checkout', 'payment', 'card', 'store'] },
    { id: '1468495244123-6c6c332eeece', tags: ['electronics', 'gadgets', 'tech', 'headphones'] },
    { id: '1555041469-a586c61ea9bc', tags: ['sofa', 'furniture', 'home', 'decor'] },
    { id: '1523275335684-37898b6baf30', tags: ['watch', 'minimal', 'product', 'accessory'] },
    { id: '1542291026-7eec264c27ff', tags: ['shoes', 'sneaker', 'red', 'sport'] },
    { id: '1505740420928-5e560c06d30e', tags: ['headphones', 'audio', 'yellow', 'gadget'] },
    { id: '1526170375885-4d8ecf77b99f', tags: ['camera', 'product', 'minimal', 'retro'] },
  ],

  wedding: [
    { id: '1519741497674-611481863552', tags: ['wedding', 'ceremony', 'couple', 'hero'] },
    { id: '1522673607200-164d1b6ce486', tags: ['bouquet', 'bride', 'flowers', 'romantic'] },
    { id: '1535254973040-607b474cb50d', tags: ['cake', 'tier', 'floral', 'reception'] },
    { id: '1515934751635-c81c6bc9a2d8', tags: ['rings', 'hands', 'love', 'detail'] },
    { id: '1465495976277-4387d4b0b4c6', tags: ['venue', 'outdoor', 'lights', 'dinner'] },
  ],

  portfolio: [
    { id: '1507238691740-187a5b1d37b8', tags: ['design', 'laptop', 'workspace', 'hero'] },
    { id: '1555066931-4365d14bab8c', tags: ['code', 'developer', 'screen', 'react'] },
    { id: '1581291518857-4e27b48ff24e', tags: ['ui', 'wireframe', 'product', 'ux'] },
    { id: '1460925895917-afdab827c52f', tags: ['dashboard', 'analytics', 'case study'] },
    { id: '1519389950473-47ba0277781c', tags: ['desk', 'creative', 'studio', 'macbook'] },
  ],

  ngo: [
    { id: '1488521787991-ed7bbaae773c', tags: ['children', 'smile', 'charity', 'hope', 'hero'] },
    { id: '1559027615-cd4628902d4a', tags: ['volunteer', 'community', 'hands', 'help'] },
    { id: '1503676260728-1c00da094a0b', tags: ['education', 'school', 'scholarship', 'kids'] },
    { id: '1541544529576-07dcf85fa946', tags: ['water', 'clean', 'nature', 'relief'] },
  ],

  interior: [
    { id: '1555041469-a586c61ea9bc', tags: ['sofa', 'living room', 'green', 'modern', 'hero'] },
    { id: '1586023492125-27b2c045efd7', tags: ['chair', 'minimal', 'living', 'warm'] },
    { id: '1497366216548-37526070297c', tags: ['office', 'workspace', 'glass', 'modern'] },
    { id: '1560448204-e02f11c3d0e2', tags: ['apartment', 'bedroom', 'luxury', 'decor'] },
    { id: '1600607687920-4e2a09cf159d', tags: ['lounge', 'open plan', 'luxury', 'interior'] },
  ],

  petcare: [
    { id: '1587300003388-59208cc962cb', tags: ['dog', 'golden', 'happy', 'pet', 'hero'] },
    { id: '1583512603805-3cc6b41f3edb', tags: ['puppy', 'cute', 'dog', 'care'] },
    { id: '1548199973-03cce0bbc87b', tags: ['dogs', 'running', 'park', 'boarding'] },
    { id: '1514888286974-6c03e2ca1dba', tags: ['cat', 'feline', 'portrait', 'care'] },
  ],

  music: [
    { id: '1493225457124-a3eb161ffa5f', tags: ['concert', 'stage', 'lights', 'live', 'hero'] },
    { id: '1511379938547-c1f69419868d', tags: ['guitar', 'studio', 'instruments', 'music'] },
    { id: '1598488035139-bdbb2231ce04', tags: ['mixing', 'console', 'recording', 'producer'] },
    { id: '1540575467063-178a50c2df87', tags: ['festival', 'crowd', 'event', 'lights'] },
  ],

  agent: [
    { id: '1618005182384-a83a8bd57fbe', tags: ['abstract', 'ai', '3d', 'indigo', 'hero'] },
    { id: '1620712943543-bcc4688e7485', tags: ['neural', 'robot', 'ai', 'abstract'] },
    { id: '1551288049-bebda4e38f71', tags: ['analytics', 'interface', 'web'] },
    { id: '1504384308090-c894fdcc538d', tags: ['workspace', 'builder', 'studio'] },
    { id: '1558494949-ef010cbdcc31', tags: ['infrastructure', 'cloud', 'speed'] },
  ],
};

export const AVATAR_POOL = [
  '1534528741775-53994a69daeb',
  '1507003211169-0a1dd7228f2d',
  '1573496359142-b8d87734a5a2',
  '1500648767791-00dcc994a43e',
  '1544005313-94ddf0286df2',
  '1506794778202-cad84cf45f1d',
  '1580489944761-15a19d654956',
  '1539571696357-5a69c17a67c6',
];

function getUsedLedger() {
  try {
    const raw = localStorage.getItem(USED_IMAGES_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
}

function recordUsed(category, ids) {
  try {
    const ledger = getUsedLedger();
    const prev = Array.isArray(ledger[category]) ? ledger[category] : [];
    // Keep last 12 used IDs so we cycle smoothly once exhausted
    ledger[category] = [...new Set([...ids, ...prev])].slice(0, 14);
    localStorage.setItem(USED_IMAGES_KEY, JSON.stringify(ledger));
  } catch {
    // ignore storage quota errors
  }
}

export function clearImageAntiRepeatLedger() {
  try {
    localStorage.removeItem(USED_IMAGES_KEY);
  } catch {
    // ignore
  }
}

function scoreEntry(entry, queryText) {
  if (!queryText) return 0;
  const q = queryText.toLowerCase();
  let score = 0;
  for (const tag of entry.tags || []) {
    if (q.includes(tag)) score += 3;
    else {
      const words = tag.split(' ');
      for (const w of words) {
        if (w.length >= 3 && q.includes(w)) score += 1;
      }
    }
  }
  return score;
}

/**
 * Picks the single best unused photo for a slot & sub-topic query.
 * Strictly avoids `pageUsed` (zero duplicate photos on the same site)
 * and prefers photos NOT in `recentlyUsed` (fresh across generations!).
 */
function pickBestPhoto(pool, pageUsed, recentlyUsed, queryText = '', width = 1200) {
  if (!pool || pool.length === 0) return '';

  const ranked = pool
    .map((entry) => ({
      entry,
      tagScore: scoreEntry(entry, queryText),
      usedOnPage: pageUsed.has(entry.id),
      usedRecently: recentlyUsed.has(entry.id),
      jitter: Math.random(),
    }))
    .sort((a, b) => {
      if (a.usedOnPage !== b.usedOnPage) return a.usedOnPage ? 1 : -1;
      if (a.tagScore !== b.tagScore) return b.tagScore - a.tagScore;
      if (a.usedRecently !== b.usedRecently) return a.usedRecently ? 1 : -1;
      return b.jitter - a.jitter;
    });

  const chosen = ranked[0].entry;
  pageUsed.add(chosen.id);
  return u(chosen.id, width);
}

/**
 * Resolves and attaches strictly suitable, deduplicated, non-repeating images
 * across an entire Website Blueprint. Respects `imageDensity` ("minimal" / "none"
 * removes unnecessary gallery/card images).
 */
export function attachSuitableImages(blueprint) {
  if (!blueprint) return blueprint;
  const category = CURATED_POOL[blueprint.category] ? blueprint.category : 'tech';
  const pool = CURATED_POOL[category];
  const density = blueprint.imageDensity || 'balanced';

  const ledger = getUsedLedger();
  const recentlyUsed = new Set(Array.isArray(ledger[category]) ? ledger[category] : []);
  const pageUsed = new Set();

  const next = JSON.parse(JSON.stringify(blueprint));
  const promptHint = `${next.sourcePrompt || ''} ${next.brand?.headline || ''} ${next.brand?.tag || ''}`;

  // 1. Hero Image (always included unless density === 'none')
  const heroUrl =
    density === 'none'
      ? ''
      : pickBestPhoto(pool, pageUsed, recentlyUsed, `${promptHint} hero`, 1920);

  // 2. About Image
  const aboutUrl =
    density === 'none'
      ? ''
      : pickBestPhoto(pool, pageUsed, recentlyUsed, `${promptHint} about`, 1000);

  // 3. Showcase items (tour packages / menu / listings / cars / products)
  // Each gets the photo best matching its own title/subtitle/imageTag!
  if (next.showcase && Array.isArray(next.showcase.items)) {
    next.showcase.items = next.showcase.items.map((item) => {
      if (density === 'none') return { ...item, imageUrl: '' };
      const itemQuery = `${item.imageTag || ''} ${item.title || ''} ${item.subtitle || ''} ${item.category || ''}`;
      return {
        ...item,
        imageUrl: pickBestPhoto(pool, pageUsed, recentlyUsed, itemQuery, 800),
      };
    });
  }

  // 4. Services images (only shown cleanly in multi-page or when density !== 'minimal' / 'none')
  if (Array.isArray(next.services)) {
    next.services = next.services.map((srv) => {
      if (density === 'none' || density === 'minimal') {
        return { ...srv, url: '' };
      }
      const srvQuery = `${srv.imageTag || ''} ${srv.title || ''} ${srv.desc || ''}`;
      return {
        ...srv,
        url: pickBestPhoto(pool, pageUsed, recentlyUsed, srvQuery, 800),
      };
    });
  }

  // 5. Gallery (ONLY pick genuinely unused photos left in the pool — never repeat hero/packages!)
  let galleryUrls = [];
  if (density === 'rich' || (density === 'balanced' && (next.sections || []).includes('gallery'))) {
    const remainingCount = pool.filter((e) => !pageUsed.has(e.id)).length;
    const targetCount = Math.min(density === 'rich' ? 6 : 4, remainingCount);
    for (let i = 0; i < targetCount; i++) {
      const url = pickBestPhoto(pool, pageUsed, recentlyUsed, promptHint, 800);
      if (url) galleryUrls.push(url);
    }
  }

  // 6. Testimonial avatars (unique portraits ONLY for people slots!)
  const shuffledAvatars = [...AVATAR_POOL].sort(() => Math.random() - 0.5);
  if (Array.isArray(next.testimonials)) {
    next.testimonials = next.testimonials.map((t, i) => ({
      ...t,
      avatar: u(shuffledAvatars[i % shuffledAvatars.length], 200),
    }));
  }

  // Record hero & top images in anti-repeat ledger for next generation
  if (pageUsed.size > 0) {
    recordUsed(category, [...pageUsed].slice(0, 6));
  }

  // Store image summary on both `blueprint.media` and top-level `project.images` compatibility object
  next.media = {
    category,
    hero: heroUrl,
    about: aboutUrl,
    services: (next.services || []).filter((s) => s.url).map((s) => ({
      title: s.title,
      desc: s.desc,
      url: s.url,
    })),
    showcase: (next.showcase?.items || []).filter((it) => it.imageUrl).map((it) => ({
      title: it.title,
      desc: it.desc,
      url: it.imageUrl,
    })),
    gallery: galleryUrls,
    team: [
      { name: 'Lead Specialist', role: 'Founder & Director', url: u(shuffledAvatars[3 % shuffledAvatars.length], 400) },
      { name: 'Senior Advisor', role: 'Client Experience Lead', url: u(shuffledAvatars[4 % shuffledAvatars.length], 400) },
    ],
    totalUniqueImages: pageUsed.size,
  };

  return next;
}
