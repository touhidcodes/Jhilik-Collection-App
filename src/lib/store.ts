export const navigation = [
  ["Fabrics", "shop/fabrics"], ["Lace & Trims", "shop/lace-trims"],
  ["2 & 3 Piece", "shop/dress-sets"], ["Apparel", "shop/apparel"],
  ["Gifts", "shop/gifts"], ["New Arrivals", "new-arrivals"],
] as const;

export const categories = [
  { name: "Cotton Fabrics", slug: "fabrics/cotton", image: "fabrics.png", icon: "cotton-icon.png" },
  { name: "Silk Fabrics", slug: "fabrics/silk", image: "printed.png" },
  { name: "Ready-made Apparel", slug: "apparel", image: "apparel.png" },
  { name: "Lace Trims", slug: "lace-trims", image: "lace.png", icon: "lace-icon.png" },
];

export const linenCategory = { name: "Linen Fabrics", slug: "fabrics/linen", image: "mockup/category-2.png" };

export const products = [
  { slug: "floral-cotton", name: "Floral Cotton Fabric", category: "fabrics/cotton", image: "fabrics.png", unit: "yard", price: 450, material: "Cotton", color: "Pink", available: true },
  { slug: "printed-silk", name: "Printed Silk Fabric", category: "fabrics/silk", image: "printed.png", unit: "yard", price: 690, material: "Silk", color: "Blue", available: true },
  { slug: "embroidered-dress", name: "Embroidered Dress", category: "apparel", image: "apparel.png", unit: "piece", price: 2450, material: "Cotton", color: "Peach", available: true },
  { slug: "embroidered-lace", name: "Embroidered Lace Trim", category: "lace-trims", image: "lace.png", unit: "yard", price: 240, material: "Lace", color: "Red", available: true },
];

export type Product = (typeof products)[number];

export function findProducts(query: URLSearchParams, category = "") {
  const term = query.get("q")?.trim().toLowerCase() ?? "";
  const min = query.get("min");
  const max = query.get("max");
  const items = products.filter((item) =>
    (!category || item.category === category || item.category.startsWith(category + "/")) &&
    `${item.name} ${item.material} ${item.color}`.toLowerCase().includes(term) &&
    (!query.get("material") || query.get("material") === item.material) &&
    (!query.get("color") || query.get("color") === item.color) &&
    (!query.has("available") || item.available) &&
    (!min || item.price >= Number(min)) && (!max || item.price <= Number(max)));

  if (query.get("sort") === "price-asc") items.sort((a, b) => a.price - b.price);
  if (query.get("sort") === "price-desc") items.sort((a, b) => b.price - a.price);
  return items;
}

export const money = (amount: number) => `৳${amount.toLocaleString("en-BD")}`;
