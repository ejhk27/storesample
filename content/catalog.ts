import type { Category, Collection, Product } from "@/types/catalog";

const image = { src: "/images/campaign-after-hours.png", alt: "Placeholder campaign photographed on a Beirut rooftop" };
const makeVariants = (id: string) => ["S", "M", "L"].flatMap((size, si) => ["Black", "Limestone"].map((color, ci) => ({ id: `${id}-${size}-${ci}`, productId: id, size, color, sku: `A961-${id.toUpperCase()}-${size}-${ci}`, inventoryQuantity: si === 2 && ci === 1 ? 0 : 6, inventoryStatus: (si === 2 && ci === 1 ? "out_of_stock" : "in_stock") as "out_of_stock" | "in_stock", active: true })));
export const products: Product[] = [
  ["p1", "shadow-vest", "A961-001", "Shadow Vest", 145, "A sharp sleeveless layer cut for late afternoons."],
  ["p2", "terrace-trouser", "A961-002", "Terrace Trouser", 180, "A wide trouser with a long, unbroken line."],
  ["p3", "after-hours-shirt", "A961-003", "After Hours Shirt", 125, "An easy shirt with an offset placket."],
  ["p4", "limestone-dress", "A961-004", "Limestone Dress", 210, "A column dress shaped by a folded side seam."],
  ["p5", "signal-scarf", "A961-005", "Signal Scarf", 55, "A burnt-orange length for wrapping and layering."],
  ["p6", "roofline-jacket", "A961-006", "Roofline Jacket", 240, "A cropped jacket with architectural pockets."],
].map(([id, slug, code, name, price, short], i) => ({ id: String(id), slug: String(slug), code: String(code), name: String(name), shortDescription: String(short), description: `${short} Placeholder product description requiring final client approval.`, materials: "Placeholder composition: cotton blend. Confirm before publication.", care: "Placeholder care instructions. Confirm from garment label.", categoryId: i === 4 ? "accessories" : "clothing", collectionId: "after-hours", tags: ["beirut", "collection-01", i < 2 ? "featured" : "new"], images: [{ ...image, alt: `${name} placeholder campaign view` }], price: Number(price), currency: "USD", variants: makeVariants(String(id)), sizes: ["S", "M", "L"], colors: ["Black", "Limestone"], inventoryStatus: "in_stock", featured: i < 4, newArrival: i > 1, active: true, seo: { title: `${name} — ATELIER 961`, description: String(short) } }));
export const collections: Collection[] = [{ id: "after-hours", slug: "after-hours", name: "After Hours", number: "01", description: "A study in shade, heat, and movement after five.", campaignStatement: "Cut for late summers in Beirut.", heroImage: image, productIds: products.map(p => p.id), active: true, seo: { title: "After Hours — ATELIER 961", description: "Collection 01, a placeholder editorial collection." }, lookbookFrames: [
  { id: "f1", type: "full-bleed", collectionName: "After Hours", image, caption: "Roof study, 17:42", productIds: ["p1", "p2"], photographerCredit: "Placeholder campaign image", background: "paper", textPosition: "start", sequence: 1 },
  { id: "f2", type: "typographic", collectionName: "After Hours", caption: "Heat stays in the concrete after the light moves on.", productIds: [], background: "ink", textPosition: "end", sequence: 2 },
  { id: "f3", type: "material", collectionName: "After Hours", image, caption: "Limestone / charcoal / signal orange", productIds: ["p4", "p5"], garmentNotes: "Placeholder material notes", background: "accent", textPosition: "start", sequence: 3 },
  { id: "f4", type: "closing", collectionName: "After Hours", image, caption: "Collection 01 — closing frame", productIds: ["p6"], background: "paper", textPosition: "end", sequence: 4 },
] }];
export const categories: Category[] = [
  { id: "clothing", slug: "clothing", name: "Clothing", description: "Structured layers and easy volumes.", image, productIds: products.filter(p => p.categoryId === "clothing").map(p => p.id), active: true },
  { id: "accessories", slug: "accessories", name: "Accessories", description: "Small signals and finishing pieces.", image, productIds: products.filter(p => p.categoryId === "accessories").map(p => p.id), active: true },
];
