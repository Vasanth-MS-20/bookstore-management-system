import { Link } from "react-router-dom";

export default function Success() {
  
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '38dvh' }}>
      <div>
        <h2 className="text-success">Payment Successful 🎉</h2>
        <p>Your order has been placed. 

        <Link to={'/books'} className="ms-2">Continue Shopping</Link>
        </p>
      </div>
    </div>
  );
}
