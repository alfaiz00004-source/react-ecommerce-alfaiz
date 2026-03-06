// pages/Cart.jsx
import CartItem from "../components/cart/CartItem";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import CartSummary from "../components/cart/CartSummary";



export default function Cart() {
  const { cart } = useContext(CartContext);
  const items = cart;

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = items.length > 0 ? 20 : 0;
  const total = subtotal + shipping;

  return (
    <main className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-2xl md:text-3xl font-bold mb-12 ">
          Shopping Cart
        </h2>
        <p className="text-gray-500 mb-10">
  {items.length} Items saved
</p>

        {items.length === 0 ? (
          // ✅ Empty Cart UI
         <div className="md:col-span-3 border rounded-xl p-10 shadow-sm text-center bg-white">

  <ShoppingCart 
    size={64} 
    className="mx-auto text-orange-500 mb-6"
  />

  <h2 className="text-2xl md:text-3xl font-bold mb-4">
    Your Cart is Empty
  </h2>

  <p className="text-gray-600 mb-8">
    Looks like you have not added anything yet.
    Start shopping to fill your cart.
  </p>

  <Link
    to="/products"
    className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition"
  >
    Continue Shopping
  </Link>

</div>

        ) : (
          // ✅ Normal Cart Layout
          <div className="grid md:grid-cols-3 gap-10">

            <div className="md:col-span-2 space-y-6 ">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <CartSummary 
  subtotal={subtotal} 
  shipping={shipping} 
  total={total} 
/>

            </div>

        )}

      </div>
    </main>
  );
}

