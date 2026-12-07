import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import AddBooks from './pages/AddBooks';
import Books from './pages/Books';
import Home from "./pages/Home"; // Import Home component
import UpdateBook from './pages/updateBook'; // Import UpdateBook component
import BuyBooks from './pages/BuyBooks';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import PaymentGateway from './pages/PaymentGateway';
import BookDetail from './pages/BookDetail';
import Register from './pages/Register'; // Import Register component
import Login from './pages/Login'; // Import Login component
import Footer from './components/Footer';
import PasswordRecovery from './pages/PasswordRecovery';

function App() {
  return (
    <Router>
      <Navbar /> {/* Ensure Navbar is included here */}
      <Routes>
        <Route path="/" element={<Home />} /> {/* Home page */}
        <Route path="/books" element={<Books />} />
        <Route path="/addBooks" element={<AddBooks />} />
        <Route path="/updateBook/:id" element={<UpdateBook />} />
        <Route path="/buyBooks" element={<BuyBooks />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/forgot-password" element={<PasswordRecovery />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<PaymentGateway />} />
        <Route path="/getBooks/:id" element={<BookDetail />} />
        <Route path="/register" element={<Register />} /> {/* Register route */}
        <Route path="/login" element={<Login />} /> {/* Login route */}
        <Route path="*" element={<Home />} /> {/* Add a catch-all route to redirect to Home page */}

      </Routes>
      <Footer />
    </Router>
  );
}

export default App;