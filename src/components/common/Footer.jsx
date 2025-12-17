const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row gy-4">

          {/* Brand */}
          <div className="col-md-4">
            <h4 className="fw-bold">BookSphere</h4>
            <p className="small">
              Your trusted partner for managing books, customers, orders and inventory with ease.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled small">
              <li><a href="#" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#" className="text-light text-decoration-none">About</a></li>
              <li><a href="#" className="text-light text-decoration-none">Services</a></li>
              <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Our Services</h6>
            <ul className="list-unstyled small">
              <li>Inventory Management</li>
              <li>Customer Handling</li>
              <li>Order Tracking</li>
              <li>Sales Analytics</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Contact Us</h6>
            <p className="small mb-1">📍 City, State, India</p>
            <p className="small mb-1">📞 +91 12345 67890</p>
            <p className="small">📧 support@booksphere.com</p>
          </div>
        </div>

        <hr className="border-secondary mt-4" />

        <div className="text-center small">
          © {new Date().getFullYear()} BookSphere. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
