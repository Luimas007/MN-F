export const concepts = {
  studio: "Precision Studio",
  fieldbook: "Fieldbook",
  workbench: "Clinic Workbench",
};
export const families = [
  ["brackets", "Brackets", "Bracket systems", "Prescription and slot options"],
  ["archwires", "Archwires", "Archwires", "Wire forms and dimensions"],
  ["bands", "Bands & tubes", "Bands & buccal tubes", "Molar attachments"],
  [
    "elastomerics",
    "Elastomerics",
    "Elastomerics",
    "Ligatures and elastic chains",
  ],
  ["attachments", "Attachments", "Bondable attachments", "Buttons and bases"],
  ["chains", "Accessories", "Traction accessories", "Chains and auxiliaries"],
].map(([slug, name, title, summary]) => ({
  slug,
  name,
  title,
  summary,
  image: "/assets/" + slug + ".webp",
}));
const records = [
  [
    "twin-bracket-system",
    "brackets",
    "Twin Bracket System",
    42,
    "A twin metal bracket family for fixed appliance setups.",
    { Prescription: "MBT", "Slot size": "0.022″", Material: "Stainless steel" },
  ],
  [
    "niti-archwire",
    "archwires",
    "NiTi Archwire",
    18,
    "A preformed nickel titanium archwire with a round cross-section.",
    {
      Material: "Nickel titanium",
      "Cross-section": "Round",
      Diameter: "0.014″",
    },
  ],
  [
    "bondable-buccal-tube",
    "bands",
    "Bondable Buccal Tube",
    24,
    "A buccal tube family with a contoured bonding base.",
    {
      Attachment: "Bondable",
      Material: "Stainless steel",
      "Slot size": "0.022″",
    },
  ],
  [
    "elastic-ligatures",
    "elastomerics",
    "Elastic Ligatures",
    12,
    "Elastic modules for ligation in a fixed appliance setup.",
    { Configuration: "Individual modules", Colour: "Assorted" },
  ],
  [
    "lingual-button",
    "attachments",
    "Lingual Button",
    15,
    "A compact button with a textured bonding base.",
    { Shape: "Round", Material: "Stainless steel" },
  ],
  [
    "traction-chain",
    "chains",
    "Traction Chain",
    28,
    "A linked chain accessory for orthodontic traction setups.",
    { Configuration: "Linked chain", Attachment: "Bondable" },
  ],
  [
    "roth-twin-brackets",
    "brackets",
    "Roth Twin Brackets",
    46,
    "A twin bracket family with a Roth prescription.",
    {
      Prescription: "Roth",
      "Slot size": "0.018″",
      Material: "Stainless steel",
    },
  ],
  [
    "rectangular-archwire",
    "archwires",
    "Rectangular Archwire",
    22,
    "A rectangular wire family in a preformed arch shape.",
    {
      Material: "Stainless steel",
      "Cross-section": "Rectangular",
      Dimensions: "0.016 × 0.022″",
    },
  ],
  [
    "ceramic-brackets",
    "brackets",
    "Ceramic Brackets",
    64,
    "A tooth-coloured bracket family for fixed appliances.",
    { Material: "Ceramic", "Slot size": "0.022″" },
  ],
  [
    "power-chain",
    "elastomerics",
    "Elastic Power Chain",
    19,
    "Continuous elastomeric chain supplied on a spool.",
    { Configuration: "Continuous chain", Format: "Spool" },
  ],
  [
    "molar-band",
    "bands",
    "First Molar Band",
    16,
    "A mandibular band with a buccal tube and lingual cleat.",
    {
      Attachment: "Banded",
      Material: "Stainless steel",
      Compatibility: { Arch: "Mandibular", Tooth: "First molar" },
    },
  ],
  [
    "bondable-eyelets",
    "attachments",
    "Bondable Eyelets",
    14,
    "Low-profile eyelets with a bonding base.",
    { Configuration: "Eyelet", Attachment: "Bondable" },
  ],
  [
    "pearl-bracket-set",
    "brackets",
    "Pearl Bracket Set",
    58,
    "A packaged bracket set from the Pearl collection.",
    {
      Collection: "Pearl",
      Format: "Set",
      Contents: ["Bracket tray", "Storage case"],
    },
  ],
];
const covers = {
  "pearl-bracket-set": "pearl-kit",
  "ceramic-brackets": "ceramic-brackets",
  "power-chain": "power-chain",
  "bondable-eyelets": "eyelets",
  "rectangular-archwire": "steel-archwires",
  "roth-twin-brackets": "bracket-hero",
  "bondable-buccal-tube": "buccal-tubes",
};
const alternateImages = {
  "twin-bracket-system": ["bracket-base", "product", "Mesh base detail"],
  "roth-twin-brackets": ["roth-base", "product", "Roth bracket base"],
  "niti-archwire": ["archwire-pack", "packaging", "NiTi archwire packaging"],
};
export const products = records.map(
  ([slug, category, name, price, description, specifications]) => {
    const image = "/assets/" + (covers[slug] || category) + ".webp";
    const images = [{ src: image, role: "product", alt: name }];
    if (alternateImages[slug]) {
      const [file, role, alt] = alternateImages[slug];
      images.push({ src: "/assets/" + file + ".webp", role, alt });
    }
    return {
      slug,
      category,
      name,
      price,
      description,
      specifications,
      brand: "MN Dentech",
      image,
      images,
    };
  },
);
const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
export const money = (n) => priceFormat.format(n);

export function specificationValues(value) {
  if (value == null) return [];
  if (typeof value === "object")
    return Object.values(value).flatMap(specificationValues);
  return [String(value)];
}
export const productBySlug = (slug) => products.find((p) => p.slug === slug);
export const familyBySlug = (slug) => families.find((f) => f.slug === slug);
export const steps = ["Order placed", "Preparing", "Dispatched", "Delivered"];
export const exampleOrders = [
  {
    id: "MN-10482",
    date: "2026-11-20T10:00:00Z",
    stage: 3,
    items: [
      { slug: "niti-archwire", qty: 2 },
      { slug: "elastic-ligatures", qty: 1 },
    ],
    delivery: 5,
    customer: { name: "Alex Morgan", address: "24 Garden Road", city: "Dhaka" },
  },
];
