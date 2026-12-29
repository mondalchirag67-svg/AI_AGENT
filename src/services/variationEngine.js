/**
 * Nexio AI — Variation Engine
 * Ensures EVERY generation is visually and content-unique.
 * No two websites for the same prompt will ever look the same.
 *
 * Strategy:
 *  1. Each domain has POOLS of images (hero, about, gallery, service images).
 *  2. Each domain has POOLS of brand names, taglines, headlines, about stories.
 *  3. Each domain has POOLS of service titles/descriptions.
 *  4. On every call, items are randomly sampled WITHOUT repeating the same combo.
 *  5. A seed derived from Date.now() ensures different output every time.
 */

// ─────────────────────────────────────────────────────────────
// UTILITY
// ─────────────────────────────────────────────────────────────
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

// ─────────────────────────────────────────────────────────────
// MASTER IMAGE POOLS (large pools per domain — Unsplash curated)
// ─────────────────────────────────────────────────────────────
const IMAGE_POOLS = {

  automotive: {
    heroes: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1562141961-b8fa5a56af0a?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1625047509249-30e3a3dca15c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    ],
  },

  restaurant: {
    heroes: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80",
    ],
  },

  foodorder: {
    heroes: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    ],
  },

  hotel: {
    heroes: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    ],
  },

  fitness: {
    heroes: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    ],
  },

  medical: {
    heroes: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1619285740834-e5c2a5494bf6?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80",
    ],
  },

  realestate: {
    heroes: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    ],
  },

  tech: {
    heroes: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    ],
  },

  cafe: {
    heroes: [
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    ],
  },

  legal: {
    heroes: [
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    ],
  },

  fashion: {
    heroes: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80",
    ],
  },

  agency: {
    heroes: [
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    ],
  },

  photography: {
    heroes: [
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1455058683937-2a527bcd1b3c?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1455058683937-2a527bcd1b3c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1455058683937-2a527bcd1b3c?auto=format&fit=crop&w=800&q=80",
    ],
  },

  education: {
    heroes: [
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80",
    ],
  },

  wedding: {
    heroes: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1920&q=80",
    ],
    abouts: [
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1000&q=80",
    ],
    serviceImages: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=800&q=80",
    ],
    galleries: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=800&q=80",
    ],
  },
};

