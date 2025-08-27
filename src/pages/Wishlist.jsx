import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { FaHeartCircleXmark } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from '../redux/slices/cartSlice'
import { removeFromWishlist } from "../redux/slices/wishlistSlice";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlistArray = useSelector((state) => state.WishlistReducer);
  const [wishlistProducts, setWishlistProducts] = useState([]);

  useEffect(() => {
    setWishlistProducts(wishlistArray.items || []);
  }, [wishlistArray]);

  return (
    <div className="container py-4">
      <div className="text-center h3 fw-semibold mb-4">Wishlist Products</div>

      {wishlistProducts.length > 0 ? (
        <div className="row g-4">
          {wishlistProducts.map((item, index) => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={index}>
              <Card className="h-100 shadow-sm border-0 rounded-3">
                <Card.Img
                  variant="top"
                  src={item.thumbnail || "https://via.placeholder.com/200"}
                  className="p-3"
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-semibold text-center">
                    {item.title || "Product Name"}
                  </Card.Title>
                  <Card.Text className="text-center text-success fw-bold">
                    ${item.price || 0}
                  </Card.Text>
                  <div className="mt-auto d-flex justify-content-between">
                    <Button variant="outline-danger" size="sm" onClick={()=>dispatch(removeFromWishlist(item.id))}>
                      <FaHeartCircleXmark /> Remove
                    </Button>
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => dispatch(addToCart(item))}
                    >
                      <FaShoppingCart /> Add
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <div className="d-flex justify-content-center align-items-center mt-5">
            <img
              src="https://i.pinimg.com/originals/68/d8/7c/68d87c8acc715b3d16e1b817566b41ea.gif"
              alt="Empty Wishlist"
              width={400}
            />
          </div>
          <h1 className="text-3xl font-bold text-center m-4">
            Your Wishlist is Empty
          </h1>
          <Button className="mx-auto d-block m-3">Shop now</Button>
        </div>
      )}
    </div>
  );
}

export default Wishlist;
