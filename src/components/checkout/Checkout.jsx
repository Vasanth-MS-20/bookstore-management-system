import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../cart/cartSlice";
import { authService } from "../../services/authService";

const Checkout = () => {
  const { state } = useLocation(); 
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const user = authService.getCurrentUser()

  const handleFakePayment = async () => {

    const newOrder = {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      // items: cartItems.map((item) => ({
      //   bookId: item.id,
      //   title: item.title,
      //   price: item.price,
      //   quantity: 1
      // })),
      items: cartItems.length > 0     
      ? cartItems.map((item) => ({    
        bookId: item.id,
        title: item.title,
        price: item.price,
        quantity: 1
      }))
      : [
          {
            bookId: state?.bookId,
            title: state?.title,
            price: state?.price,
            quantity: 1
          }
        ]
      ,
      totalPrice: state.totalPrice,
      status: "pending",
      paymentStatus: "paid",
      shippingAddress: {
        street: "Demo Street",
        city: "Demo City",
        state: "TN",
        zipCode: "600001",
        country: "India"
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOrder)
    });

    dispatch(clearCart());

    navigate("/success", { state: { id: newOrder.id } });
  };

  return (
    <div className="container py-5">
      <h2>Checkout</h2>
      <p>Total Amount: <strong>${state.totalPrice}</strong></p>

      <button className="btn btn-success" onClick={handleFakePayment}>
        Pay Now
      </button>
    </div>
  );
};

export default Checkout;
