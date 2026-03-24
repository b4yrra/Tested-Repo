export const ProductCard = () => {
  /**
   * TODO: Students need to implement:
   * 1. Accept product as prop
   * 2. Display product information (image, title, price, category)
   * 3. Add to cart functionality
   * 4. Handle product data properly
   */

  return (
    <div className="product-card">
      <div className="product-image">
        {/* TODO: Add product image */}
        <div
          style={{
            height: "250px",
            background: "#f0f0f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <p>Product Image</p>
        </div>

        <div className="product-actions">
          <button className="action-btn wishlist">♥</button>
          <button className="action-btn quick-view">👁</button>
        </div>
      </div>

      <div className="product-info">
        {/* TODO: Add product category */}
        <span className="product-category">Category</span>

        {/* TODO: Add product title */}
        <h3 className="product-name">Product Title</h3>

        <div className="product-price">
          {/* TODO: Add product price */}
          <span className="current-price">$0.00</span>
        </div>

        {/* TODO: Add to cart functionality */}
        <button className="add-to-cart-btn">Add to Cart</button>
      </div>
    </div>
  );
};
