import { useState } from "react";

export const useCart = () => {
  const [cartProducts, setCartProducts] = useState([]);

  const addToCart = (product) => {
    setCartProducts((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartProducts((prev) =>
      prev.filter((item) => item.product.id !== productId),
    );
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartProducts((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item,
      ),
    );
  };

  const cartItems = cartProducts.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = cartProducts.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return {
    cartProducts,
    cartItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
  };
};
