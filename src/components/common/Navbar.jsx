import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";
import './navbar.css'
import { useDispatch } from "react-redux";
import { clearCart } from "../cart/cartSlice";
import { FaUserCircle } from "react-icons/fa";
import { LiaHamburgerSolid } from "react-icons/lia";
import { FaBook } from "react-icons/fa6";

export const Navbar = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);

  const navigate = useNavigate();
  const dispatch = useDispatch()

  const handleLogout = () => {
    logout();
    dispatch(clearCart())
    navigate("/login");
  };

  return (
    <>
      <nav id="navbar" className="navbar navbar-expand-lg bg-dark text-light w-100">
        <div className="container-fluid">
          <span className="d-flex align-items-center">
            <Link className="navbar-brand" href="#">
            <FaBook />
              <span className="mt-2 ms-1">SBM</span>
            </Link>
          </span>
          <button
            className="navbar-toggler text-dark"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <LiaHamburgerSolid className="text-light" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto w-100 d-flex mb-2 mb-lg-0 pe-3">
              <li className="nav-item">
                <NavLink to="/" className="nav-link" end aria-current="page">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/books" className="nav-link" href="#">
                  Books
                </NavLink>
              </li>
                <li className="nav-item">
                  <NavLink to="/cart" className="nav-link" href="#">
                    Cart
                  </NavLink>
                </li>

              <li className="nav-item dropdown me-md-5 ms-md-auto">
                <a
                  className="nav-link dropdown-toggle me-5 text-white"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <FaUserCircle className="fs-4" />
                </a>
                <ul className="dropdown-menu dropdown-menu-start ">
                  <li>
                    <span className="dropdown-item">Hi <b>{user? user.name : 'User do Login'}</b>👋</span>
                    <div className="dropdown-divider"></div>
                  </li>
                  {isAuthenticated && <li>
                    <NavLink to="/profile" className="dropdown-item text-dark">
                      Profile
                    </NavLink>
                  </li>}
                  {isAuthenticated && (
                    <li className="nav-item">
                      <NavLink to="/orders" className="dropdown-item text-dark" href="#">
                        My Orders
                      </NavLink>
                    </li>
                  )}
                  {isAuthenticated && <li>
                    <div
                      onClick={handleLogout}
                      className="btn btn-outline-danger mt-2 w-100"
                    >
                      Logout
                    </div>
                  </li>}
                </ul>
              </li>
              {!isAuthenticated && <li className="nav-item">
                <NavLink to="/login" className="nav-link" href="#">
                  Login
                </NavLink>
              </li>}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};
