// frontend/src/pages/Checkout.jsx
import api from "../lib/axios";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart } = useCart();

  const handleCheckout = async () => {
    try {
      const { data } = await api.post("/checkout/create-session", {
        items: cart.map((item) => ({
          productId: item._id,
          quantity: item.quantity || 1,
        })),
      });

      if (data.url) {
        window.location.href = data.url; // ✅ redirect to Stripe
      }
    } catch (err) {
      console.error("Checkout error:", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <button
        onClick={handleCheckout}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Pay with Stripe
      </button>
    </div>
  );
}
