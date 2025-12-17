const HeroSection = () => {
  return (
    <section className="bg-light py-2">
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-md-6 text-center text-md-start">
            <h1 className="fw-bold display-5">
              Smart Bookstore Management
            </h1>
            <p className="lead mt-3">
              Manage books, users, orders, and inventory from one powerful dashboard.
              Built for modern bookstores.
            </p>
            <button className="btn btn-dark btn-lg ">
              Get Started
            </button>
          </div>

          <div className="col-md-6 text-center mt-3 mt-md-0">
            <img
              src="/assets/images/hero2.jpg"
              alt="Bookstore Dashboard"
              className="img-fluid rounded-4"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
