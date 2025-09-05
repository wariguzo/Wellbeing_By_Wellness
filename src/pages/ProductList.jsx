// frontend/src/pages/ProductList.jsx
import { useEffect, useState } from "react";
import api from "../lib/axios";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get("/products")
      .then((res) => {
        console.log("✅ Products fetched:", res.data);
        setProducts(res.data);
      })
      .catch((err) => console.error("❌ API error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (!products.length) return <p>No products available.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {products.map((p) => (
        <div key={p._id} className="border rounded-xl p-4 shadow bg-white">
          <img
            src={p.imageUrl}
            alt={p.name}
            className="w-full h-40 object-cover rounded-lg"
          />
          <h2 className="text-lg font-bold mt-2">{p.name}</h2>
          <p className="text-gray-600">{p.description}</p>
          <p className="text-green-600 font-semibold">${p.price}</p>

          <button
            onClick={() => {
              addToCart(p);
              toast.success(`${p.name} added to cart`);
            }}
            className="mt-3 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
