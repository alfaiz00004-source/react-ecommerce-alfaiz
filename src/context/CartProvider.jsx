import { useState, useEffect } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [order, setOrder] = useState(() => {
    const savedOrder = localStorage.getItem("order");
    return savedOrder ? JSON.parse(savedOrder) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("order", JSON.stringify(order));
  }, [order]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const plusQuantity = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (!existingItem) {
        return [...prevCart, { ...product, quantity: 1 }];
      }

      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    });
  };

  const minusQuantity = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (!existingItem) return prevCart;

      if (existingItem.quantity === 1) {
        return prevCart.filter((item) => item.id !== product.id);
      }

      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const removeCart = (product) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== product.id));
  };

  const handleOrder = (summary = {}) => {
    if (cart.length === 0) return;

    const subtotal =
      summary.subtotal ?? cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = summary.shipping ?? (cart.length > 0 ? 20 : 0);
    const tax = summary.tax ?? (cart.length > 0 ? 20 : 0);
    const method = summary.method ?? "card";
    const handlingFee = summary.handlingFee ?? (method === "cod" ? 10 : 0);
    const total = summary.total ?? subtotal + shipping + tax + handlingFee;

    const newOrder = {
      id: Date.now(),
      items: cart.map((item) => ({ ...item })),
      orderedAt: new Date().toISOString(),
      method,
      subtotal,
      shipping,
      tax,
      handlingFee,
      total,
    };

    setOrder((prev) => [...prev, newOrder]);
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, plusQuantity, minusQuantity, removeCart, handleOrder, order }}
    >
      {children}
    </CartContext.Provider>
  );
};
