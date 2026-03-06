import ProductGrid from "../product/ProductGrid";

function SearchResults({ products, hasSearched }) {
  if (!hasSearched) {
    return null;
  }

  if (!products || products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <p className="text-gray-600 text-lg">No products found.</p>
        <p className="text-sm text-gray-500 mt-2">
          Try searching with a different keyword.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <p className="text-sm text-gray-500 mb-4">
        {products.length} result{products.length > 1 ? "s" : ""} found
      </p>
      <ProductGrid products={products} />
    </div>
  );
}

export default SearchResults;
