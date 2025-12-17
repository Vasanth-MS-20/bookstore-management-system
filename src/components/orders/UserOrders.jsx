import React, { useEffect, useState } from "react";
import { ordersAPI } from "../../services/apiService"; 
import { authService } from "../../services/authService";
import { useCallback } from "react";

const UserOrders = () => {
  const user =authService.getCurrentUser()
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelLoading, setCancelLoading] = useState(false);

  // console.log(user.id);

  const cancelHandler = useCallback(async (id) => {
    try {
      await ordersAPI.cancel(id);     
      setCancelLoading(prev => !prev); 
    } catch (err) {
      console.error(err);
    }
  }, [])
  
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await ordersAPI.getByUserId(user.id);
        setOrders(data);
      } catch (err) {
        setError("Failed to load orders" , err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user.id, cancelLoading]);

  if (loading) return <p className="text-center mt-5">Loading your orders...</p>;
  if (error) return <p className="text-danger text-center mt-5">{error}</p>;

  return (
    <div className="container py-4">
      <h2 className="mb-4">My Orders</h2>

      {orders.length === 0 ? (
        <div className="alert alert-info text-center">You have no orders yet.</div>
      ) : (
        orders.map((order) => (
          <div className="card mb-4 shadow-sm" key={order.id}>
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <h5 className="card-title">OrderId #{order.id}</h5>
                <span className={`badge bg-${order.status === "cancelled" ? "danger" 
                  : order.status === "delivered" ? "success" 
                  : order.status === 'pending' ? 'primary' : 'warning text-black'}`}>
                  {order.status}
                </span>
              </div>

              <p className="text-muted mb-1">
                <strong>Ordered On:</strong>{" "}
                {new Date(order.createdAt).toLocaleString()}
              </p>

              <p className="text-muted mb-3">
                <strong>Payment:</strong>{" "}
                <span className="badge bg-success">{order.paymentStatus}</span>
              </p>

              {/* Order Items */}
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Book</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, index) => (
                    <tr key={index}>
                      <td>{item.title}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>{item.quantity}</td>
                      <td>${(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="d-flex justify-content-between align-items-center mt-2">
                <h5 className="mb-0">
                  Total: <span className="text-success">${order.totalPrice.toFixed(2)}</span>
                </h5>

                {order.status !== "cancelled" && (
                  <button className="btn btn-danger btn-sm" onClick={()=>cancelHandler(order.id)}>
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default UserOrders;
