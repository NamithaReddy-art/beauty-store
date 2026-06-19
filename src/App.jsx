import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Haircare from "./pages/Haircare";
import Skincare from "./pages/Skincare";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CartPage from "./pages/CartPage";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exists = cart.find(
      (item) => item.id === product.id
    );

    if (!exists) {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (id) => {
    setCart(
      cart.filter((item) => item.id !== id)
    );
  };

  return (
    <BrowserRouter>
      <Navbar cart={cart} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              cart={cart}
            />
          }
        />

        <Route
          path="/haircare"
          element={
            <Haircare
              addToCart={addToCart}
              cart={cart}
            />
          }
        />

        <Route
          path="/skincare"
          element={
            <Skincare
              addToCart={addToCart}
              cart={cart}
            />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;