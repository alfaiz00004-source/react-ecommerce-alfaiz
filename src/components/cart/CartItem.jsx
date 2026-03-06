import CommonButton from "../common/Button";
// components/cart/CartItem.jsx
import { Plus, Minus, Trash2 } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
export default function CartItem({ item }) {
const { plusQuantity,minusQuantity,removeCart} = useContext(CartContext);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 border p-4 rounded-xl shadow-sm ">

      {/* Left Section */}
      <div className="flex items-center gap-4 w-full md:w-auto">
        
        {/* Image */}
        <div className="bg-gray-100 w-24 h-24 rounded-lg flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="h-full object-contain"
          />
        </div>

        {/* Info */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-gray-600">${item.price*item.quantity}</p>
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Quantity Controls (static for now) */}
        <div className="flex items-center border rounded-lg overflow-hidden">
          <CommonButton onClick={() => {
            minusQuantity(item)
          }} id={item.id} className="px-3 py-2 hover:bg-gray-100 transition">
            <Minus size={16} />
          </CommonButton>

          <span className="px-4">{item.quantity}</span>

          <CommonButton onClick={() => {
           plusQuantity(item)
          }} id={item.id} className="px-3 py-2 hover:bg-gray-100 transition">
            <Plus size={16} />
          </CommonButton>
        </div>

        {/* Remove Button */}
        <CommonButton onClick={() => {
          removeCart(item)
        }}
          className="flex items-center gap-1 text-red-500 hover:text-red-600 transition"
        >
          <Trash2 size={18} />
          <span className="hidden sm:inline">Remove</span>
        </CommonButton>

      </div>
    </div>
  );
}

