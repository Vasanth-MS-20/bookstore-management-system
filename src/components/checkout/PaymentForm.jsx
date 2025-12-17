import React, { useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";

const PaymentForm = ({ items, totalPrice, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);

    const card = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    console.log("Payment Success:", paymentMethod.id);


    const order = {
      userId: 2, 
      userName: "John Doe",
      userEmail: "john@example.com",
      items: items.map((item) => ({
        bookId: item.id,
        title: item.title,
        price: item.price,
        quantity: 1,
      })),
      totalPrice,
      status: "pending",
      paymentStatus: "paid",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });

      onSuccess(); 
    } catch (err) {
      alert("Order creation failed", err);
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handlePayment} className="card p-4">
      <h4 className="mb-3">Payment</h4>

      <div className="form-control mb-3 p-2">
        <CardElement />
      </div>

      <button className="btn btn-primary" disabled={!stripe || loading}>
        {loading ? "Processing..." : `Pay $${totalPrice}`}
      </button>
    </form>
  );
};

export default PaymentForm;
