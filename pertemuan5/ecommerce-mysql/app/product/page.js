import Link from "next/link";
import { query } from "@/app/api/lib/db";

export default async function ProductPage() {
  const products = await query("SELECT * FROM products ORDER BY id DESC");

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">Products</h1>
          <p className="text-muted mb-0">Browse the available items in the store.</p>
        </div>
        <Link href="/cart" className="btn btn-outline-primary">
          View Cart
        </Link>
      </div>

      <div className="row g-4">
        {products.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-warning mb-0">No products found.</div>
          </div>
        ) : (
          products.map((product) => (
            <div className="col-12 col-md-6 col-lg-4" key={product.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text text-muted">{product.description}</p>
                  <div className="mt-auto">
                    <div className="fw-bold mb-2">
                      Rp {Number(product.price).toLocaleString("id-ID")}
                    </div>
                    <div className="small text-muted mb-3">Stock: {product.stock}</div>
                    <button type="button" className="btn btn-primary w-100" disabled>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
