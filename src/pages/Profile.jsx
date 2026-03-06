import { useContext } from "react";
import CommonButton from "../components/common/Button";
import { AuthContext } from "../context/AuthContext";
import {CartContext} from "../context/CartContext";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const {order} = useContext(CartContext);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Profile Information
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Manage your personal account details
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <p className="text-sm text-gray-500">Full Name</p>
          <h3 className="text-lg font-semibold mt-1">{user?.name || "Alfaiz Ansari"}</h3>
        </div>

        <div>
          <p className="text-sm text-gray-500">Email</p>
          <h3 className="text-lg font-semibold mt-1">{user?.email || "alfaiz@gmail.com"}</h3>
        </div>

        <div>
          <p className="text-sm text-gray-500">Phone</p>
          <h3 className="text-lg font-semibold mt-1">+91 9876543210</h3>
        </div>

        <div className="flex items-end">
          <CommonButton className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition">
            Edit Profile
          </CommonButton>
        </div>
      </div>

      <div>
  <h2 className="text-xl font-semibold mb-6">Recent Orders</h2>

  {order.length === 0 ? (
    <p className="text-gray-500 text-sm">No recent orders found.</p>
  ) : (
    <div className="space-y-4">
      {order.slice(-3).reverse().map((singleOrder) => {
        const total = singleOrder.items.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0
        );

        return (
          <div
            key={singleOrder.id}
            className="bg-white border rounded-xl p-5 flex justify-between items-center hover:shadow-md transition"
          >
            <div>
              <h4 className="font-medium">
                Order #{singleOrder.id}
              </h4>
              <p className="text-sm text-gray-500 mt-1">
                {new Date(singleOrder.orderedAt).toDateString()} - Rs {total}
              </p>
            </div>

            <span className="text-sm font-medium text-yellow-600">
              Processing
            </span>
          </div>
        );
      })}
    </div>
  )}
</div>
    </div>
  );
}
