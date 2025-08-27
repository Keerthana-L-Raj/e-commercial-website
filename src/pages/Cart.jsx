import React, { useEffect, useState } from 'react';
import { Col, Row, Button, Card, Image, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, decrementCart, incrementCart, removeFromCart } from '../redux/slices/cartSlice';

function Cart() {
  const dispatch = useDispatch()
  const cartArray = useSelector((state)=>state.cartReducer)
  const [cartProducts,setCartProducts]=useState([])

  useEffect(()=>{
    setCartProducts(cartArray.items || [])
  },[cartArray])

   const subtotal = cartProducts.reduce((acc, item) => acc + item.totalPrice, 0);

   const ProoceedToBuy = ()=>{
    if(confirm("Are you sure to buy?")){
      alert("Order placed successfully")
      dispatch(clearCart())
    }
    else{
      alert("Check your cart")
    }
   }
  return (
    <div className="container py-5">
      <Row>
        {/* Cart Items */}
        <Col md={8}>
          <h3 className="mb-4">🛒 Your Cart</h3>

          {/* Product Card */}
         {
          cartProducts.length>0?cartProducts.map((item)=>(
             <Card className="mb-3 shadow-sm border-0 rounded-3">
            <Card.Body className="d-flex align-items-center">
              <Image
                src={item.thumbnail}
                width={100}
                height={100}
                rounded
                className="me-3"
              />
              <div className="flex-grow-1">
                <h5 className="mb-1">{item.title}</h5>
                <p className="text-muted mb-1">Category: {item.category}</p>
                <p className="fw-bold mb-0">${Math.ceil(item.totalPrice)}</p>
              </div>

              {/* Quantity controls */}
              <div className="d-flex align-items-center me-3">
                <Button variant="outline-secondary" size="sm" onClick={()=>dispatch(decrementCart(item))}>-</Button>
                <Form.Control
                  type="text"
                  value={item.quantity}
                  readOnly
                  className="mx-2 text-center"
                  style={{ width: "45px" }}
                />
                <Button variant="outline-secondary" size="sm" onClick={()=>dispatch(incrementCart(item))}>+</Button>
              </div>

              {/* Remove */}
              <Button variant="danger" size="sm" onClick={()=>dispatch(removeFromCart(item.id))}>Remove</Button>
            </Card.Body>
          </Card>
          )):"No products added to cart"
         }

          {/* Another Product Example */}
          {/* <Card className="mb-3 shadow-sm border-0 rounded-3">
            <Card.Body className="d-flex align-items-center">
              <Image
                src="https://cdn.dummyjson.com/product-images/home-decoration/ceramic-flower-pot/thumbnail.webp"
                width={100}
                height={100}
                rounded
                className="me-3"
              />
              <div className="flex-grow-1">
                <h5 className="mb-1">Ceramic Flower Pot</h5>
                <p className="text-muted mb-1">Category: Home Decoration</p>
                <p className="fw-bold mb-0">$25.00</p>
              </div>

              <div className="d-flex align-items-center me-3">
                <Button variant="outline-secondary" size="sm">-</Button>
                <Form.Control
                  type="text"
                  value="1"
                  readOnly
                  className="mx-2 text-center"
                  style={{ width: "45px" }}
                />
                <Button variant="outline-secondary" size="sm">+</Button>
              </div>

              <Button variant="danger" size="sm">Remove</Button>
            </Card.Body>
          </Card> */}
        </Col>

        {/* Summary */}
        <Col md={4}>
          <Card className="p-4 shadow rounded-3 sticky-top">
            <h4 className="mb-3 text-center">Cart Summary</h4>
            <div className="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {/* <div className="d-flex justify-content-between mb-2">
              <span>Shipping</span>
              <span>$5.00</span>
            </div> */}
            <hr />
            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <Button variant="success" size="lg" className="w-100" onClick={ProoceedToBuy}>
              Proceed to Checkout
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Cart;
