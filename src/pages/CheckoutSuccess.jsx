// frontend/src/pages/CheckoutSuccess.jsx
import { Link } from "react-router-dom";

export default function CheckoutSuccess() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h2 className="text-3xl font-bold text-green-600 mb-4">
        ✅ Payment Successful!
      </h2>
      <p className="text-gray-700 mb-6">
        Thank you for your purchase. Your order has been placed.
      </p>
      <Link to="/products" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
        Continue Shopping
      </Link>
    </div>
  );
}
