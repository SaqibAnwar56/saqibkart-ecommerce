import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import ProductImage from "../../components/ProductImage";
import { toast } from "react-toastify";

const Stars = ({ value }) => <span className="review-stars">{"★★★★★".slice(0, Number(value))}{"☆☆☆☆☆".slice(0, 5 - Number(value))}</span>;

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [rating, setRating] = useState("All");

  const load = async () => {
    try {
      const { data } = await api.get("/products/reviews");
      setReviews(data.reviews || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load reviews");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => reviews.filter((review) => {
    const text = `${review.customer?.name || ""} ${review.customer?.email || ""} ${review.product?.name || ""} ${review.comment || ""}`.toLowerCase();
    return (!query || text.includes(query.toLowerCase())) && (rating === "All" || Number(review.rating) === Number(rating));
  }), [reviews, query, rating]);

  const remove = async (review) => {
    if (!window.confirm(`Remove this review from ${review.customer?.name || "the customer"}?`)) return;
    try {
      await api.delete(`/products/${review.product._id}/reviews/${review._id}`);
      setReviews((current) => current.filter((item) => item._id !== review._id));
      toast.success("Review removed");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not remove review");
    }
  };

  if (loading) return <Loader />;

  const average = reviews.length ? reviews.reduce((sum, item) => sum + Number(item.rating), 0) / reviews.length : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      <div className="admin-hero">
        <div><div className="admin-hero-label"><span /> CUSTOMER VOICE</div><h1>Review Management</h1><p>Read feedback from every customer, see which product they reviewed and moderate the store when needed.</p></div>
        <Link to="/admin" className="admin-hero-button ghost">← Dashboard</Link>
      </div>

      <div className="admin-stat-grid">
        <div className="admin-stat-card"><span>Total reviews</span><strong>{reviews.length}</strong><small>All customer feedback</small></div>
        <div className="admin-stat-card"><span>Average rating</span><strong>{average ? average.toFixed(1) : "—"}★</strong><small>Across submitted reviews</small></div>
        <div className="admin-stat-card"><span>5-star reviews</span><strong>{reviews.filter(r => Number(r.rating) === 5).length}</strong><small>Top-rated feedback</small></div>
        <div className="admin-stat-card"><span>Showing</span><strong>{filtered.length}</strong><small>Matches current filter</small></div>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-head"><div><p>FEEDBACK FILTERS</p><h2>Find a customer review</h2></div></div>
        <div className="admin-page-toolbar">
          <input className="admin-filter-input" placeholder="Search customer, product or comment..." value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="admin-filter-input" value={rating} onChange={(e) => setRating(e.target.value)}>
            <option>All</option><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option>
          </select>
        </div>
      </section>

      {filtered.length === 0 ? <Message variant="info">No reviews match your current filter.</Message> : (
        <div className="admin-review-grid">
          {filtered.map((review) => (
            <article className="admin-review-card" key={review._id}>
              <div className="admin-review-product">
                <ProductImage image={review.product.image} alt={review.product.name} width={180} className="admin-review-thumb" />
                <div><Link to={`/product/${review.product._id}`} className="font-black hover:text-primary">{review.product.name}</Link><span>{review.product.category}</span></div>
              </div>
              <div className="admin-review-body"><div className="flex items-center justify-between gap-3"><Stars value={review.rating} /><time>{new Date(review.createdAt).toLocaleDateString()}</time></div><p className="admin-review-comment">“{review.comment}”</p></div>
              <div className="admin-review-customer"><div className="admin-review-avatar">{(review.customer?.name || "C").charAt(0).toUpperCase()}</div><div><b>{review.customer?.name || "Customer"}</b><span>{review.customer?.email || "No email"}</span></div><button onClick={() => remove(review)} className="text-red-600 font-bold text-xs ml-auto">Remove</button></div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
