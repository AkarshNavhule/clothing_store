import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import ProductDetailsComponent from "../components/product/ProductDetails";
import ProductList from "../components/product/ProductList";
import Loader from "../components/common/Loader";
import { fetchProductById, fetchProducts } from "../services/api";
import "./ProductDetails.css";

function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchProductById(id).then((p) => {
      setProduct(p);
      if (p) {
        fetchProducts({ category: p.category }).then((all) => {
          setRelated(all.filter((x) => x.id !== p.id).slice(0, 4));
        });
      }
      setLoading(false);
    });
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <div className="page container"><Loader /></div>;

  if (!product) {
    return (
      <div className="page container">
        <div className="empty-state">
          <h3>Product not found</h3>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/products" className="back-link">← Back to products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/products">Shop</Link> / <span>{product.name}</span>
      </div>
      <ProductDetailsComponent product={product} />
      {related.length > 0 && (
        <div className="related-section">
          <h2 className="section-title">You Might Also Like</h2>
          <ProductList products={related} loading={false} />
        </div>
      )}
    </div>
  );
}

export default ProductDetailsPage;
