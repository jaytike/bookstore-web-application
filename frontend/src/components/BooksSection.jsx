import React from "react";
import axios from "axios";
import { Link } from 'react-router-dom';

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
            Rs{item.price !== null ? item.price : "N/A"}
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

export default BooksSection;