import ProductCard from "./ProductCard";
import Loader from "../common/Loader";
import "./ProductList.css";

function ProductList({ products, loading }) {
  if (loading) return <Loader />;

  if (!products || products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No products found</h3>
        <p>Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
