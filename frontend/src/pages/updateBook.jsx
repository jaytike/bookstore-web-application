import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom'; // Import Link

const UpdateBook = () => {
  const { id } = useParams(); // Get the book ID from the URL
  const navigate = useNavigate(); // For navigation after update
  const [bookData, setBookData] = useState({
    bookname: "",
    author: "",
    description: "",
    price: "",
    image: ""
  });

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axios.get(`http://localhost:1000/books/getBooks/${id}`);
        setBookData(response.data);
      } catch (error) {
        console.error("Error fetching book details:", error);
      }
    };

    fetchBook();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData({ ...bookData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!bookData.bookname || !bookData.author || !bookData.price) {
      alert("Please fill in all fields");
      return;
    }
    if (isNaN(bookData.price)) {
      alert("Please enter a valid price");
      return;
    }
    try {
      await axios.put(`http://localhost:1000/books/updateBook/${id}`, bookData);
      alert("Book updated successfully");
      navigate("/books"); // Redirect to the books list after update
    } catch (error) {
      console.error("Error updating book:", error);
      alert("Error updating book. Please try again.");
    }
  };

  if (!bookData.bookname) {
    return <div>Loading...</div>;
  }

  return (
    <div className="bg-dark d-flex justify-content-center align-items-center" style={{ minHeight: "91.5vh" }}>
      <div className="container p-4">
        <h2 className="text-white">Update Book</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="bookNameInput" className="form-label text-white">Book Name</label>
            <input
              type="text"
              className="form-control"
              id="bookNameInput"
              placeholder="Enter Book Name"
              name="bookname"
              value={bookData.bookname}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="authorInput" className="form-label text-white">Author</label>
            <input
              type="text"
              className="form-control"
              id="authorInput"
              placeholder="Enter Author Name"
              name="author"
              value={bookData.author}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="descriptionInput" className="form-label text-white">Description</label>
            <input
              type="text"
              className="form-control"
              id="descriptionInput"
              placeholder="Enter Description of the book"
              name="description"
              value={bookData.description}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="imageInput" className="form-label text-white">Image</label>
            <input
              type="text"
              className="form-control"
              id="imageInput"
              placeholder="Enter the URL of the image"
              name="image"
              value={bookData.image}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="priceInput" className="form-label text-white">Price</label>
            <input
              type="number"
              className="form-control"
              id="priceInput"
              placeholder="Enter the price"
              name="price"
              value={bookData.price}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-success">Update</button>
        </form>
      </div>
    </div>
  );
};

export default UpdateBook;