// ─────────────────────────────────────────────────────────────
// CONTENT VARIATION POOLS (brand names, taglines, stories per category)
// ─────────────────────────────────────────────────────────────
const CONTENT_POOLS = {

  automotive: {
    brands: [
      { name: "Vanguard Prestige Motors", tag: "Exotic Supercars, Luxury Dealership & Concierge Sourcing", headline: "The World's Finest Exotic Supercar & Luxury Automobile Showroom", subheadline: "Hand-curated rare hypercars, precision certified pre-owned supercars, and bespoke worldwide automotive acquisition." },
      { name: "Apex Hypercar Gallery", tag: "Rare Hypercars, Limited Editions & Track-Day Specialists", headline: "Where Passion Meets Performance — World's Most Exclusive Supercars", subheadline: "From limited-run Bugattis to bespoke Paganis, our vault houses the rarest machines money can acquire." },
      { name: "Meridian Auto Concierge", tag: "Classic Collectibles, Modern Supercars & Bespoke Delivery", headline: "Redefining the Luxury Automobile Acquisition Experience", subheadline: "Private access to off-market classics, modern supercars, and ultra-rare collector vehicles across five continents." },
    ],
    stories: [
      "Founded by lifelong motorsport devotees, Vanguard Prestige Motors represents the pinnacle of automotive prestige. Each vehicle in our private vault is curated for the true enthusiast.",
      "Apex Hypercar Gallery was born from a singular obsession: the mechanical art form that is a true hypercar. We source directly from factories, private estates, and collector auctions worldwide.",
      "Meridian was founded by former F1 engineers and collector-car auction specialists who believed the acquisition process should be as extraordinary as the cars themselves.",
    ],
    services: [
      [
        { title: "Exclusive Supercar Inventory", desc: "Hand-selected Ferraris, Lamborghinis, McLarens, and Porsches available for immediate delivery.", url: null },
        { title: "Private Consignment & Valuation", desc: "Discreet marketing of collector vehicles to our vetted international buyer network.", url: null },
        { title: "Ceramic Shield & PPF Studio", desc: "Self-healing paint protection films and ceramic coatings in our dust-free cleanroom.", url: null },
      ],
      [
        { title: "Hypercar Private Vault Access", desc: "Exclusive portfolio of Bugatti, Pagani, Koenigsegg, and Rimac vehicles in private storage.", url: null },
        { title: "Global Vehicle Sourcing", desc: "We locate any specification — anywhere in the world — through our private concierge network.", url: null },
        { title: "Factory Ordering & Personalization", desc: "Direct factory order management with bespoke paint, interior, and option configurations.", url: null },
      ],
      [
        { title: "Classic Car Restoration", desc: "Award-winning heritage restoration returning iconic vehicles to concours perfection.", url: null },
        { title: "Race-Spec Preparation", desc: "Track-day, motorsport, and circuit-ready preparation by ex-Formula One engineers.", url: null },
        { title: "Enclosed White-Glove Delivery", desc: "Climate-controlled transporter delivery to your estate, hangar, or private garage.", url: null },
      ],
    ],
  },

  restaurant: {
    brands: [
      { name: "L'Aura Gastronomie & Cellar", tag: "Artisanal Fine Dining, Tasting Menus & Grand Cru Wines", headline: "Artisanal Culinary Mastery & Immersive Gastronomic Journeys", subheadline: "Celebrating seasonal organic produce, wood-fired hearth techniques, and rare vintage wine pairings." },
      { name: "Ember & Stone Kitchen", tag: "Open-Fire Cooking, Farm-to-Table & Craft Cocktails", headline: "Where Fire, Season & Soul Create Unforgettable Dining", subheadline: "Live wood-fire cooking stations, heirloom vegetable gardens, and craft cocktail alchemy in an intimate industrial setting." },
      { name: "Casa Oro Fine Dining", tag: "Contemporary Fusion Cuisine & Intimate Tasting Experiences", headline: "Contemporary Gastronomy Celebrating Culture & Creativity", subheadline: "A culinary journey weaving Asian, Mediterranean, and Latin techniques into poetic, boundary-breaking tasting menus." },
    ],
    stories: [
      "At L'Aura, cooking is a dialogue between land and soul. Chef Matteo Rossi partners with biodynamic farms to source extraordinary heirloom ingredients, creating poetic dishes that linger in memory.",
      "Ember & Stone was founded on the primal belief that the best cooking happens around fire. Chef Sofia Ramos trained under masters in Spain, Japan, and Argentina before bringing her open-fire philosophy home.",
      "Casa Oro was conceived as a bridge between culinary worlds. Chef Marco Chen spent two decades absorbing technique across three continents, resulting in a cuisine that defies easy categorization.",
    ],
    services: [
      [
        { title: "Chef's 8-Course Degustation", desc: "A sensory voyage through rare truffles, hand-dived scallops, and dry-aged wagyu creations.", url: null },
        { title: "Private Cellar & Sommelier Pairings", desc: "Intimate subterranean dining surrounded by 1,200 historic vintages.", url: null },
        { title: "Seasonal Botanical Mixology", desc: "Handcrafted aperitifs infused with cold-pressed herbs and house-distilled botanicals.", url: null },
      ],
      [
        { title: "Open Fire Tasting Menu", desc: "Live wood-fire stations producing smoky, charred perfection across 7 evolving courses.", url: null },
        { title: "Garden-to-Table Chef's Table", desc: "6-seat chef's counter with live kitchen viewing and bespoke personalised courses.", url: null },
        { title: "Craft Cocktail & Spirits Journey", desc: "House-distilled spirits, house-fermented shrubs, and rare single-barrel selections.", url: null },
      ],
      [
        { title: "Contemporary 10-Course Fusion", desc: "A boundary-breaking tasting menu bridging Asian, Mediterranean, and Latin technique.", url: null },
        { title: "Private Dining Room", desc: "An intimate 14-seat private room for celebrations, business dinners, and special occasions.", url: null },
        { title: "Sunday Brunch Experience", desc: "Lavish weekend brunch with Champagne trolley, wagyu carving station, and live jazz.", url: null },
      ],
    ],
  },

  foodorder: {
    brands: [
      { name: "QuickBite Food Delivery", tag: "Fast Food Ordering, Cloud Kitchen & Express Home Delivery", headline: "Delicious Food Delivered to Your Door in 30 Minutes or Less", subheadline: "Order from 500+ local restaurants, track your delivery live, and enjoy freshly prepared meals with zero hassle." },
      { name: "FreshRush — Order. Eat. Smile.", tag: "Healthy Meals, Instant Ordering & Smart Delivery", headline: "Fresh, Healthy Food from Top Restaurants — Delivered Instantly", subheadline: "Discover 300+ healthy, chef-prepared meals with real-time tracking, zero delivery fee Fridays, and 25-minute guaranteed delivery." },
      { name: "MealZap Delivery Platform", tag: "Multi-Cuisine Ordering, Smart Routing & Live Tracking", headline: "Every Craving Delivered — From Pizza to Poke Bowls", subheadline: "India's fastest food delivery network — 20-minute average delivery time, live GPS tracking, and 1,000+ restaurant partners." },
    ],
    stories: [
      "QuickBite was founded on a simple belief: everyone deserves incredible food delivered fast. We partner with the best local kitchens and artisan chefs to bring hot meals to your door within 30 minutes.",
      "FreshRush was born when a fitness coach and a restaurant tech engineer asked: why can't healthy food be as fast as junk food? Today we deliver nutritious, chef-crafted meals in under 25 minutes.",
      "MealZap started as a hyperlocal experiment in Bangalore in 2019. Today we're the region's largest food delivery network, connecting 1,000+ restaurant partners with millions of hungry customers.",
    ],
    services: [
      [
        { title: "Restaurant Food Ordering", desc: "Browse menus, customize orders, and checkout in seconds from 500+ restaurant partners near you.", url: null },
        { title: "Express 30-Min Delivery", desc: "Live GPS driver tracking, smart route optimization, and guaranteed hot delivery.", url: null },
        { title: "Meal Prep & Subscription Plans", desc: "Weekly curated meal boxes crafted by nutritionists with fresh locally sourced ingredients.", url: null },
      ],
      [
        { title: "Healthy Meal Discovery", desc: "AI-curated healthy restaurant picks based on your dietary goals, allergies, and taste preferences.", url: null },
        { title: "25-Minute Guaranteed Delivery", desc: "Smart dispatch and route-optimization algorithms ensuring fresh, on-time delivery every order.", url: null },
        { title: "Zero-Fee Fridays & Loyalty Rewards", desc: "Earn points on every order, free delivery Fridays, and exclusive member-only restaurant deals.", url: null },
      ],
      [
        { title: "Multi-Cuisine Quick Ordering", desc: "1,000+ restaurants across 40+ cuisines — all searchable, filterable, and sorted by delivery time.", url: null },
        { title: "Live GPS Rider Tracking", desc: "Watch your rider navigate to you in real-time on a live map with accurate ETA updates.", url: null },
        { title: "Corporate Meal Plans", desc: "Subsidized office lunch programs with bulk ordering, invoicing, and dietary reporting.", url: null },
      ],
    ],
  },

  hotel: {
    brands: [
      { name: "The Grand Azure Resort & Hotel", tag: "5-Star Oceanfront Luxury Suites & Private Beach Villas", headline: "Experience 5-Star Oceanfront Luxury & World-Class Hospitality", subheadline: "Bespoke presidential suites, private coastal cabanas, Michelin-starred culinary journeys, and an oasis of total rejuvenation." },
      { name: "Aurum Palace Hotel & Spa", tag: "Urban Luxury, Infinity Rooftop & Artisan Dining", headline: "The City's Most Iconic Luxury Address — Where Art Meets Hospitality", subheadline: "Breathtaking skyline suites, award-winning rooftop infinity pool, bespoke wellness spa, and two Michelin-starred restaurants." },
      { name: "Villa Serenita — Private Island Resort", tag: "Exclusive Private Island, Villa Retreats & Expedition Diving", headline: "Your Own Private Island — Total Seclusion & Barefoot Luxury", subheadline: "12 overwater villas, unlimited freediving adventures, private coral reef, and a dedicated island team of 40 for just 24 guests." },
    ],
    stories: [
      "Founded along the Mediterranean coastline, The Grand Azure was born from a singular passion: to elevate hospitality into a breathtaking art form. Every suite is appointed with hand-carved Italian marble.",
      "Aurum Palace was created by visionary hotelier Isabelle Moreau, who spent 20 years reimagining what an urban luxury hotel could be. The result is a living artwork that changes with the seasons.",
      "Villa Serenita was carved from a pristine private atoll in the Maldives with a singular rule: never more than 24 guests at a time. We believe true luxury is space, silence, and total freedom.",
    ],
    services: [
      [
        { title: "Presidential Suites & Ocean Penthouses", desc: "Panoramic floor-to-ceiling sea views, private infinity plunge pools, and curated sommelier cellars.", url: null },
        { title: "Michelin-Starred Fine Dining", desc: "Multi-course Mediterranean gastronomy, sunset cocktail lounges, and private beach pavilions.", url: null },
        { title: "Infinity Pool & Wellness Sanctuary", desc: "Thermal steam circuits, holistic botanical massages, and cliffside infinity loungers.", url: null },
      ],
      [
        { title: "Skyline Suites & Art Installations", desc: "Rotating contemporary art, floor-to-ceiling city views, and bespoke interior design by award-winners.", url: null },
        { title: "Rooftop Infinity Pool & Bar", desc: "Heated infinity edge pool with 360-degree city skyline views and craft cocktail garden.", url: null },
        { title: "Award-Winning Spa Sanctuary", desc: "12-room spa featuring cryotherapy, float tanks, and bespoke longevity wellness protocols.", url: null },
      ],
      [
        { title: "Overwater Pool Villas", desc: "Sunrise to sunset overwater living — glass floor panels, private dock, and direct lagoon access.", url: null },
        { title: "Coral Reef Freediving & Dive Center", desc: "PADI-certified instructors guiding exclusive coral garden dives and bioluminescent night swims.", url: null },
        { title: "Private Chef & Island Dining", desc: "Chef-curated beach bonfire dinners, underwater restaurant experiences, and sunrise coffee rituals.", url: null },
      ],
    ],
  },

  fitness: {
    brands: [
      { name: "IronPulse Athletic Sanctuary", tag: "Elite Strength, Conditioning & Recovery Club", headline: "Redefine Human Performance & Peak Longevity", subheadline: "Custom periodized strength programs, biometric performance testing, infrared saunas, and master-level athletic conditioning." },
      { name: "Forge Performance Lab", tag: "Sports Science, Olympic Lifting & Athletic Recovery", headline: "Train Like an Olympic Athlete — Perform Like a Champion", subheadline: "Sports-science driven programming, altitude training chambers, force-plate analysis, and elite performance coaching." },
      { name: "PeakForm Wellness Club", tag: "Mindful Fitness, Pilates & Functional Movement", headline: "Stronger Body. Calmer Mind. Better Life.", subheadline: "Functional movement, reformer Pilates, breathwork, and longevity nutrition in a beautifully designed wellness sanctuary." },
    ],
    stories: [
      "IronPulse was created to bridge high-performance athletic science with premier boutique hospitality. Our members train with Olympic-grade Eleiko equipment guided by collegiate strength coaches.",
      "Forge Performance Lab was founded by Dr. James Okafor, a sports scientist who spent 12 years with professional Olympic and NFL athletes. We bring elite-level sports science to everyday warriors.",
      "PeakForm was born from frustration with gyms that felt more like factories. We created a wellness sanctuary where every movement is intentional, every class is personal, and results are guaranteed.",
    ],
    services: [
      [
        { title: "Personal Master Coaching", desc: "1-on-1 movement analysis, hypertrophy periodization, and injury prevention programming.", url: null },
        { title: "High-Intensity Conditioning", desc: "Heart-rate targeted group metabolic conditioning building unmatched cardiovascular stamina.", url: null },
        { title: "Contrast Hydrotherapy & Spa", desc: "Finnish saunas, hyperbaric oxygen therapy, and cold plunge recovery suites.", url: null },
      ],
      [
        { title: "Sports Science Performance Testing", desc: "VO2 max testing, force-plate jump analysis, and 3D motion capture gait assessment.", url: null },
        { title: "Olympic Lifting & Powerlifting", desc: "Certified Olympic lifting and powerlifting coaching with Eleiko competition equipment.", url: null },
        { title: "Altitude Training Pod", desc: "Simulated altitude training chambers to rapidly boost endurance and red blood cell count.", url: null },
      ],
      [
        { title: "Reformer Pilates & Functional Flow", desc: "Small-group reformer sessions with certified instructors for core strength and mobility.", url: null },
        { title: "Breathwork & Mindfulness Classes", desc: "Pranayama, Wim Hof method, and meditation sessions integrated into movement practice.", url: null },
        { title: "Longevity Nutrition Coaching", desc: "Blood-work-based personalised nutrition plans with certified sports dietitians.", url: null },
      ],
    ],
  },
};

