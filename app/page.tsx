// app/page.tsx
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function HomePage() {
  const featuredProduct = products[0];

  return (
    <main className="container home-page" id="main">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">Good things, well made</p>
          <h1 className="hero-title">
            Everyday gear.
            <br />
            <span>Ready for more.</span>
          </h1>
          <p className="hero-sub">
            Thoughtful essentials for wherever the day takes you. Made to move,
            made to last, and always ready for what is next.
          </p>
          <a className="hero-cta" href="#catalog">
            Explore the collection <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit">
            <div className="hero-product" style={{ background: featuredProduct.accent }}>
              <span>{featuredProduct.emoji}</span>
            </div>
            <span className="hero-sticker">SHIPYARD<br />SELECTS</span>
          </div>
        </div>
      </header>

      <section className="collection" id="catalog" aria-labelledby="catalog-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">The Shipyard edit</p>
            <h2 className="section-title" id="catalog-title">Find your next favorite.</h2>
          </div>
          <span className="section-count">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </span>
        </div>

        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
