import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const AddBooks = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [Data, setData] = useState({
    bookname: "",
    description: "",
    author: "",
    image: "",
    price: ""
  });
  const [error, setError] = useState('');

  const change = (e) => {
    const { name, value } = e.target;
    setData({ ...Data, [name]: value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(''); 
    if (!user) {
      setError('You must be logged in to add books.');
      return;
    }
    try {
      const res = await axios.post("http://localhost:1000/books/add", Data);
      alert(res.data.message); 
      navigate("/books"); 
      setData({ bookname: "", description: "", author: "", image: "", price: "" });
    } catch (error) {
      console.error("Error adding book:", error);
      setError("Error adding book. Please try again.");
    }
  };

  return (
    <div className="bg-dark d-flex justify-content-center align-items-center" style={{ minHeight: "91.5vh" }}>
      <div className="container p-4">
        <h2 className="text-white">Add New Book</h2>
        {error && <p className="text-danger">{error}</p>}
        <form onSubmit={submit}>
          <div className="mb-3">
            <label htmlFor="bookNameInput" className="form-label text-white">Book Name</label>
            <input
              type="text"
              className="form-control"
              id="bookNameInput"
              placeholder="Enter Book Name"
              name="bookname"
              value={Data.bookname}
              onChange={change}
              required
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
              value={Data.author}
              onChange={change}
              required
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
              value={Data.description}
              onChange={change}
              required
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
              value={Data.image}
              onChange={change}
              required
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
              value={Data.price}
              onChange={change}
              required
            />
          </div>

          <button type="submit" className="btn btn-success">Add Book</button>
        </form>
      </div>
    </div>
  );
};

export default AddBooks;
