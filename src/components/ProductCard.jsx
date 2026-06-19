import { FaHeart } from "react-icons/fa";

function ProductCard({
  product,
  addToCart,
  cart,
}) {
  const isAdded = cart.some(
    (item) => item.id === product.id
  );

  return (
    <div className="card">
      <FaHeart className="wishlist" />

      <img
        src={product.image}
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <p>₹{product.price}</p>

      <button
        disabled={isAdded}
        onClick={() => addToCart(product)}
      >
        {isAdded
          ? "✓ Added"
          : "Add To Cart"}
      </button>
    </div>
  );
}

export default ProductCard;