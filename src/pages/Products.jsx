import { useEffect, useMemo, useRef, useState } from "react";
import ProductGrid from "../components/product/ProductGrid";
import Loader from "../components/common/Loader";
import { getProducts, getCategories } from "../services/productService";
import ProductFilter from "../components/product/ProductFilter";

export default function Products() {
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSort, setSelectedSort] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productRes = await getProducts();
        const categoryRes = await getCategories();

        setAllProducts(productRes.data);
        setCategories(categoryRes.data);
      } catch (err) {
        setError(err?.message || "failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    setVisibleCount(8);
  }, [selectedCategory, selectedSort]);

  const filteredProducts = useMemo(
    () =>
      allProducts.filter((item) =>
        selectedCategory ? item.category === selectedCategory : true
      ),
    [allProducts, selectedCategory]
  );

  const sortedProducts = useMemo(() => {
    const products = [...filteredProducts];

    if (selectedSort === "lowToHigh") {
      products.sort((a, b) => a.price - b.price);
    }

    if (selectedSort === "highToLow") {
      products.sort((a, b) => b.price - a.price);
    }

    return products;
  }, [filteredProducts, selectedSort]);

  useEffect(() => {
    if (loading) return;
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) =>
            prev < sortedProducts.length ? prev + 4 : prev
          );
        }
      },
      { threshold: 0 }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [loading, sortedProducts.length]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <p className="text-red-500 text-xl font-semibold">Oops! Something went wrong.</p>
        <p className="text-gray-500">{error}</p>
      </div>
    );
  }

  const visibleProducts = sortedProducts.slice(0, visibleCount);

  return (
    <main className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-12">All Products</h2>

        <ProductFilter
          categories={categories}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSelectedSort}
        />

        <ProductGrid products={visibleProducts} />

        <div ref={containerRef} />
      </div>
    </main>
  );
}
