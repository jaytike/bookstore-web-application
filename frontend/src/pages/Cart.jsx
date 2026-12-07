import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, setCart } = useContext(CartContext); // Get cart and setCart from context
  const navigate = useNavigate();

  // Define the handleQuantityChange function here
  const handleQuantityChange = (index, event) => {
    const newQuantity = parseInt(event.target.value, 10); // Get the value from input and convert to integer

    if (newQuantity < 1) {
      // If the quantity is less than 1, remove the item
      setCart(prevCart => prevCart.filter((_, i) => i !== index));
    } else {
      // Otherwise, update the quantity
      setCart(prevCart => {
        const newCart = [...prevCart];
        newCart[index].quantity = newQuantity; // Update the quantity
        return newCart;
      });
    }
  };

  const handleRemoveItem = (index) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index)); // Remove item from cart
  };

  const calculateTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleCheckout = () => {
    // Placeholder for checkout functionality
    alert("Proceeding to checkout...");
    navigate("/checkout"); // Redirect to checkout page
  };

  return (
    <div className="bg-dark" style={{ minHeight: "91.5vh" }}>
      <div className="d-flex justify-content-center align-items-center py-3">
        <h4 className="text-white">Your Cart</h4>
      </div>
      <div className="d-flex flex-column align-items-center">
        {cart.length > 0 ? (
          <div className="d-flex flex-wrap justify-content-center">
            {cart.map((book, index) => (
              <div key={index} className="m-3" style={{ width: "200px", height: "350px", border: "1px solid white", borderRadius: "20px", textAlign: "center" }}>
                <img style={{ width: "200px", height: "210px", borderTopLeftRadius: "20px", borderTopRightRadius: "20px" }} src={book.image} alt={book.bookname} />
                <h6 className="px-2 m-0 text-white">{book.bookname}</h6>
                <b className="mb-3 px-2" style={{ color: "red" }}>Rs.{book.price}</b>
                <div className="d-flex justify-content-center align-items-center px-2">
                  {/* Editable input for quantity with increased width */}
                  <input
                    type="number"
                    value={book.quantity}
                    onChange={(event) => handleQuantityChange(index, event)}
                    min="1" // Prevents entering values less than 1
                    className="form-control w-50" // Increased width from w-25 to w-50
                    style={{ textAlign: 'center' }}
                  />
                </div>
                <div className="d-flex justify-content-center mt-2">
                  <button className="btn btn-danger" onClick={() => handleRemoveItem(index)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-white">Your cart is empty.</div>
        )}
      </div>
      <div className="d-flex justify-content-center align-items-center py-3">
        <h5 className="text-white">Total Price: Rs.{calculateTotalPrice()}</h5>
      </div>
      {/* Conditionally render the "Proceed to Checkout" button */}
      {cart.length > 0 && (
        <div className="d-flex justify-content-center align-items-center py-3">
          <button className="btn btn-success" onClick={handleCheckout}>Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
};

export default Cart;