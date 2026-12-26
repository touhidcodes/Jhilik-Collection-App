import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CartLink } from "./cart-ui";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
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
          <Link href="/" aria-label="Jhilik Collection home"><span className="logo" aria-hidden="true" /></Link>
          <nav aria-label="Main navigation"><Link className="home-link" href="/">Home</Link><Link href="/shop/fabrics">Fabrics ﹀</Link><Link href="/shop/lace-trims">Lace ﹀</Link><Link href="/new-arrivals">New Arrival</Link><Link href="/about">About Us</Link><Link href="/contact">Contact</Link></nav>
          <form action="/search" role="search"><input name="q" aria-label="Search products" placeholder="Search" required /><button className="search-icon" aria-label="Search" /></form>
          <CartLink />
          <Image className="tagline" src="/jhilik/mockup/tagline.png" alt="" width={132} height={133} />
        </div></header>
        <main id="main">{children}</main>
        <footer><div className="shell footer-grid">
          <div className="footer-brand"><Link href="/" aria-label="Jhilik Collection home"><Image src="/jhilik/icon.png" alt="" width={82} height={105} /><Image src="/jhilik/wordmark.png" alt="Jhilik Collection" width={106} height={54} /></Link></div>
          <div><h2>Quick Links</h2><Link href="/">Home</Link><Link href="/shop/fabrics">Fabrics</Link><Link href="/shop/lace-trims">Lace</Link><Link href="/about">About Us</Link><Link href="/contact">Contact</Link></div>
          <div><h2>Customer Support</h2><Link href="/faq">FAQ</Link><Link href="/shipping-delivery">Shipping &amp; delivery</Link><Link href="/track-order">Track order</Link><Link href="/size-guide">Size guide</Link></div>
          <div><h2>Stay Connected</h2><p>Discover the latest collections and offers.</p><Link className="button light" href="/new-arrivals">Explore New Arrivals →</Link></div>
        </div><div className="legal"><div className="shell legal-row"><span>© All Rights Reserved @JHILIK COLLECTION</span><span><Link href="/terms">Terms &amp; Conditions</Link> | <Link href="/privacy">Privacy Policy</Link> | <Link href="/returns">Return Policy</Link></span></div></div></footer>
      </body>
    </html>
  );
}
