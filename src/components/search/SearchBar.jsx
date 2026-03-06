import CommonButton from "../common/Button";
function SearchBar({ onSearch, value }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          value={value}
          onChange={(e) => onSearch(e.target.value)}
          type="text"
          placeholder="Search products..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
        />
        <CommonButton
          type="button"
          className="rounded-lg bg-orange-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-orange-600"
        >
          Search
        </CommonButton>
      </div>
    </div>
  );
}

export default SearchBar;


