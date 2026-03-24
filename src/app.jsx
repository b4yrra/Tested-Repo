import { Header } from "./components/Header";
import { ProductCard } from "./components/ProductCard";

function App() {
  /**
   * TODO: Students need to implement:
   * 1. Fetch products from API: https://fakestoreapi.com/products?limit=6
   * 2. Store products in state
   * 3. Render products dynamically
   * 4. Handle loading and error states
   * 5. Pass product data to ProductCard components
   */

  return (
    <>
      <Header />
      <div className="product-list-container">
        <div className="product-list-header">
          <h1>Our Products</h1>
          <p>Discover our amazing collection of products</p>
        </div>

        <div className="products-grid">
          {/* TODO: Students need to map over products and render ProductCard components */}
          {/* Example: products.map(product => <ProductCard key={product.id} product={product} />) */}
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>
    </>
  );
}

export default App;
