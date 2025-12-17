import React, { useEffect, useState } from "react";

const OrderDetailPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await fetch("http://localhost:3000/orders");
      const data = await res.json();
      setOrders(data);
    };

    fetchOrders();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">All Orders</h2>

      {orders.map(order => (
        <div key={order.id} className="card mb-3 shadow-sm">
          <div className="card-body">

            <h5 className="card-title">
              Order #{order.id} – <span className="text-primary">{order.userName}</span>
            </h5>

            <p className="mb-1"><strong>Email:</strong> {order.userEmail}</p>
            <p className="mb-1"><strong>Status:</strong> {order.status}</p>
            <p className="mb-1"><strong>Payment:</strong> {order.paymentStatus}</p>
            <p><strong>Total Price:</strong> ${order.totalPrice}</p>

            <hr />

            <h6>📚 Ordered Items:</h6>
            <ul className="list-group mb-3">
              {order.items.map((item, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between">
                  <span>{item.title} (x{item.quantity})</span>
                  <span>${item.price}</span>
                </li>
              ))}
            </ul>

            <h6>📦 Shipping Address:</h6>
            <p className="mb-0">{order.shippingAddress.street}</p>
            <p className="mb-0">
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
            </p>
            <p>{order.shippingAddress.country}</p>

            <small className="text-muted">
              Created: {new Date(order.createdAt).toLocaleString()}
            </small>
            <br />
            <small className="text-muted">
              Updated: {new Date(order.updatedAt).toLocaleString()}
            </small>

          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderDetailPage;
