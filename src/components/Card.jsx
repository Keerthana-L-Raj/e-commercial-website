import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";

function Card({ products }) {
  return (
    <div className="row g-3 mt-1">
      {products.map((item) => (
        <div key={item.id} className="col-md-3 col-sm-6 mt-5">
          <div className="card h-150 border-0 shadow-sm rounded-3 overflow-hidden">
            {/* Image */}
            <div className="position-relative">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="card-img-top"
                style={{ height: "350px", objectFit: "cover" }}
              />
              {/* Wishlist Icon */}
              {/* <button className="btn btn-light position-absolute top-0 end-0 m-2 shadow-sm rounded-circle">
                <FaHeart className="text-danger" />
              </button> */}
            </div>

            {/* Card Body */}
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">{item.title}</h5>
              <p className="card-text text-muted small">{item.description.slice(0, 40)}...</p>
              <p className="fs-5 fw-bold text-success">${item.price}</p>

              {/* Buttons */}
              <div className="d-flex justify-content-center gap-2 mt-2">
                <Link to={`/viewproducts/${item.id}`} className="btn btn-outline-dark btn-sm">
                  View
                </Link>
                {/* <button className="btn btn-warning btn-sm text-dark shadow-sm">
                  <FaShoppingCart className="me-1" /> Add to Cart
                </button> */}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;