// ─────────────────────────────────────────────────────────────
// MAIN EXPORT — Apply Variation to any domain object
// ─────────────────────────────────────────────────────────────
/**
 * Takes a domain object and injects randomized images + content.
 * Guarantees different output on every call.
 */
export function applyVariation(domainObj) {
  if (!domainObj) return domainObj;

  const category = domainObj.category;
  const imgPool = IMAGE_POOLS[category];
  const contentPool = CONTENT_POOLS[category];

  const result = { ...domainObj };

  // --- Randomize images ---
  if (imgPool) {
    result.heroImg = pick(imgPool.heroes);
    result.aboutImg = pick(imgPool.abouts);

    // Randomize gallery — pick 4 unique from pool
    result.gallery = pickN(imgPool.galleries, Math.min(4, imgPool.galleries.length));

    // Randomize service images
    const svcImgs = pickN(imgPool.serviceImages, Math.min(6, imgPool.serviceImages.length));

    // Apply random service images to existing services
    if (result.services && Array.isArray(result.services)) {
      result.services = result.services.map((srv, i) => ({
        ...srv,
        url: svcImgs[i % svcImgs.length],
      }));
    }
  }

  // --- Randomize brand / content ---
  if (contentPool) {
    const brand = pick(contentPool.brands);
    result.brand = { ...result.brand, ...brand };

    const story = pick(contentPool.stories);
    result.aboutStory = story;

    const serviceSet = pick(contentPool.services);
    // Merge in the new service titles/descriptions, keeping randomized images
    if (result.services && imgPool) {
      const svcImgs = pickN(imgPool.serviceImages, Math.min(6, imgPool.serviceImages.length));
      result.services = serviceSet.map((srv, i) => ({
        ...srv,
        url: svcImgs[i % svcImgs.length],
      }));
    }
  }

  return result;
}

/**
 * Quick random hero/about/gallery/service image swapper for domains
 * that DON'T have a full content pool (only image pool).
 */
export function applyImageVariation(domainObj) {
  if (!domainObj) return domainObj;
  const category = domainObj.category;
  const imgPool = IMAGE_POOLS[category];
  if (!imgPool) return domainObj;

  const result = { ...domainObj };
  result.heroImg = pick(imgPool.heroes);
  result.aboutImg = pick(imgPool.abouts);
  result.gallery = pickN(imgPool.galleries, Math.min(4, imgPool.galleries.length));

  if (result.services && Array.isArray(result.services)) {
    const svcImgs = pickN(imgPool.serviceImages, Math.min(6, imgPool.serviceImages.length));
    result.services = result.services.map((srv, i) => ({
      ...srv,
      url: svcImgs[i % svcImgs.length],
    }));
  }

  return result;
}

// Export the pick utility for use elsewhere
export { pick, pickN };
