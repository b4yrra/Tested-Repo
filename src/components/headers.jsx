import React, { useState } from "react";

export const Header = ({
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
