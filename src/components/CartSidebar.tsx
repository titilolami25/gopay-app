import type { CartItem, MenuItem } from "./types";

interface CartSidebarProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onIncrease: (item: MenuItem) => void;
  onDecrease: (index: number) => void;
  onClear: () => void;
  onCheckout: () => void;
  remainingBalance: number;
}

export default function CartSidebar({
  cart,
  isOpen,
  onClose,
  onIncrease,
  onDecrease,
  onClear,
  onCheckout,
  remainingBalance,
}: CartSidebarProps) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
    >
      <div className="p-4 flex justify-between items-center border-b">
        <h2 className="text-lg font-bold">Your Cart</h2>
        <button onClick={onClose} className="text-xl">×</button>
      </div>

      <div className="p-4 overflow-y-auto">
        {cart.length === 0 ? (
          <p className="text-gray-500">Cart is empty</p>
        ) : (
          <>
            {/* Subtotal */}
            <p className="font-bold mb-2">
              Cart Subtotal: ₦{total.toLocaleString()}
            </p>
            <p className="text-gray-600 mb-4">
              Remaining Limit: ₦{remainingBalance.toLocaleString()}
            </p>

            {/* Cart items */}
            {cart.map((item, index) => (
              <div key={index} className="mb-4">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500">₦{item.price.toLocaleString()}</p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => onDecrease(index)}
                    className="px-2 border rounded"
                  >
                    −
                  </button>

                  <span className="font-bold">{item.quantity}</span>

                  <button
                    onClick={() => onIncrease(item)}
                    disabled={item.price > remainingBalance}
                    className={`px-2 border rounded ${
                      item.price > remainingBalance ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {cart.length > 0 && (
        <div className="p-4 border-t">
          <button
            onClick={onClear}
            className="w-full bg-gray-200 py-2 rounded mb-3 hover:bg-gray-300"
          >
            Clear Cart
          </button>

          <button
            onClick={onCheckout}
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
