import products from "../data";
import ProductList from "../components/ProductList";

function Haircare({ addToCart, cart }) {
  const hairProducts = products.filter(
    (item) => item.category === "haircare"
  );

  return (
    <div className="page">
      <h1>Haircare Products</h1>

      <ProductList
        products={hairProducts}
        addToCart={addToCart}
        cart={cart}
      />
    </div>
  );
}

export default Haircare;