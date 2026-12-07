// Fictional catalogue. "art" picks the illustration; "tones" are the background colors per variant.
export const CATEGORIES = ["Living", "Kitchen", "Lighting", "Textiles"];

export const PRODUCTS = [
  { id: "arc-vase", name: "Arc Stoneware Vase", category: "Living", price: 48, art: "vase", rating: 4.8,
    desc: "Hand-thrown stoneware with a matte glaze. Holds water for fresh stems.", variants: [{ name: "Chalk", tone: "#E9E1D4" }, { name: "Clay", tone: "#D8B9A0" }, { name: "Moss", tone: "#B8C4A8" }] },
  { id: "dune-lamp", name: "Dune Table Lamp", category: "Lighting", price: 129, art: "lamp", rating: 4.7,
    desc: "Linen shade on a turned oak base. Warm 2700K bulb included.", variants: [{ name: "Oak", tone: "#E6D6BF" }, { name: "Walnut", tone: "#C9AE92" }] },
  { id: "pour-mug", name: "Pour Mug, set of 2", category: "Kitchen", price: 34, art: "mug", rating: 4.9,
    desc: "Speckled porcelain mugs with a thumb rest. Dishwasher safe.", variants: [{ name: "Speckle", tone: "#ECE6DC" }, { name: "Ink", tone: "#BFC5CF" }] },
  { id: "loom-throw", name: "Loom Wool Throw", category: "Textiles", price: 96, art: "throw", rating: 4.6,
    desc: "Soft merino blend woven in a simple herringbone. 130 × 170 cm.", variants: [{ name: "Oat", tone: "#E7DCC7" }, { name: "Rust", tone: "#D9A88C" }, { name: "Slate", tone: "#B9C0C6" }] },
  { id: "halo-candle", name: "Halo Soy Candle", category: "Living", price: 26, art: "candle", rating: 4.5,
    desc: "Fig and cedar scent in a reusable glass. About 45 hours.", variants: [{ name: "Fig", tone: "#E6D9D2" }, { name: "Cedar", tone: "#D4D9C8" }] },
  { id: "rest-chair", name: "Rest Lounge Chair", category: "Living", price: 420, art: "chair", rating: 4.8,
    desc: "Solid ash frame with a deep woven seat. Assembles in 10 minutes.", variants: [{ name: "Natural", tone: "#E8DCC8" }, { name: "Black", tone: "#C6C6C6" }] },
  { id: "tide-bowl", name: "Tide Serving Bowl", category: "Kitchen", price: 42, art: "bowl", rating: 4.7,
    desc: "Wide, shallow bowl for salads and pasta. 28 cm across.", variants: [{ name: "Sea", tone: "#C9D8D9" }, { name: "Sand", tone: "#E6DCCB" }] },
  { id: "glow-pendant", name: "Glow Paper Pendant", category: "Lighting", price: 88, art: "pendant", rating: 4.6,
    desc: "Rice-paper pendant that softens light across the whole room.", variants: [{ name: "White", tone: "#EFEBE4" }] }
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
