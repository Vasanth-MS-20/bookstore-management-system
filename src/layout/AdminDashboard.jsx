import React, { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { CiHome } from "react-icons/ci";
import { PiBooksThin } from "react-icons/pi";
import { VscListUnordered } from "react-icons/vsc";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
// import { SlLogout } from "react-icons/sl";
import { FiSidebar } from "react-icons/fi";
import { RiAdminLine } from "react-icons/ri";
import { PiUsersThreeDuotone } from "react-icons/pi";
import { useEffect } from "react";
import "./adminDashboard.css";

const AdminDashboard = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isOpen, setIsOpen] = useState(true);
  const { logout } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation()

    const menus = (
    <ul className="list-unstyled ps-1 menus">
            <li className="mb-3 d-flex align-items-center gap-2">
              <NavLink
                to={"/admin/index"}
                replace
                className="text-decoration-none text-white d-flex justify-content-center align-items-center gap-2"
              >
                <CiHome className="icon" />
                {isOpen && <span>Home</span>}
              </NavLink>
            </li>
            <li className="mb-3 d-flex align-items-center gap-2">
              <NavLink
                to={"/admin/users"}
                className="text-decoration-none text-white d-flex justify-content-center align-items-center gap-2"
              >
                <PiUsersThreeDuotone />
                {isOpen && <span>Users</span>}
              </NavLink>
            </li>
            <li className="mb-3 d-flex align-items-center gap-2">
              <NavLink
                to={"/admin/books"}
                className="text-decoration-none text-white d-flex justify-content-center align-items-center gap-2"
              >
                <PiBooksThin />
                {isOpen && <span>Books</span>}
              </NavLink>
            </li>
            <li className="mb-3 d-flex align-items-center gap-2">
              <NavLink
                to={"/admin/orders"}
                className="text-decoration-none text-white d-flex justify-content-center align-items-center gap-2"
              >
                <VscListUnordered />
                {isOpen && <span>Orders</span>}
              </NavLink>
            </li>
            <li className="mb-3 d-flex align-items-center gap-2">
              <NavLink
                to={"/admin/profile"}
                className="text-decoration-none text-white d-flex justify-content-center align-items-center gap-2"
              >
                <RiAdminLine />
                {isOpen && <span>Profile</span>}
              </NavLink>
            </li>
            {/* <li className="mb-3 d-flex align-items-center gap-2">
              {isOpen ? (
                <button onClick={() => handleLogout()} className="btn btn-outline-danger">
                  Logout
                </button>
              ) : (
                <SlLogout className="text-danger" style={{ cursor: "pointer" }} />
              )}
            </li> */}
    </ul>
  )

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const btn = document.querySelector('[data-bs-dismiss="offcanvas"]');
    if (btn) {
      btn.click(); 
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="admin-dashboard"
      className="d-flex"
      style={{ maxHeight: "100dvh" }}
    >
      {/* Sidebar (desktop screen) */}
      {!isMobile && <div
        className={`bg-dark text-white p-3 transition-all ${
          isMobile ? "position-fixed" : "position-fixed"
        }`}
        style={{
          width: isMobile
            ? isOpen
              ? "240px"
              : "0px"
            : isOpen
            ? "240px"
            : "70px",
          height: "100vh",
          left: isMobile && !isOpen ? "-240px" : "0",
          zIndex: 1050,
          transition: "all 0.3s ease",
        }}
      >
        <button
          className="btn btn-sm btn-outline-light border-0 mb-3"
          onClick={() => setIsOpen(!isOpen)}
          style={{ transition: "all 0.3s" }}
        >
          {" "}
          <FiSidebar /> {/* {isOpen ? "<" : ">"} */}{" "}
        </button>

        {menus}

      </div>}

      {/* Sidebar (mobile screen) */}
      <div className="offcanvas offcanvas-end w-100" data-bs-theme="dark" tabIndex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
        <div className="offcanvas-header text-white">
          <button type="button" className="btn-close text-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          {menus}
        </div>
      </div>

      {/* Main Content */}
      <div
        className="flex-grow-1 min-vh-100"
        style={{
          marginLeft: isMobile ? "0" : isOpen ? "240px" : "70px",
          transition: "margin-left 0.3s ease",
          minWidth: 0,             
          overflowX: "hidden",      
        }}
      >
        <div
          className=" bg-dark text-white mb-2 shadow d-flex align-items-center justify-content-between"
          style={{ height: "10dvh" }}
        >
          <div className="w-100 ms-md-2 h6 mb-0 d-flex justify-content-between align-items-center">
            <div>{isMobile ? 'Hi Admin' : 'Welcome Admin'}</div>
            {!isMobile &&<div>
              <button onClick={() => handleLogout()} className="btn btn-outline-danger me-3">
                  Logout
              </button>
            </div>}
          </div>
          <div>

            {/* Toggle Sidebar for mobile */}
            {isMobile && <button className="btn btn-sm btn-outline-light d-inline-block m-2 border-0 mb-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">
              <FiSidebar />
            </button>}
          </div>
        </div>
        <div className="m-2 p-2">
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
