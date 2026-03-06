import SearchBar from "../components/search/SearchBar";
import SearchResults from "../components/search/SearchResults";
import { useState, useEffect } from "react";
import Loader from "../components/common/Loader";
import { getProducts } from "../services/productService";

function Search() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchedProduct, setSeaechedProduct] = useState("");
  

  useEffect(() => {
    const query = searchedProduct.trim().toLowerCase();
    

    if (!query) {
      setProducts([]);
      setError(false);
      setLoading(false);
      return;
    }
    
    const timeout = setTimeout(async() => {
      
    
    
      try {
        setLoading(true);
        setError(false);

        const res = await getProducts();
        const filtered = res.data.filter((item) =>
          item.title.toLowerCase().includes(query)
        );
        setProducts(filtered)
        
        
        
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    
    }, 300);

    
    return() => clearTimeout(timeout);
  }, [searchedProduct]);

  const handleSearch = (value) => {
    setSeaechedProduct(value);
    

  };

  

  return (
    <main>
      <SearchBar value={searchedProduct} onSearch={handleSearch} />

      <section>
        {loading && <Loader />}

        {error && (
          <div>
            <p>Oops! Something went wrong.</p>
          </div>
        )}

        {!loading && !error && (
          <SearchResults
            products={products}
            
            hasSearched={searchedProduct.trim().length > 0}
          />
        )}
      </section>
    </main>
  );
}

export default Search;
