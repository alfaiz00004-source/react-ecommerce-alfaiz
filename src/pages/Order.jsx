import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Package } from "lucide-react";
import CommonButton from "../components/common/Button";

export default function Order() {
  const { order } = useContext(CartContext);
  const [openOrderId, setOpenOrderId] = useState(null);

  const formatAmount = (value) => Number(value || 0).toFixed(2);

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold mb-12">My Orders</h1>

      <p className="text-gray-500 mb-10">{order.length} Orders</p>

      {order.length === 0 ? (
        <div className="md:col-span-3 border rounded-xl p-10 shadow-sm text-center bg-white">
          <Package size={64} className="mx-auto text-orange-500 mb-6" />

          <h2 className="text-2xl md:text-3xl font-bold mb-4">No Orders Yet</h2>

          <p className="text-gray-600 mb-8">
            You haven't placed any orders yet.
            Start shopping to place your order.
          </p>

          <Link
            to="/products"
            className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {order.map((singleOrder) => {
            const itemSubtotal = singleOrder.items.reduce(
              (acc, item) => acc + item.price * item.quantity,
              0
            );

            const subtotal = singleOrder.subtotal ?? itemSubtotal;
            const shipping = singleOrder.shipping ?? 0;
            const tax = singleOrder.tax ?? 0;
            const handlingFee = singleOrder.handlingFee ?? 0;
            const total =
              singleOrder.total ?? subtotal + shipping + tax + handlingFee;

            return (
              <div
                key={singleOrder.id}
                className="bg-white border rounded-xl p-6 hover:shadow-md transition"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                  <div>
                    <h3 className="font-semibold text-lg">Order #{singleOrder.id}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Placed on {new Date(singleOrder.orderedAt).toDateString()}
                    </p>
                    <p className="text-sm text-gray-500">Total: Rs {formatAmount(total)}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-yellow-600 font-medium text-sm">Processing</span>

                    <CommonButton
                      onClick={() =>
                        setOpenOrderId(
                          openOrderId === singleOrder.id ? null : singleOrder.id
                        )
                      }
                      className="border border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-4 py-2 rounded-lg text-sm transition"
                    >
                      {openOrderId === singleOrder.id ? "Hide Details" : "View Details"}
                    </CommonButton>
                  </div>
                </div>

                {openOrderId === singleOrder.id && (
                  <div className="mt-6 border-t pt-4 space-y-3">
                    {singleOrder.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>
                          {item.title} x {item.quantity}
                        </span>
                        <span>Rs {formatAmount(item.price * item.quantity)}</span>
                      </div>
                    ))}

                    <div className="border-t pt-3 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>Rs {formatAmount(subtotal)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>Rs {formatAmount(shipping)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span>Rs {formatAmount(tax)}</span>
                      </div>

                      {singleOrder.method === "cod" && handlingFee > 0 && (
                        <div className="flex justify-between">
                          <span>Handling Fee</span>
                          <span>Rs {formatAmount(handlingFee)}</span>
                        </div>
                      )}

                      <div className="border-t pt-2 mt-1 flex justify-between font-semibold">
                        <span>Total</span>
                        <span>Rs {formatAmount(total)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {order.length > 0 && (
        <div className="rounded-xl p-10 text-center">
          <Link
            to="/products"
            className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition"
          >
            Continue Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
