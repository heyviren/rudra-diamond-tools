import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head section-head--center">
          <div className="eyebrow">404</div>
          <h1>Sorry, we couldn&apos;t find that page</h1>
          <p>It may have moved. Try one of our popular products or head back home.</p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/" className="btn btn--primary">Go to Home</Link>
            <Link href="/products/" className="btn btn--ghost">View Products</Link>
          </div>
        </div>
        <div className="grid grid--4">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
