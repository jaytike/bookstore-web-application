import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Checkout = () => {
  const { cart, setCart } = useContext(CartContext);
  const navigate = useNavigate();

  const calculateTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleConfirmOrder = () => {
    navigate("/payment");
  };

  const handleRemoveItem = (index) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-dark" style={{ minHeight: "91.5vh" }}>
      <div className="d-flex justify-content-center align-items-center py-3">
        <h4 className="text-white">Checkout</h4>
      </div>
      <div className="d-flex flex-wrap justify-content-center">
        {cart.length > 0 ? (
          cart.map((book, index) => (
            <div key={index} className="m-3" style={{ width: "200px", height: "350px", border: "1px solid white", borderRadius: "20px", textAlign: "center" }}>
              <img style={{ width: "200px", height: "210px", borderTopLeftRadius: "20px", borderTopRightRadius: "20px" }} src={book.image} alt={book.bookname} />
              <h6 className="px-2 m-0 text-white">{book.bookname}</h6>
              <b className="mb-3 px-2" style={{ color: "red" }}>Rs.{book.price}</b>
              <p className="text-white">Quantity: {book.quantity}</p>
              <button className="btn btn-danger" onClick={() => handleRemoveItem(index)}>Remove</button>
            </div>
          ))
        ) : (
          <div className="text-white">Your cart is empty.</div>
        )}
      </div>
      <div className="d-flex justify-content-center align-items-center py-3">
        <h5 className="text-white">Total Price: Rs.{calculateTotalPrice()}</h5>
      </div>
      <div className="d-flex justify-content-center align-items-center py-3">
        <button className="btn btn-success" onClick={handleConfirmOrder}>Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Checkout;
