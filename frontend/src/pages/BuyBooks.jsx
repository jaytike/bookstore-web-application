import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const BuyBooks = () => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get("http://localhost:1000/books/getBooks");
        setBooks(response.data);
      } catch (error) {
        setError("Error fetching books");
        console.error("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, []);

  const handleAddToCart = (book) => {
    if (!user) {
      setError('You must be logged in to add books to your cart.');
      return;
    }
    addToCart(book);
    alert(`${book.bookname} has been added to your cart!`);
    navigate("/cart");
  };

  const handleViewBook = (id) => {
    navigate(`/getBooks/${id}`);
  };

  return (
    <div className="bg-dark" style={{ minHeight: "91.5vh" }}>
      <div className="d-flex justify-content-center align-items-center py-3">
        <h4 className="text-white">Buy Books</h4>
      </div>
      {error && <p className="text-danger">{error}</p>}
      <div className="d-flex justify-content-around flex-wrap">
        {books.map((book) => (
          <div key={book.id} className="m-3" style={{ width: "200px", height: "350px", border: "1px solid white", borderRadius: "20px" }}>
            <Link to={`/getBooks/${book.id}`}>
              <img style={{ width: "200px", height: "210px", borderTopLeftRadius: "20px", borderTopRightRadius: "20px" }} src={book.image} alt={book.bookname} />
            </Link>
            <h6 className="px-2 m-0 text-white">{book.bookname}</h6>
            <b className="mb-3 px-2" style={{ color: "red" }}>Rs.{book.price}</b>
            <div className="d-flex justify-content-center align-items-center px-2">
              {user ? (
                <button className="btn btn-success" onClick={() => handleAddToCart(book)}>Add to Cart</button>
              ) : (
                <button className="btn btn-primary" onClick={() => handleViewBook(book.id)}>View Book</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuyBooks;