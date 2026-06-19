import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function Navbar({ cart }) {
  return (
    <nav className="navbar">
      <h2>GlowBeauty</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/haircare">Haircare</Link>

        <Link to="/skincare">Skincare</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

        <Link
          to="/cart"
          className="cart-link"
        >
          <FaShoppingCart />

          <span className="cart-count">
            {cart.length}
          </span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;