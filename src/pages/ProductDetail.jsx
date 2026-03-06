import CommonButton from "../components/common/Button";
import { Heart, ShoppingCart } from "lucide-react";
import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { getProductById } from "../services/productService.js";
import Loader from "../components/common/Loader";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const { wishlist, toggleWishlistItem } = useContext(WishlistContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await getProductById(id);
        setProduct(response.data);
      } catch {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return <p className="text-center py-20 text-red-500">{error}</p>;
  }

  const isWishlisted = product
    ? wishlist.some((item) => item.id === product.id)
    : false;

  return (
    <main className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="relative bg-gray-100 h-96 rounded-xl flex items-center justify-center">
            <CommonButton
              onClick={() => toggleWishlistItem(product)}
              className={`absolute top-4 right-4 p-2 rounded-full shadow transition
                ${isWishlisted
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-500 hover:bg-red-50 hover:text-red-500"}`}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={isWishlisted}
              type="button"
            >
              <Heart size={20} className={isWishlisted ? "fill-current" : ""} />
            </CommonButton>

            <img
              src={product.image}
              alt={product.title}
              className="h-72 object-contain"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">{product.title}</h2>

            <p className="text-gray-600">{product.description}</p>

            <p className="text-xl font-semibold">${product.price}</p>

            <CommonButton
              onClick={() => addToCart(product)}
              className="flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </CommonButton>
          </div>
        </div>
      </div>
    </main>
  );
}
