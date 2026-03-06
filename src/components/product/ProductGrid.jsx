// components/product/ProductGrid.jsx
import ProductCard from "./ProductCard";

export default function ProductGrid({products}) {




  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
     {products.map((product) => (
      <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}