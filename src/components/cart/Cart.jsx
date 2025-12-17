import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../cart/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";
import { toast } from "react-toastify";

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const navigate = useNavigate()

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  const checkoutHandler = () => {
      if(authService.isAuthenticated()){
        navigate('/checkout', { state : { totalPrice } })
      }else {
        toast.warn('Please login to checkout')
        return
      }
  }

  const clearCartHandler = () => {
    dispatch(clearCart())
    toast.info('Cart cleared successfully')
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Your Cart</h2>

      {items.length === 0 ? (
        <div className="alert alert-info text-center">
          Cart is empty. <Link to="/books">Browse Books</Link>
        </div>
      ) : (
        <>
          <div className="list-group mb-4">
            {items.map((book) => (
              <div
                key={book.id}
                className="list-group-item gap-2 d-flex flex-column flex-md-row align-items-center justify-content-between"
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={book.imageUrl}
                    alt={book.title}
                    style={{ width: "60px", height: "80px", objectFit: "cover" }}
                    className="rounded"
                  />
                  <div>
                    <h5 className="mb-1">{book.title}</h5>
                    <p className="mb-0 text-muted">${book.price}</p>
                  </div>
                </div>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => dispatch(removeFromCart(book.id))}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-between border-top pt-3">
            <h4>Total: ${totalPrice.toFixed(2)}</h4>

            <div className="d-flex gap-2">
              <button className="btn btn-outline-danger" onClick={clearCartHandler}>
                Clear Cart
              </button>
              <button className="btn btn-dark" onClick={checkoutHandler}>
                Proceed to Checkout
              </button>

              {/* <Link to="/checkout" className="btn btn-primary">
                Proceed to Checkout
              </Link> */}

            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default React.memo(Cart);
