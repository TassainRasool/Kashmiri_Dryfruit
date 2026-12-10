/* ============================================================
   Kāshur Dukan — shared catalogue & store settings
   Edit copy, prices and contact details in this one file.
   ============================================================ */

const SITE = {
  name: "Kāshur Dukan",
  whatsapp: "918899951986",           // digits only: country code + number
  phoneDisplay: "+91 88999 51986",
  email: "hello@kashmirdryfruits.example",
  hours: "Mon–Sat · 10am to 6pm IST",
  location: "Pampore, Jammu & Kashmir",
  freeShippingOver: 999,
  storageKey: "kdf-cart-v1"
};

const PRODUCTS = [
  {
    id: 1,
    name: "Kashmiri Walnuts",
    category: "nuts",
    origin: "Sopore, Kashmir",
    price: 649,
    unit: "500g",
    icon: "🌰",
    img: "images/walnut.png",
    badge: "Bestseller",
    desc: "Large, light-skinned halves with a creamy, buttery finish.",
    t1: "#f2e0c4",
    t2: "#d9bd93"
  },
  {
    id: 2,
    name: "Mamra Almonds",
    category: "nuts",
    origin: "Kashmir Valley",
    price: 899,
    unit: "500g",
    icon: "🥜",
    img: "images/almonds.png",
    badge: "Premium",
    desc: "Rich, oily almonds prized for their sweetness and crunch.",
    t1: "#f8e9cb",
    t2: "#e3c79b"
  },
  {
    id: 3,
    name: "Pure Kashmiri Saffron",
    category: "spices",
    origin: "Pampore",
    price: 549,
    unit: "1g",
    icon: "🌸",
    img: "images/safron.png",
    badge: "Hand-picked",
    desc: "Deep crimson threads with intense aroma and natural colour.",
    t1: "#fbe0cc",
    t2: "#eda874"
  },
  {
    id: 4,
    name: "Kashmiri Anjeer",
    category: "dried",
    origin: "Kashmir Orchards",
    price: 499,
    unit: "250g",
    icon: "🫐",
    img: "images/injeer.png",
    badge: "Sun-dried",
    desc: "Naturally sweet dried figs, soft and chewy, sun-dried to perfection.",
    t1: "#eee1d1",
    t2: "#c9b096"
  },
  {
    id: 5,
    name: "Kashmiri Apricots",
    category: "dried",
    origin: "Ladakh Border",
    price: 379,
    unit: "250g",
    icon: "🍑",
    img: "images/appricot.png",
    badge: "Naturally Sweet",
    desc: "Golden, tangy-sweet apricots with no added sugar.",
    t1: "#fde4bf",
    t2: "#f0b877"
  },
  {
    id: 6,
    name: "Festive Gift Box",
    category: "gifts",
    origin: "Curated Selection",
    price: 1499,
    unit: "1 box",
    icon: "🎁",
    img: "images/gidtbox.png",
    badge: "Gift Pick",
    desc: "Walnuts, almonds, anjeer and saffron in a keepsake wooden box.",
    t1: "#eae3d4",
    t2: "#c8b99f"
  },
  {
    id: 7,
    name: "Pistachio Kernels",
    category: "nuts",
    origin: "Kashmir Blend",
    price: 799,
    unit: "250g",
    icon: "🥜",
    img: "images/pista.png",
    badge: "New",
    desc: "Vivid green, lightly roasted kernels with a subtle sweetness.",
    t1: "#e8efda",
    t2: "#bfd3a0"
  },
  {
    id: 8,
    name: "Kashmiri Raisins",
    category: "dried",
    origin: "Kashmir Valley",
    price: 299,
    unit: "250g",
    icon: "🍇",
    img: "images/resins.png",
    badge: "Fresh Batch",
    desc: "Plump, golden raisins perfect for sweets, kheer and baking.",
    t1: "#f2e7d3",
    t2: "#dbc49b"
  },
  {
    id: 9,
    name: "Pashmina Shawl",
    category: "crafts",
    origin: "Srinagar, Kashmir",
    price: 3499,
    unit: "1 piece",
    icon: "🧣",
    badge: "Handcrafted",
    desc: "Feather-light cashmere, hand-spun and finished with a woven kani border.",
    t1: "#f4e3de",
    t2: "#dcc3b7"
  },
  {
    id: 10,
    name: "Papier-Mâché Jewellery Box",
    category: "crafts",
    origin: "Srinagar Old City",
    price: 1299,
    unit: "1 piece",
    icon: "🏺",
    badge: "Naqashi art",
    desc: "Hand-painted florals layered in gold and sealed with a soft lacquer.",
    t1: "#e0ecec",
    t2: "#b9cfcf"
  },
  {
    id: 11,
    name: "Walnut Wood Carved Panel",
    category: "crafts",
    origin: "Kupwara",
    price: 2199,
    unit: "12 in",
    icon: "🪵",
    badge: "Hand-carved",
    desc: "Chinar and lotus motifs chiselled from seasoned Kashmiri walnut.",
    t1: "#f0e1cd",
    t2: "#d3b58e"
  },
  {
    id: 12,
    name: "Hand-Knotted Namda Rug",
    category: "crafts",
    origin: "Bandipora",
    price: 4999,
    unit: "3 × 5 ft",
    icon: "🧶",
    badge: "Crewel work",
    desc: "Felted wool rug embroidered with vivid aari stitching.",
    t1: "#e8e4f0",
    t2: "#c5bedb"
  }
];

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "nuts", label: "Nuts" },
  { key: "dried", label: "Dried Fruits" },
  { key: "spices", label: "Saffron & Spices" },
  { key: "gifts", label: "Gift Boxes" },
  { key: "crafts", label: "Handcrafts" }
];

const money = n => "₹" + n.toLocaleString("en-IN");
