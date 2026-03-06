import CommonButton from "../common/Button";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { toggleWishlistItem, wishlist } = useContext(WishlistContext);

  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className="bg-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition relative">
      <CommonButton
        onClick={() => toggleWishlistItem(product)}
        className={`absolute top-3 right-3 p-2 rounded-full shadow hover:scale-110 transition
          ${isWishlisted
            ? "bg-red-500 text-white"
            : "bg-white text-gray-500 hover:bg-red-50 hover:text-red-500"}`}
        type="button"
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={isWishlisted}
      >
        <Heart size={18} className={isWishlisted ? "fill-current" : ""} />
      </CommonButton>

      <Link to={`/products/${product.id}`}>
        <div className="h-56 bg-white p-4 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-full object-contain"
          />
        </div>
      </Link>

      <div className="p-6 text-center space-y-2">
        <Link to={`/products/${product.id}`}>
          <h3 className="text-lg font-semibold line-clamp-1 hover:text-orange-500 transition">
            {product.title}
          </h3>
        </Link>

        <div className="flex justify-center items-center gap-1 text-yellow-500">
          <Star size={16} fill="currentColor" />
          <span className="text-sm text-gray-600">{product.rating?.rate}</span>
        </div>

        <p className="font-bold text-gray-800">${product.price}</p>

        <CommonButton
          onClick={() => addToCart(product)}
          type="button"
          className="mt-2 w-full flex items-center justify-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </CommonButton>
      </div>
    </div>
  );
}
