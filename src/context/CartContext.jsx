import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) setCart(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p._id === product._id);

      if (exists) {
        const updated = prev.map((p) =>
          p._id === product._id ? { ...p, quantity: p.quantity + 1 } : p
        );
        toast.success(`Increased ${product.name} quantity 🛒`, {
          id: `cart-${product._id}`,
        });
        return updated;
      }

      const updated = [
        ...prev,
        { ...product, price: Number(product.price), quantity: 1 },
      ];
      toast.success(`${product.name} added to cart 🛒`, {
        id: `cart-${product._id}`,
      });
      return updated;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const updated = prev.filter((p) => p._id !== id);
      toast.success("Item removed from cart", { id: `remove-${id}` });
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    toast.success("Cart cleared", { id: "clear-cart" });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((p) => (p._id === id ? { ...p, quantity } : p))
    );
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
