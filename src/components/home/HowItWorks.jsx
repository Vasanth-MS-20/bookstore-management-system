const HowItWorks = () => {
  return (
    <section className="bg-light py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">How It Works</h2>

        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">1. Add Books</h5>
            <p className="text-muted">Create and manage your book catalog.</p>
          </div>

          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">2. Manage Users</h5>
            <p className="text-muted">Assign roles and control access.</p>
          </div>

          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">3. Track Sales</h5>
            <p className="text-muted">Monitor orders and business growth.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
