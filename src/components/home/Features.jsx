const Features = () => {
  const features = [
    { title: "Book Management", desc: "Add, update and organize books easily." },
    { title: "User & Role Control", desc: "RBAC for admins, staff, and managers." },
    { title: "Inventory Tracking", desc: "Real-time stock and low-stock alerts." },
    { title: "Order Management", desc: "Track orders and sales history smoothly." },
    { title: "Analytics", desc: "Sales, users, and inventory insights." },
    { title: "Secure Login", desc: "JWT-based authentication and protected routes." }
  ];

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Core Features</h2>

        <div className="row g-4">
          {features.map((item, index) => (
            <div className="col-sm-6 col-lg-4" key={index}>
              <div className="card shadow-lg h-100 shadow-sm border-0">
                <div className="card-body">
                  <h5 className="fw-bold">{item.title}</h5>
                  <p className="text-muted">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
