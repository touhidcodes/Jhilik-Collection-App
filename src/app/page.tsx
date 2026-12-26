import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/lib/store";
import { ProductGrid } from "./store-ui";

export default function Home() {
  return <>
    <section className="hero"><Image src="/jhilik/hero.png" alt="Crimson embroidered dress and stacked textiles" fill sizes="100vw" preload />
      <div className="hero-copy"><h1>Discover the<br />Beauty of Fabrics</h1><p>Explore Jhilik Collection’s premium fabrics and custom lace collection.</p><div className="actions"><Link className="button" href="/shop/fabrics">Explore Fabrics →</Link><Link className="button outline" href="/shop/lace-trims">Explore Lace →</Link></div></div>
    </section>
    <section className="shell section"><div className="section-heading"><p>Explore Our Collection</p><h2>Shop By Category</h2><span>Find the perfect material for your next creation</span></div>
      <div className="grid">{categories.map((category) => <Link className="card" key={category.slug} href={`/shop/${category.slug}`}><div className="card-image"><Image src={`/jhilik/${category.image}`} alt="" fill sizes="(max-width: 650px) 50vw, 25vw" /></div><div className="card-copy category-copy">{category.icon && <Image src={`/jhilik/${category.icon}`} alt="" width={36} height={36} />}<div><h3>{category.name}</h3><span>Explore →</span></div></div></Link>)}</div>
    </section>
    <section className="shell section"><div className="section-heading"><p>Handpicked for You</p><h2>Featured Products</h2></div><ProductGrid items={products} /></section>
    <section className="shell"><div className="promo"><Image src="/jhilik/lace.png" alt="" fill sizes="100vw" /><div><h2>A Little Detail<br />Makes a Big Difference</h2><p>Explore our premium lace and trims.</p><Link className="button light" href="/shop/lace-trims">Discover Lace Collection →</Link></div></div></section>
    <section className="shell section"><div className="section-heading"><h2>Why Choose Jhilik?</h2></div><div className="grid benefits">{[["◇","Quality Selection","Carefully selected materials"],["↗","Nationwide Delivery","Delivery across Bangladesh"],["▣","Easy Ordering","Shop fabrics by the yard"],["♡","Customer Care","Help choosing the right materials"]].map(([icon,title,description]) => <div key={title}><span aria-hidden="true">{icon}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
  </>;
}
