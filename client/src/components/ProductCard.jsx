import { useContext } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Rating from "./Rating";
import ProductImage from "./ProductImage";
import { CartContext } from "../context/CartContext";
import { formatPKR } from "../utils/currency";

const ProductCard = ({ product, priority = false }) => {
  const { addToCart } = useContext(CartContext);

  const handleAdd = () => {
    if (!product.countInStock) {
      toast.info("This product is currently out of stock");
      return;
    }
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <article className="product-card group">
      <Link to={`/product/${product._id}`} className="block overflow-hidden rounded-t-2xl">
        <ProductImage image={product.image} productName={product.name} alt={product.name} width={640} priority={priority} />
      </Link>
      <div className="p-4 sm:p-5">
        <div className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">{product.category}</div>
        <Link to={`/product/${product._id}`}>
          <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-snug line-clamp-2 min-h-[3rem] group-hover:text-primary transition">{product.name}</h3>
        </Link>
        <p className="text-sm text-gray-500 mt-2 line-clamp-2 min-h-[2.5rem]">{product.description}</p>
        <div className="mt-3"><Rating value={product.rating} numReviews={product.numReviews} /></div>
        <div className="flex items-center justify-between gap-3 mt-4">
          <p className="text-xl font-extrabold text-primary">{formatPKR(product.price)}</p>
          <button onClick={handleAdd} disabled={!product.countInStock} className="rounded-xl bg-primary text-white px-4 py-2.5 text-sm font-bold hover:bg-green-700 transition shadow-sm disabled:bg-gray-300 disabled:cursor-not-allowed">
            {product.countInStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </article>
  );
};
export default ProductCard;
