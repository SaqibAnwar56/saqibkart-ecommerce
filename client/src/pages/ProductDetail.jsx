import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Loader from "../components/Loader";
import Message from "../components/Message";
import Rating from "../components/Rating";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { formatPKR } from "../utils/currency";
import ProductImage from "../components/ProductImage";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { userInfo } = useContext(AuthContext);

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewAccess, setReviewAccess] = useState({ eligible:false, reviewed:false });

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      setError(err.response?.data?.message || "Product not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProduct(); }, [id]);
  useEffect(() => {
    if (!userInfo || !id) { setReviewAccess({ eligible:false, reviewed:false }); return; }
    api.get(`/orders/${id}/review-eligibility`).then(({data})=>setReviewAccess(data)).catch(()=>setReviewAccess({eligible:false,reviewed:false}));
  }, [id, userInfo]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success("Added to cart");
    navigate("/cart");
  };

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/products/${id}/reviews`, { rating, comment });
      toast.success("Review submitted");
      setComment("");
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review");
    }
  };

  if (loading) return <Loader />;
  if (error) return <div className="max-w-4xl mx-auto p-4"><Message variant="danger">{error}</Message></div>;
  if (!product) return null;

  return (
    <div className="store-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
      <div className="product-detail-shell grid lg:grid-cols-2 gap-10">
      <ProductImage image={product.image} productName={product.name} alt={product.name} width={900} priority className="product-detail-image" />

      <div className="product-detail-info">
        <span className="eyebrow">SAQIBKART · {product.category}</span>
        <h1 className="text-3xl md:text-4xl font-black text-gray-950">{product.name}</h1>
        <Rating value={product.rating} numReviews={product.numReviews} />
        <p className="text-gray-600 mt-4 leading-7">{product.description}</p>
        <p className="text-3xl font-black text-primary mt-5">{formatPKR(product.price)}</p>

        <p className="mt-2 text-sm">
          Status:{" "}
          {product.countInStock > 0 ? (
            <span className="text-green-600 font-medium">In Stock ({product.countInStock})</span>
          ) : (
            <span className="text-red-600 font-medium">Out of Stock</span>
          )}
        </p>

        {product.countInStock > 0 && (
          <div className="flex items-center gap-3 mt-4">
            <label className="text-sm text-gray-600">Qty:</label>
            <select
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="border rounded px-2 py-1"
            >
              {[...Array(product.countInStock).keys()].slice(0, 10).map((x) => (
                <option key={x + 1} value={x + 1}>{x + 1}</option>
              ))}
            </select>
          </div>
        )}

        <button
          onClick={handleAddToCart}
          disabled={product.countInStock === 0}
          className="mt-6 w-full sm:w-auto bg-primary text-white px-8 py-3.5 rounded-xl font-black disabled:bg-gray-300 hover:bg-green-700 transition shadow-lg shadow-green-100"
        >
          Add to Cart
        </button>

        <div className="store-card mt-10">
          <h2 className="text-lg font-semibold mb-3">Reviews</h2>
          {product.reviews.length === 0 && <Message variant="info">No reviews yet.</Message>}
          <div className="space-y-3">
            {product.reviews.map((r) => (
              <div key={r._id} className="border-b pb-2">
                <p className="font-medium">{r.name}</p>
                <Rating value={r.rating} />
                <p className="text-sm text-gray-600">{r.comment}</p>
              </div>
            ))}
          </div>

          {userInfo && reviewAccess.eligible ? (
            <form onSubmit={submitReview} className="review-form mt-5 space-y-3">
              <select value={rating} onChange={(e) => setRating(e.target.value)} className="border rounded px-2 py-1">
                {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} - {["Poor","Fair","Good","Very Good","Excellent"][r-1]}</option>)}
              </select>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                placeholder="Write your review..."
                className="w-full border rounded px-3 py-2"
              />
              <button className="bg-primary text-white px-5 py-2 rounded-md">Submit Review</button>
            </form>
          ) : userInfo && reviewAccess.reviewed ? (
            <Message variant="success">You have already reviewed this product.</Message>
          ) : userInfo ? (
            <Message variant="info">Reviews are available after your order is delivered.</Message>
          ) : (
            <Message variant="info">Please log in and purchase this product to leave a verified review.</Message>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};

export default ProductDetail;
