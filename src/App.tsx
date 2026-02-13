import { useState, useEffect } from "react";
import MenuList from "./components/MenuList";
import CartSidebar from "./components/CartSidebar";
import type { MenuItem, CartItem } from "./components/types";


export default function App() {
  const Limit = 5000; // Company-defined limit

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  // Load cart from localStorage //
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  // Save cart to localStorage whenever it changes //
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const remainingBalance = Limit - totalPrice;

  // Sync balance to server (Not compul.) //
  useEffect(() => {
    fetch("/api/updateBalance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ remainingBalance }),
    }).catch(err => console.error("Failed to update balance:", err));
  }, [remainingBalance]);

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleAddToCart = (item: MenuItem) => {
    if (item.price > remainingBalance) return; // prevent overspending //

    setCart(prev => {
      const existing = prev.find(i => i.name === item.name);
      if (existing) {
        return prev.map(i =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  const handleDecrease = (index: number) => {
    setCart(prev => {
      const item = prev[index];
      if (item.quantity === 1) return prev.filter((_, i) => i !== index);
      return prev.map((i, idx) =>
        idx === index ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  
  const handleClearCart = () => {
    setCart([]);
    fetch("/api/resetCart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ remainingBalance: Limit, cart: [] }),
    }).catch(err => console.error("Failed to reset cart:", err));
  };

  const handleConfirmOrder = () => {
    setCart([]);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);

    fetch("/api/resetCart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ remainingBalance: Limit, cart: [] }),
    }).catch(err => console.error("Server reset failed:", err));

    showToastMessage("Order placed successfully 🎉");
  };

  return (
    
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-green-900">GoPay Kito Food</h1>
        <p className="text-green-700 font-semibold">
          Remaining Limit: ₦{remainingBalance.toLocaleString()}
        </p>
      </header>

     
      <MenuList
        onAddToCart={handleAddToCart}
        remainingBalance={remainingBalance}
      />

    
      <CartSidebar
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onIncrease={handleAddToCart}
        onDecrease={handleDecrease}
        onClear={handleClearCart}
        onCheckout={() => setIsCheckoutOpen(true)}
        remainingBalance={remainingBalance}
      /> 
      
      {isCheckoutOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300">
          <div className="bg-white p-6 rounded-lg w-96 transform transition-transform duration-300 ease-in-out scale-95 animate-slideIn">
            <h2 className="text-xl font-bold mb-4">Confirm Your Order</h2>

            <p className="mb-2">
              Total Order: <strong>₦{totalPrice.toLocaleString()}</strong>
            </p>
            <p className="mb-4 text-gray-700">
              Remaining Limit:{" "}
              <strong>₦{(remainingBalance).toLocaleString()}</strong>
            </p>

            <div className="flex justify-between">
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmOrder}
                className="px-4 py-2 bg-green-900 text-white rounded hover:bg-green-800"
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="fixed bottom-4 right-4 bg-green-800 text-white px-4 py-2 rounded shadow-lg transition-transform transform animate-slideInUp">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
