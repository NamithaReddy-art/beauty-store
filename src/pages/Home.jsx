import { useState } from "react";
import HeroSection from "../components/HeroSection";
import ProductList from "../components/ProductList";
import products from "../data";

function Home({ addToCart, cart }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter(
    (item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <>
      <HeroSection />

      <div className="search-box">
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div id="products">
        <ProductList
          products={filteredProducts}
          addToCart={addToCart}
          cart={cart}
        />
      </div>
    </>
  );
}

export default Home;