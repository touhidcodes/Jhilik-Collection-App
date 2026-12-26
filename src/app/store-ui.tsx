import Image from "next/image";
import Link from "next/link";
import { money, type Product } from "@/lib/store";
import { AddToCart } from "./cart-ui";

export function ProductGrid({ items }: { items: Product[] }) {
  if (!items.length) return <p className="empty">No products match this selection. <Link href="/shop">Browse all products</Link></p>;
  return <div className="grid">{items.map((item) => <article className="card" key={item.slug}>
    <Link href={`/product/${item.slug}`} className="card-image"><Image src={`/jhilik/${item.image}`} alt="" fill sizes="(max-width: 650px) 50vw, 25vw" /></Link>
    <div className="card-copy"><h3><Link href={`/product/${item.slug}`}>{item.name}</Link></h3><p>{money(item.price)} / {item.unit}</p><AddToCart slug={item.slug} /></div>
  </article>)}</div>;
}
