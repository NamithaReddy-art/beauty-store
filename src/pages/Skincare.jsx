import products from "../data.js";
import ProductList from "../components/ProductList";

function Skincare({ addToCart, cart }) {
  const skinProducts = products.filter(
    (item) => item.category === "skincare"
  );

  return (
    <div className="page">
      <h1>Skincare Products</h1>

      <ProductList
        products={skinProducts}
        addToCart={addToCart}
        cart={cart}
      />
    </div>
  );
}

export default Skincare;