import WishlistItem from "../components/wishlist/WishlistItem";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../context/WishlistContext";
import { Heart } from "lucide-react";

export default function Wishlist() {
  const { wishlist } = useContext(WishlistContext);

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold mb-12">My Wishlist</h1>
      <p className="text-gray-500 mb-10">{wishlist.length} Items saved</p>

      {wishlist.length === 0 ? (
        <div className="md:col-span-3 border rounded-xl p-10 shadow-sm text-center bg-white">
          <Heart size={64} className="mx-auto text-orange-500 mb-6" />

          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Your Wishlist is Empty
          </h2>

          <p className="text-gray-600 mb-8">
            Looks like you haven&apos;t added anything yet. Start shopping to fill
            your wishlist.
          </p>

          <Link
            to="/products"
            className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {wishlist.map((item) => (
            <WishlistItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
