import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { navigation } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jhilik Collection | Fabrics, Lace & Fashion",
  description: "Explore fabrics, lace, apparel and gifts from Jhilik Collection.",
  icons: { icon: "/jhilik/icon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="header"><div className="shell masthead">
          <Link href="/" aria-label="Jhilik Collection home"><Image src="/jhilik/logo.png" alt="Jhilik Collection" width={210} height={85} className="logo" /></Link>
          <nav aria-label="Main navigation"><Link href="/">Home</Link>{navigation.map(([name, slug]) => <Link key={slug} href={`/${slug}`}>{name}</Link>)}</nav>
          <form action="/search" role="search"><input name="q" aria-label="Search products" placeholder="Search fabrics…" required /><button aria-label="Search">⌕</button></form>
          <Link href="/cart">Cart</Link>
        </div></header>
        <main id="main">{children}</main>
        <footer><div className="shell footer-grid">
          <div><Image src="/jhilik/logo.png" alt="Jhilik Collection" width={160} height={72} className="footer-logo" /><p>Fabrics, lace and fashion from Bangladesh.</p></div>
          <div><h2>Quick links</h2><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/account">My account</Link><Link href="/special-offers">Special offers</Link><Link href="/best-sellers">Best sellers</Link></div>
          <div><h2>Customer support</h2><Link href="/faq">FAQ</Link><Link href="/shipping-delivery">Shipping &amp; delivery</Link><Link href="/track-order">Track order</Link><Link href="/size-guide">Size guide</Link></div>
          <div><h2>Store policies</h2><Link href="/terms">Terms &amp; conditions</Link><Link href="/privacy">Privacy policy</Link><Link href="/returns">Return policy</Link></div>
        </div><div className="legal">© Jhilik Collection</div></footer>
      </body>
    </html>
  );
}
