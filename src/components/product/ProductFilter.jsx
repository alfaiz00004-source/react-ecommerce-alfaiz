// components/product/ProductFilter.jsx
export default function ProductFilter({categories,onCategoryChange,onSortChange}) {

  
  return (
    <div className="flex flex-col sm:flex-row gap-2 sm:items-center  py-6">

      {/* Category Dropdown */}
      <select 
      onChange={(e) => onCategoryChange(e.target.value)}
        name="category"
        className="w-full sm:w-64 border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition"
      >
        <option value="">Select Category</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      {/* Sort Dropdown */}
      <select 
      onChange={(e) => onSortChange(e.target.value)}
        name="sort"
        className="w-full sm:w-64 border border-gray-300 rounded-lg px-4 py-2 text-sm sm:text-base bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition"
      >
        <option value="">Sort By</option>
        <option value="lowToHigh">Price: Low to High</option>
        <option value="highToLow">Price: High to Low</option>
        
        
      </select>

    </div>
  );
}