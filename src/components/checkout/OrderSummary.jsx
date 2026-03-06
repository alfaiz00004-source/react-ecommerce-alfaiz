import { useContext } from "react";
import { ShieldCheck } from "lucide-react";
import CommonButton from "../common/Button";
import { CartContext } from "../../context/CartContext";

function OrderSummary({
  items,
  method,
  subtotal,
  shipping,
  tax,
  handlingFee,
  total,
}) {
  const { handleOrder } = useContext(CartContext);

  const placeOrder = () => {
    handleOrder({
      method,
      subtotal,
      shipping,
      tax,
      handlingFee: method === "cod" ? handlingFee : 0,
      total,
    });
  };

  return (
    <div className="w-full border rounded-xl p-6 shadow-sm h-fit">
      <h2 className="text-xl md:text-2xl font-semibold mb-6">Order Summary</h2>

      {/* Product List */}
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.title}
                className="w-10 h-10 rounded object-contain bg-gray-50 p-1"
              />
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-gray-500">Qty: {item.quantity}</p>
              </div>
            </div>
            <p>${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t my-4"></div>

      {/* Price Breakdown */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span>${shipping.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        {method === "cod" && (
          <div className="flex justify-between">
            <span>Handling Fee</span>
            <span>${handlingFee.toFixed(2)}</span>
          </div>
        )}
      </div>

      {/* Total */}
      <div className="border-t my-4"></div>

      <div className="flex justify-between font-semibold text-lg">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <CommonButton
        onClick={placeOrder}
        className="w-full py-3 bg-orange-500 text-white rounded-lg font-medium mt-6 hover:bg-orange-600 transition"
      >
        Place Order
      </CommonButton>

      <p className="text-xs text-gray-500 mt-3 text-center flex items-center justify-center gap-1">
        <ShieldCheck size={14} />
        <span>Secure Payment</span>
      </p>
    </div>
  );
}

export default OrderSummary;
