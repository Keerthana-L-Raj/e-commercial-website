import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { addToWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';

function ViewProducts() {
  //useDispatch
  const dispatch = useDispatch()

  const { id } = useParams();
  const [view, setViewProducts] = useState({});

  const baseUrl = `https://dummyjson.com/products/${id}`;

  const fetchProduct = async () => {
    const response = await fetch(baseUrl);
    const data = await response.json();
    setViewProducts(data);
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div className="container my-5">
      <div className="row g-5">
        {/* Left: Product Image */}
        <div className="col-md-6 text-center">
          <div className="border rounded shadow-sm p-3 bg-white">
            <img 
              src={view.thumbnail} 
              alt={view.title} 
              className="img-fluid rounded"
              style={{ maxHeight: "400px", objectFit: "contain" }}
            />
          </div>

          {/* Thumbnails if available */}
          {view.images && (
            <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">
              {view.images.slice(0, 4).map((img, index) => (
                <img 
                  key={index} 
                  src={img} 
                  alt="thumb" 
                  className="border rounded"
                  style={{ width: "80px", height: "80px", objectFit: "cover", cursor: "pointer" }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="col-md-6">
          <h2 className="fw-bold">{view.title}</h2>
          <p className="text-muted">{view.brand}</p>
          <p>{view.description}</p>

          <div className="d-flex align-items-center mb-2">
            <h4 className="text-success fw-bold me-3">${view.price}</h4>
            <span className="badge bg-warning text-dark">
              -{view.discountPercentage}% OFF
            </span>
          </div>

          {/* Rating */}
          <div className="mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar 
                key={i}
                className={i < Math.round(view.rating) ? "text-warning" : "text-secondary"} 
              />
            ))}
            <span className="ms-2">({view.rating})</span>
          </div>

          {/* Stock */}
          <p>
            Stock:{" "}
            {view.stock > 0 ? (
              <span className="text-success fw-bold">{view.stock} available</span>
            ) : (
              <span className="text-danger">Out of stock</span>
            )}
          </p>

          {/* Action Buttons */}
          <div className="d-flex flex-column flex-md-row gap-3 mt-4 ms-5">
            <div className='ms-5'  onClick={()=>dispatch(addToCart(view))}>
            <Link to="/cart" className="btn btn-warning text-white flex-fill ms-5">
              <FaShoppingCart className="me-2" /> Add to Cart
            </Link>
            </div>
            <div  onClick={()=>dispatch(addToWishlist(view))}>
            <Link to="/wishlist" className="btn btn-outline-danger flex-fill">
              <FaHeart className="me-2" /> Wishlist
            </Link>
             </div>
            {/* <button className="btn btn-success flex-fill">
              <FaShoppingCart className="me-2" /> Buy Now
            </button> */}
          </div>

          <hr className="my-4" />

          {/* Extra Info */}
          <ul className="list-unstyled">
            <li><strong>Warranty:</strong> {view.warrantyInformation || "1 Year Standard"}</li>
            <li><strong>Returns:</strong> {view.returnPolicy || "30 Days Return Policy"}</li>
            <li><strong>Shipping:</strong> {view.shippingInformation || "Free Delivery in 5-7 days"}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ViewProducts;
