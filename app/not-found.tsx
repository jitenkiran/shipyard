// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container" id="main">
      <div className="notfound">
        <p className="eyebrow">A wrong turn</p>
        <h1 className="notfound-title">Product not found</h1>
        <p className="notfound-sub">We could not find that item.</p>
        <Link href="/#catalog" className="back-link">
          <span aria-hidden="true">←</span> Back to catalog
        </Link>
      </div>
    </main>
  );
}