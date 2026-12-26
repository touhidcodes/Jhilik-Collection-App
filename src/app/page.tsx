import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/lib/store";
import { AddToCart } from "./cart-ui";

const homepageCategories = categories.map((category, index) =>
  index === 2 ? { ...category, name: "Linen Fabrics", slug: "fabrics/linen" } : category,
);

export default function Home() {
  return <div className="home-page">
    <section className="hero"><Image src="/jhilik/mockup/hero.png" alt="Stacks of embellished fabrics and lace" width={1482} height={780} sizes="(max-width: 650px) 100vw, 58vw" preload />
      <div className="hero-copy"><h1>Discover the<br />Beauty of Fabrics</h1><p>Explore <strong>Jhilik Collection</strong>’s Premium Fabrics<br className="desktop-break" /> &amp; Custom Lace Collection for you</p><div className="actions"><Link className="button" href="/shop/fabrics">Explore Fabrics →</Link><Link className="button outline" href="/shop/lace-trims">Explore Lace →</Link></div></div>
    </section>
    <section className="shell section"><div className="section-heading"><p>Explore Our Collection</p><h2>Shop By Category</h2><span>Find the perfect material for your next creation</span></div>
      <div className="grid">{homepageCategories.map((category, index) => <Link className="card" key={category.slug} href={`/shop/${category.slug}`}><div className="card-image"><Image src={`/jhilik/mockup/category-${index}.png`} alt="" fill sizes="(max-width: 650px) 50vw, 25vw" /></div><div className="card-copy category-copy"><Image src={`/jhilik/mockup/category-icon-${index}.png`} alt="" width={55} height={47} /><div><h3>{category.name}</h3><span>Explore →</span></div></div></Link>)}</div>
    </section>
    <section className="shell section"><div className="section-heading"><p>Handpicked for You</p><h2>Featured Product</h2><span>Discover Some of our Beautiful Selections</span></div><div className="grid featured">{products.map((product, index) => <article className="card" key={product.slug}>
      <Link className="card-image" href={`/product/${product.slug}`} aria-label={product.name}><Image src={`/jhilik/mockup/featured-${index}.png`} alt="" fill sizes="(max-width: 650px) 50vw, 25vw" /></Link><div className="card-copy"><h3>{product.name}</h3><Link className="explore" href={`/product/${product.slug}`}>Explore</Link><div className="featured-action"><AddToCart slug={product.slug} /></div></div>
    </article>)}</div></section>
    <section className="shell"><div className="promo"><Image src="/jhilik/mockup/promo.png" alt="" width={1060} height={386} sizes="(max-width: 1420px) 42vw, 586px" /><div><h2>A Little Detail<br />Makes a Big Difference</h2><p>Explore Jhilik Collection’s Premium &amp; Custom Lace Collection<br /> and add Beauty to every Creation</p><Link className="button light" href="/shop/lace-trims">Discover Lace Collection →</Link></div></div></section>
    <section className="shell section"><div className="section-heading"><h2>Why Choose JHILIK?</h2></div><div className="grid benefits">{[["Quality Selection","Carefully selected materials."],["Nationwide Delivery","Shopping from anywhere in Bangladesh."],["Easy Ordering","Convenient online shopping."],["Customer Care","Friendly shopping assistance."]].map(([title,description], index) => <div key={title}><Image src={`/jhilik/mockup/benefit-${index}.png`} alt="" width={71} height={71} /><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
  </div>;
}
