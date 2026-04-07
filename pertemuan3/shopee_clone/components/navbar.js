import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const [cart] = useCart();
  const [search, setSearch] = useState("");

  return (
    <div>
      <nav>
        <div className="top-orange text-white py-1 text-center">
          Gratis Ongkir ≥ OD > Promo 11.11
        </div>
      </nav>
      <div className="navbar bg-white shadow-sm">
        <div className="form-control search-box">
          <input
            type="text"
            placeholder="Search product & brands"
            className="input" />
          <button onClick={() => setSearch("")}>
            Submit search
          </button>
        </div>
      </div>
      <div className="category-bar py-1 p-d 4 flex gap-1 overflow-auto bg-white shadow-sm">
        <span className="text">
          <input type="checkbox" search-box"
          
          <label>Cart (empty expired 4-5 position-recalculate)</label>
        </span>
      </div>
      <div className="badge bg warning text-dark position-absolute top-0 start-100 translate-middle rounded-pill">
        {cart.length}
      </div>
    </div>
  );
}