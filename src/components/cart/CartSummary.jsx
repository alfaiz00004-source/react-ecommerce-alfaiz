// components/cart/CartSummary.jsx
import { Link } from "react-router-dom";
import CommonButton from "../common/Button";

export default function CartSummary({ subtotal, shipping, total }) {
  return (
    <div className="border rounded-xl p-6 shadow-sm h-fit space-y-6">

      <h3 className="text-xl font-semibold">
        Order Summary
      </h3>

      <div className="flex justify-between text-gray-600">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="flex justify-between text-gray-600">
        <span>Shipping</span>
        <span>${shipping.toFixed(2)}</span>
      </div>

      <div className="border-t pt-4 flex justify-between font-semibold text-lg">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <Link to="/checkout">
      <CommonButton
      className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition">
        Proceed to Checkout
      </CommonButton>
      </Link>

    </div>
  );
}


