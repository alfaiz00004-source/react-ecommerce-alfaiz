import CommonButton from "../components/common/Button";
//Home.jsx
import { useEffect, useState } from "react";
import {
  getProducts,
  getCategories,
} from "../services/productService";

import ProductGrid from "../components/product/ProductGrid";
import Loader from "../components/common/Loader"
import {Link } from "react-router-dom";



export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(false)


  useEffect(() => {
    const fetchData = async () => {
      try {
        const productRes = await getProducts();
        const categoryRes = await getCategories();

        setProducts(productRes.data.slice(0, 4));
        setCategories(categoryRes.data.slice(0, 3));
      } catch{
        setError(true)
      }finally{
        setLoading(false)
      }
    };

    fetchData();
  }, []);
    if (loading) return <Loader />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <p className="text-red-500 text-xl font-semibold">
          Oops! Something went wrong.
        </p>
        <p className="text-gray-500">{error}</p>
      </div>
    );
  }

  return (
    <main>
      {/* ================= HERO SECTION ================= */}
      <section className="bg-amber-100 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
              <p className="text-sm text-gray-500 tracking-wide">
                New Collection 2026
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Discover Premium Products For Your Lifestyle
              </h1>

              <p className="text-gray-600 max-w-md mx-auto md:mx-0">
                Explore high quality products designed to elevate your everyday experience.
              </p>

              <Link to="/products">
              <CommonButton 
                type="button"
                variant="primary"
                size="md"
              >
                Shop Now
              </CommonButton>
              </Link>
            </div>

            <div className="w-full md:w-1/2"></div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES SECTION ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">
              Shop by Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-xl p-6 text-center hover:shadow-lg transition cursor-pointer"
              >
                <h3 className="font-semibold text-lg capitalize">
                  {category}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">
              Featured Products
            </h2>
          </div>

          <ProductGrid products={products} />
        </div>
        <div className="text-center mt-12">

          <Link to="/products">
  <CommonButton 
    type="button"
    variant="primary"
    size="lg"
  >
    View More Products
  </CommonButton>
  </Link>
</div>

      </section>

      {/* ================= PROMOTIONAL BANNER ================= */}
<section className="py-16 md:py-24 bg-orange-500">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="bg-orange-600 rounded-2xl p-10 md:p-16 text-center text-white shadow-lg">
      <h2 className="text-2xl md:text-4xl font-bold">
        Special Offer Up to 50% Off
      </h2>

      <p className="mt-4 text-orange-100 max-w-2xl mx-auto">
        Limited time deal on selected products. Upgrade your lifestyle
        with premium quality items at unbeatable prices.
      </p>

      <CommonButton
        type="button"
        variant="light"
        size="lg"
        className="mt-8 font-semibold"
      >
        Grab the Deal
      </CommonButton>
    </div>
  </div>
</section>

{/* ================= NEWSLETTER SECTION ================= */}
<section className="py-16 md:py-24 bg-gray-50">
  <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 className="text-2xl md:text-3xl font-bold">
      Subscribe to Our Newsletter
    </h2>

    <p className="text-gray-600 mt-4">
      Get updates on new arrivals and exclusive discounts
    </p>

    <form className="mt-8">
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          placeholder="Enter your email address"
          required
          className="flex-1 px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        <CommonButton
          type="submit"
          variant="primary"
          size="md"
        >
          Subscribe
        </CommonButton>
      </div>
    </form>
  </div>
</section>

    </main>
  );
}



