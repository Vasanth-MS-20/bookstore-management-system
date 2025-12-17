import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../cart/cartSlice";

import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "../../stripeConfig";
import PaymentForm from "./PaymentForm";

const StripeCheckout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items } = useSelector((state) => state.cart);
  const totalPrice = location.state?.totalPrice || 0;

  if (items.length === 0) {
    return (
      <div className="container py-5">
        <div className="alert alert-info">Your cart is empty.</div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">Checkout</h2>

      {/* Order Summary */}
      <div className="card p-3 mb-4">
        <h5>Order Summary</h5>
        <ul className="list-group">
          {items.map((item) => (
            <li
              key={item.id}
              className="list-group-item d-flex justify-content-between"
            >
              <span>{item.title}</span>
              <strong>${item.price}</strong>
            </li>
          ))}
        </ul>

        <div className="d-flex justify-content-between mt-3">
          <h5>Total Price:</h5>
          <h5>${totalPrice.toFixed(2)}</h5>
        </div>
      </div>

      {/* Stripe Payment */}
      <Elements stripe={stripePromise}>
        <PaymentForm
          items={items}
          totalPrice={totalPrice}
          onSuccess={() => {
            dispatch(clearCart());
            navigate("/success");
          }}
        />
      </Elements>
    </div>
  );
};

export default StripeCheckout;
