import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // Import Link

const Books = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate(); // For navigation

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get("http://localhost:1000/books/getBooks");
        setData(response.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetch();
  }, []);

  const handleUpdate = (id) => {
    navigate(`/updateBook/${id}`); // Navigate to the UpdateBook page with the book ID
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:1000/books/deleteBook/${id}`);
      setData(data.filter(book => book.id !== id)); // Remove the deleted book from the state
      alert("Book deleted successfully");
    } catch (error) {
      console.error("Error deleting book:", error);
      alert("Error deleting book. Please try again.");
    }
  };
  


  return (
    <div className="bg-dark" style={{ minHeight: "91.5vh" }}>
      <div className="d-flex justify-content-center align-items-center py-3">
        <h4 className="text-white">Books Section (For Admin Only)</h4>
      </div>
      {data.length > 0 ? (
        <BooksSection data={data} onUpdate={handleUpdate} onDelete={handleDelete} />
      ) : (
        <div className="text-white">Loading...</div>
      )}
    </div>
  );
};

// Define the BooksSection component only once
const BooksSection = ({ data, onUpdate, onDelete }) => {
  return (
    <div className="d-flex justify-content-around align-items-center flex-wrap ">
      {data &&
        data.map((item, index) => (
          <div key={index} className="m-3" style={{ width: "200px", height: "350px", border: "1px solid white", borderRadius: "20px" }}>
            <Link to={`/getBooks/${item.id}`}> {/* Wrap the image in a Link */}
              <img style={{ width: "200px", height: "210px", borderTopLeftRadius: "20px", borderTopRightRadius: "20px" }} className="img-fluid" src={item.image} alt="/" />
            </Link>
            <h6 style={{ fontSize: "15px" }} className="px-2 m-0 text-white">
              {item.bookname ? item.bookname.slice(0, 20) : "No Title Available"}...
            </h6>
            <b style={{ fontSize: "30px", color: "red" }} className="mb-3 px-2">
              Rs.{item.price !== null ? item.price : "N/A"}
            </b>
            <div className="d-flex justify-content-around align-items-center my-2">
              <Link to={`/updateBook/${item.id}`} className="btn btn-primary">UPDATE</Link>
              <button className="btn btn-danger" onClick={() => onDelete(item.id)}>DELETE</button>
            </div>
          </div>
        ))}
    </div>
  );
};

export default Books;