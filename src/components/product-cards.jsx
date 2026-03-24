import { useState } from "react";

export const ProductCard = ({ product, addToCart }) => {
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.title}
          style={{
            height: "250px",
            width: "100%",
            objectFit: "contain",
            padding: "1rem",
          }}
        />
        <div className="product-actions">
          <button className="action-btn wishlist">♥</button>
          <button className="action-btn quick-view">👁</button>
        </div>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">
          {product.title.length > 50
            ? product.title.substring(0, 50) + "..."
            : product.title}
        </h3>
        <div className="product-price">
          <span className="current-price">${product.price.toFixed(2)}</span>
        </div>
        <button
          className="add-to-cart-btn"
          onClick={handleAddToCart}
          style={{ background: added ? "#22c55e" : "" }}
        >
          {added ? "✓ Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};
