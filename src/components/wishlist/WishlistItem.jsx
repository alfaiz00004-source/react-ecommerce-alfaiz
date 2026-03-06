import CommonButton from "../common/Button";
import { Star, ShoppingCart, Trash2 } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import { Link } from "react-router-dom";

export default function WishlistItem({ item }) {
  const { addToCart } = useContext(CartContext);
  const { removeWishlistItem } = useContext(WishlistContext);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row gap-6 hover:shadow-lg transition duration-300">

      {/* Image */}
      <Link
        to={`/products/${item.id}`}
        className="flex items-center justify-center bg-gray-100 rounded-xl w-full md:w-32 h-40 md:h-32 p-4"
      >
        <img
          src={item.image}
          alt={item.title}
          className="h-full object-contain"
        />
      </Link>

      {/* Info Section */}
      <div className="flex-1 space-y-2 text-center md:text-left">

        {/* Title */}
        <Link to={`/products/${item.id}`}>
          <h3 className="text-lg font-semibold hover:text-orange-500 transition line-clamp-1">
            {item.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center justify-center md:justify-start gap-1 text-yellow-500">
          <Star size={16} fill="currentColor" />
          <span className="text-sm text-gray-600">
            {item.rating?.rate} ({item.rating?.count})
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-2">
          {item.description}
        </p>

        {/* Price */}
        <p className="text-xl font-bold text-gray-900 mt-2">
          ${item.price}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 w-full md:w-44 justify-center">

        {/* Add to Cart */}
        <CommonButton
          onClick={() => addToCart(item)}
          className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </CommonButton>

        {/* Remove */}
        <CommonButton
          onClick={() => removeWishlistItem(item.id)}
          className="flex items-center justify-center gap-2 border border-gray-300 hover:bg-red-50 text-red-600 px-4 py-2 rounded-lg transition"
        >
          <Trash2 size={18} />
          Remove
        </CommonButton>
      </div>
    </div>
  );
}

