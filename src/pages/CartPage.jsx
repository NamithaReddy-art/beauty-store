function CartPage({
  cart,
  removeFromCart,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="page">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <h3>Cart is empty</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="cart-item"
            >
              <div>
                <h3>{item.name}</h3>

                <p>₹{item.price}</p>
              </div>

              <button
                className="remove-btn"
                onClick={() =>
                  removeFromCart(item.id)
                }
              >
                Remove
              </button>
            </div>
          ))}

          <h2
            style={{
              marginTop: "30px",
            }}
          >
            Total: ₹{total}
          </h2>
        </>
      )}
    </div>
  );
}

export default CartPage;