import { useState, useEffect } from "react";
import { WishlistContext } from "./WishlistContext";



export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];

    
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addWishlistItem = (product) => {
    setWishlist((prevWishlist) => {
      if (!product || product.id == null) {
        return prevWishlist;
      }

      const exists = prevWishlist.some((item) => item.id === product.id);
      return exists ? prevWishlist : [...prevWishlist, product];
    });
  };

  const removeWishlistItem = (productId) => {
    setWishlist((prevWishlist) =>
      prevWishlist.filter((item) => item.id !== productId)
    );
  };

  const toggleWishlistItem = (product) => {
    setWishlist((prevWishlist) => {
      if (!product || product.id == null) {
        return prevWishlist;
      }

      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }

      return [...prevWishlist, product];
    });
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addWishlistItem,
        removeWishlistItem,
        toggleWishlistItem
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

