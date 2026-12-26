import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, findProducts, linenCategory, money, navigation, products } from "@/lib/store";
import { AddToCart, Cart } from "../cart-ui";
import { ProductGrid } from "../store-ui";

const info: Record<string, [string, string]> = {
  about: ["About Jhilik Collection", "Jhilik Collection brings together fabrics, lace and trims, ready-made apparel and creative gifts."],
  contact: ["Contact us", "Call Jhilik Collection at 01411-999213 for product and store inquiries."],
  faq: ["Frequently asked questions", "Fabrics and lace are sold by the yard. Ready-made apparel is sold by the piece and two- and three-piece collections are sold by the set."],
  "shipping-delivery": ["Shipping & delivery", "Jhilik Collection serves customers across Bangladesh. Delivery rates and time estimates are pending confirmation."],
  "size-guide": ["Size guide", "Compare your measurements with the measurements provided for each garment. Contact the store if a product needs size clarification."],
  returns: ["Returns & refunds", "The store’s return policy is pending publication. Ask about return eligibility for cut fabric and personalized items before purchasing."],
  privacy: ["Privacy policy", "This preview stores cart selections in your browser. The store’s full privacy policy is pending publication."],
  terms: ["Terms & conditions", "This preview displays sample listings and prices. Store terms will be published before ordering opens."],
  "track-order": ["Track order", "Online tracking will be available once fulfillment is connected. Contact the store for help with an existing order."],
  account: ["My account", "Customer sign-in is pending configuration."],
  "account/orders": ["My orders", "Order history becomes available when customer sign-in and checkout are connected."],
  "account/addresses": ["Saved addresses", "Address management is pending customer sign-in."],
  "account/wishlist": ["Wishlist", "Wishlist management is pending customer sign-in."],
  "account/profile": ["My profile", "Profile management is pending customer sign-in."],
  "account/change-password": ["Change password", "Password management is pending customer sign-in."],
};

type Query = Promise<Record<string, string | string[] | undefined>>;
async function Listing({ path, query }: { path: string[]; query: Query }) {
  const section = path[0];
  const category = section === "shop" ? path.slice(1).join("/") : "";
  const match = [...navigation.map(([name, slug]) => ({ name, slug })), ...[...categories, linenCategory].map((entry) => ({ ...entry, slug: `shop/${entry.slug}` }))].find((entry) => entry.slug === path.join("/"));
  if (category && !match) notFound();
  const names: Record<string, string> = { shop: "Shop all", search: "Search", "new-arrivals": "New Arrivals", "special-offers": "Special Offers", "best-sellers": "Best Sellers" };
  const filters = new URLSearchParams();
  for (const [key, value] of Object.entries(await query)) {
    if (typeof value === "string") filters.set(key, value);
  }
  const pending = section === "special-offers" || section === "best-sellers";
  return <><h1>{match?.name ?? names[section]}</h1>{pending ? <p>{section === "special-offers" ? "There are no active offers in this preview." : "Best sellers will appear when sales data is available."}</p> : <>
    <form className="filters"><label>Search<input name="q" defaultValue={filters.get("q") ?? ""} /></label>
      <label>Material<select name="material" defaultValue={filters.get("material") ?? ""}><option value="">All</option>{[...new Set(products.map((item) => item.material))].map((value) => <option key={value}>{value}</option>)}</select></label>
      <label>Color<select name="color" defaultValue={filters.get("color") ?? ""}><option value="">All</option>{products.map((item) => <option key={item.color}>{item.color}</option>)}</select></label>
      <label>Min price<input type="number" min="0" name="min" defaultValue={filters.get("min") ?? ""} /></label><label>Max price<input type="number" min="0" name="max" defaultValue={filters.get("max") ?? ""} /></label>
      <label>Sort<select name="sort" defaultValue={filters.get("sort") ?? ""}><option value="">Featured</option><option value="price-asc">Lowest price</option><option value="price-desc">Highest price</option></select></label><button className="button">Apply</button>
    </form><p className="preview">Sample catalog · prices and availability are illustrative.</p><ProductGrid items={findProducts(filters, category)} />
  </>}</>;
}

export default async function StoreRoute({ params, searchParams }: { params: Promise<{ path: string[] }>; searchParams: Query }) {
  const { path } = await params;
  const route = path.join("/");
  if (route === "cart" || route === "checkout") return <section className="shell inner"><h1>{route === "cart" ? "Shopping cart" : "Checkout"}</h1><Cart checkout={route === "checkout"} /></section>;
  if (path[0] === "product" && path.length === 2) {
    const item = products.find((product) => product.slug === path[1]);
    if (!item) notFound();
    return <section className="shell inner detail"><div className="card-image"><Image src={`/jhilik/${item.image}`} alt={item.name} fill sizes="(max-width: 650px) 100vw, 50vw" /></div><div><Link href={`/shop/${item.category}`}>← Back to collection</Link><h1>{item.name}</h1><p>{money(item.price)} / {item.unit}</p><p>{item.material} · {item.color}</p><p className="preview">Sample listing</p><AddToCart slug={item.slug} /></div></section>;
  }
  if (path[0] === "shop" || ["search","new-arrivals","special-offers","best-sellers"].includes(route)) return <section className="shell inner"><Suspense fallback={<p>Loading collection…</p>}><Listing path={path} query={searchParams} /></Suspense></section>;
  const page = Object.hasOwn(info, route) ? info[route] : undefined;
  if (!page) notFound();
  return <section className="shell inner"><h1>{page[0]}</h1><p>{page[1]}</p>{route === "account" && <nav aria-label="Account pages">{["Profile", "Orders", "Addresses", "Wishlist", "Change Password"].map((label) => <Link key={label} href={`/account/${label.toLowerCase().replaceAll(" ", "-")}`}>{label}</Link>)}</nav>}</section>;
}

export function generateStaticParams() {
  return ["shop", ...Object.keys(info), "cart", "checkout", "search", "new-arrivals", "special-offers", "best-sellers",
    ...navigation.map(([, slug]) => slug), ...[...categories, linenCategory].map((item) => `shop/${item.slug}`), ...products.map((item) => `product/${item.slug}`)]
    .filter((route, i, list) => list.indexOf(route) === i).map((route) => ({ path: route.split("/") }));
}
