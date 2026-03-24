import { useState, useEffect } from "react";

const useCart = () => {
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

// ============================================================
// 🃏 COMPONENT: ProductCard
// ============================================================
const ProductCard = ({ product, addToCart }) => {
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

        <div className="product-location">
          <span>📍</span>
          <span className="location-text">Ulaanbaatar, Mongolia</span>
        </div>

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

// ============================================================
// 🧭 COMPONENT: Header (Cart Sidebar багтсан)
// ============================================================
const Header = ({
  cartProducts,
  cartItems,
  totalPrice,
  updateQuantity,
  removeFromCart,
}) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header className="shop-header">
        <div className="header-container">
          <div className="logo">
            <h1>ShopName</h1>
          </div>

          <nav className="nav">
            <ul className="nav-list">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/products">Products</a>
              </li>
              <li>
                <a href="/categories">Categories</a>
              </li>
              <li>
                <a href="/sale">Sale</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <button className="icon-btn">
              <span className="icon">🔍</span>
            </button>
            <button className="icon-btn">
              <span className="icon">👤</span>
            </button>
            <button
              className="icon-btn cart-btn"
              onClick={() => setIsCartOpen(true)}
            >
              <span className="icon">🛒</span>
              {cartItems > 0 && <span className="cart-badge">{cartItems}</span>}
            </button>
          </div>
        </div>
      </header>

      <div className={`cart-canvas ${isCartOpen ? "cart-open" : ""}`}>
        <div
          className="cart-overlay"
          onClick={() => setIsCartOpen(false)}
        ></div>
        <div className="cart-sidebar">
          <div className="cart-header">
            <h2>Shopping Cart ({cartItems})</h2>
            <button className="close-cart" onClick={() => setIsCartOpen(false)}>
              ×
            </button>
          </div>

          <div className="cart-content">
            {cartProducts.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              <>
                <div className="cart-items">
                  {cartProducts.map(({ product, quantity }) => (
                    <div key={product.id} className="cart-item">
                      <div className="item-info">
                        <h4>
                          {product.title.length > 40
                            ? product.title.substring(0, 40) + "..."
                            : product.title}
                        </h4>
                        <p>${product.price.toFixed(2)}</p>
                      </div>

                      <div className="item-controls">
                        <div className="quantity-controls">
                          <button
                            className="quantity-btn"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                          >
                            −
                          </button>
                          <span className="quantity-display">{quantity}</span>
                          <button
                            className="quantity-btn"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <div className="item-actions">
                          <div className="item-total">
                            ${(product.price * quantity).toFixed(2)}
                          </div>
                          <button
                            className="remove-btn"
                            title="Remove item"
                            onClick={() => removeFromCart(product.id)}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <div className="total-row">
                    <span>Subtotal:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="total-row">
                    <span>Shipping:</span>
                    <span>$5.00</span>
                  </div>
                  <div className="total-row grand-total">
                    <span>Total:</span>
                    <span>${(totalPrice + 5).toFixed(2)}</span>
                  </div>
                </div>

                <div className="cart-actions">
                  <button className="view-cart-btn">View Cart</button>
                  <button className="checkout-btn">Checkout</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

// ============================================================
// 🏠 COMPONENT: App (Main)
// ============================================================
function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const {
    cartProducts,
    cartItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
  } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://fakestoreapi.com/products?limit=6",
        );
        if (!response.ok) throw new Error("Failed to fetch products");
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <Header
        cartProducts={cartProducts}
        cartItems={cartItems}
        totalPrice={totalPrice}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

      <div className="product-list-container">
        <div className="product-list-header">
          <h1>Our Products</h1>
          <p>Discover our amazing collection of products</p>
        </div>

        {loading && (
          <p style={{ textAlign: "center", padding: "2rem" }}>
            Loading products...
          </p>
        )}
        {error && (
          <p style={{ textAlign: "center", color: "red", padding: "2rem" }}>
            Error: {error}
          </p>
        )}

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
