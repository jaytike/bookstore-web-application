import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axios.get(`http://localhost:1000/books/getBooks/${id}`);
        setBook(response.data);
      } catch (error) {
        console.error("Error fetching book details:", error);
        setError("Error fetching book details.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleAddToCart = () => {
    
    addToCart(book);
    alert(`${book.bookname} has been added to your cart!`);
    navigate("/cart");
  };

  const handleUpdateBook = () => {
    navigate(`/updateBook/${id}`);
  };

  const handleDeleteBook = async () => {
    try {
      await axios.delete(`http://localhost:1000/books/deleteBook/${id}`);
      alert("Book deleted successfully!");
      navigate("/books");
    } catch (error) {
      console.error("Error deleting book:", error);
      alert("Error deleting book. Please try again.");
    }
  };

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  if (error) {
    return <div className="text-white">{error}</div>;
  }

  if (!book) {
    return <div className="text-white">Book not found</div>;
  }

  return (
    <div className="bg-dark text-white" style={{ minHeight: "91.5vh", padding: "20px" }}>
      <h2>{book.bookname}</h2>
      <img src={book.image} alt={book.bookname} style={{ width: "200px", height: "auto" }} />
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Description:</strong> {book.description}</p>
      <p><strong>Price:</strong> Rs.{book.price}</p>
      {user && user.username === 'admin' ? (
        <>
          <button className="btn btn-primary" onClick={handleUpdateBook}>Update Book</button>
          <button className="btn btn-danger" onClick={handleDeleteBook}>Delete Book</button>
        </>
      ) : user ? (
        <button className="btn btn-primary" onClick={handleAddToCart}>Add to Cart</button>
      ) : (
        <>
          <button className="btn btn-warning" onClick={() => navigate("/login")}>Login to Buy Book</button>
        </>
      )}
    </div>
  );
};

export default BookDetail;
