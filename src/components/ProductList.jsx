import ProductCard from "./ProductCard";

function ProductList({
  products,
  addToCart,
  cart,
}) {
  return (
    <div className="products">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          cart={cart}
        />
      ))}
    </div>
  );
}

export default ProductList;