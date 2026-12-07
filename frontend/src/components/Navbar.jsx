import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Navbar.css'; // Import the CSS file for Navbar styles

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Filter books based on the search term
    if (value) {
      const filtered = books.filter(book =>
        book.bookname.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredBooks(filtered);
    } else {
      setFilteredBooks([]);
    }
  };

  const handleBookSelect = (bookId) => {
    // Navigate to the book detail page
    navigate(`/getBooks/${bookId}`);
    setSearchTerm(''); // Clear the search term
    setFilteredBooks([]); // Clear the filtered books
  };

  const handleLogout = () => {
    // Clear user session
    localStorage.removeItem('user'); // Assuming you store user info in localStorage
    navigate('/login'); // Redirect to login page after logout
  };

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get("http://localhost:1000/books/getBooks");
        setBooks(response.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="navbar-container">
      <nav className="navbar navbar-expand-lg bg-dark">
        <div className="container">
          <Link className="navbar-brand text-white" to="/">Book Store</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {user && user.username === 'admin' ? (
                <>
                  <Link className="nav-item nav-link active text-white" to="/books">
                    Read/Update/Delete (ADMIN)
                  </Link>
                  <Link className="nav-item nav-link active text-white" to="/addBooks">
                    Create/Update (ADMIN)
                  </Link>

                </>
              ) : user && (
                <>
                  <Link className="nav-item nav-link active text-white" to="/buyBooks">
                    Read and Buy Books (Customer)
                  </Link>
                  <Link className="nav-item nav-link active text-white" to="/cart">
                    Cart
                  </Link>
                </>
              )}
            </ul>
            {user ? (
              <div className="d-flex justify-content-end">
                <div className="search-container">
                  <input
                    type="text"
                    className="form-control search-input"
                    placeholder="Search Books"
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                  {filteredBooks.length > 0 && (
                    <div className="search-results">
                      <ul className="list-group">
                        {filteredBooks.map(book => (
                          <li
                            key={book.id}
                            className="list-group-item"
                            onClick={() => handleBookSelect(book.id)}
                          >
                            {book.bookname}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <button className="btn btn-danger ms-3" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <div className="d-flex justify-content-end">
                <Link className="nav-item nav-link active text-white" to="/login">
                  Login
                </Link>
                <Link className="nav-item nav-link active text-white ms-3" to="/register">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
