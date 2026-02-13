import type { MenuItem } from "./types";

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
  disabled?: boolean;
}

export default function MenuCard({ item, onAddToCart, disabled }: MenuCardProps) {
  return (
    <div className="border rounded-lg shadow-md p-4 bg-white">
      <h3 className="font-bold text-lg">{item.name}</h3>

      <p className="text-gray-600 text-sm my-2">{item.description}</p>

      <div className="flex justify-between items-center mt-4">
        
        <span className="font-semibold">₦{item.price}</span>

        <button
          disabled={disabled}  // item.price & remaining 
          onClick={() => onAddToCart(item)}
           className={`mt-3 w-1/2 py-2 rounded text-white mx-auto block transition
            ${disabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
            }`}
        >
          Add
        </button>
      </div>
    </div>
  );
}
