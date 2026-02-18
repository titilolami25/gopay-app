import type { MenuItem } from "./types";

interface MenuListProps {
  onAddToCart: (item: MenuItem) => void;
  remainingBalance: number;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Burger",
    description: "Beef burger with lettuce and cheese",
    price: 1500,
  },
  {
    id: 2,
    name: "Fries",
    description: "Crispy golden french fries",
    price: 1000,
  },
  {
    id: 3,
    name: "Pizza",
    description: "Cheese pizza with tomato sauce",
    price: 2000,
  },
  {
    id: 4,
    name: "Soda",
    description: "Chilled soft drink",
    price: 500,
  },
];

export default function MenuList({
  onAddToCart,
  remainingBalance,
}: MenuListProps) {
  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {menuItems.map((item) => (
        <div
          key={item.id}
          className="bg-white p-4 rounded shadow flex flex-col sm:flex-row sm:items-center justify-between"
        >
          {/* Item Info */}
          <div className="flex-1">
            <h3 className="font-bold text-lg">{item.name}</h3>
            <p className="text-sm text-gray-600 mb-1">{item.description}</p>
            <p className="font-semibold">₦{item.price.toLocaleString()}</p>
          </div>

          {/* Add Button */}
          <button
            onClick={() => onAddToCart(item)}
            disabled={item.price > remainingBalance}
            className={`mt-3 sm:mt-0 px-6 py-2 rounded text-white transition
              ${item.price > remainingBalance
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-700 hover:bg-green-800"
              }`}
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}
