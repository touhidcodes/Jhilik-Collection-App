"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { money, products } from "@/lib/store";

type Line = { slug: string; quantity: number };
const key = "jhilik-preview-cart";
const event = "jhilik-cart";
function subscribe(callback: () => void) {
  window.addEventListener(event, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(event, callback);
    window.removeEventListener("storage", callback);
  };
}
const snapshot = () => localStorage.getItem(key) ?? "[]";
const serverSnapshot = () => "[]";

export function CartLink() {
  const count = read(useSyncExternalStore(subscribe, snapshot, serverSnapshot)).length;
  return <Link className="header-cart" href="/cart" aria-label={`Shopping cart, ${count} items`}>
    <Image src="/jhilik/mockup/cart.png" alt="" width={37} height={34} />
    <span aria-hidden="true">{count}</span>
  </Link>;
}
function read(value: string): Line[] {
  try {
    const rows = JSON.parse(value);
    return Array.isArray(rows) ? rows.filter((row) => row && typeof row.slug === "string" && Number.isFinite(row.quantity) && row.quantity > 0) : [];
  } catch { return []; }
}
function update(slug: string, quantity: number) {
  const lines = read(snapshot()).filter((line) => line.slug !== slug);
  if (quantity > 0) lines.push({ slug, quantity });
  localStorage.setItem(key, JSON.stringify(lines));
  window.dispatchEvent(new Event(event));
}

export function AddToCart({ slug }: { slug: string }) {
  const [added, setAdded] = useState(false);
  return <><button className="button" onClick={() => {
    const current = read(snapshot()).find((line) => line.slug === slug);
    update(slug, (current?.quantity ?? 0) + 1);
    setAdded(true);
  }}>Add to Cart</button>{added && <Link className="added" href="/cart" role="status">Added · View cart</Link>}</>;
}

export function Cart({ checkout = false }: { checkout?: boolean }) {
  const rows = read(useSyncExternalStore(subscribe, snapshot, serverSnapshot));
  const total = rows.reduce((sum, row) => sum + (products.find((item) => item.slug === row.slug)?.price ?? 0) * row.quantity, 0);
  if (!rows.length) return <p>Your cart is empty. <Link href="/shop">Continue shopping →</Link></p>;
  return <><ul className="cart-list">{rows.map((row) => {
    const item = products.find((product) => product.slug === row.slug);
    if (!item) return null;
    return <li key={row.slug}><Link href={`/product/${item.slug}`}>{item.name}</Link>
      <span>{money(item.price * row.quantity)}</span>
      {!checkout && <><label>Quantity ({item.unit}) <input type="number" min={item.unit === "yard" ? 0.25 : 1} step={item.unit === "yard" ? 0.25 : 1} key={row.quantity} defaultValue={row.quantity} onBlur={(e) => {
        if (e.currentTarget.checkValidity() && e.currentTarget.valueAsNumber > 0) update(row.slug, e.currentTarget.valueAsNumber);
      }} /></label><button onClick={() => update(row.slug, 0)}>Remove</button></>}
    </li>;
  })}</ul><p className="total">Subtotal {money(total)}</p>{checkout ? <p>Checkout is available for preview. Orders and payments are currently unavailable.</p> : <Link className="button" href="/checkout">Continue to checkout →</Link>}</>;
}
