import Link from "next/link";
import { query } from "@/app/api/lib/db";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({ params }) {
  const products = await query("SELECT * FROM products WHERE id = ?", [
    params.id,
  ]);

  const product = products[0];

  if (!product) {
    notFound();
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <Link href="/product" className="text-decoration-none">
          {"<"} Back to products
        </Link>
      </div>

      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h1 className="mb-3">{product.name}</h1>
          <p className="text-muted">{product.description}</p>
          <div className="fw-bold fs-4 mb-2">
            Rp {Number(product.price).toLocaleString("id-ID")}
          </div>
          <div className="mb-4">Stock: {product.stock}</div>
          <button type="button" className="btn btn-primary" disabled>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
