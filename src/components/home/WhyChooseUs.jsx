const WhyChooseUs = () => {
  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Why Choose Us</h2>

        <div className="row">
          <div className="col-md-6">
            <ul className="list-group list-group-flush">
              <li className="list-group-item">✔ Easy to use dashboard</li>
              <li className="list-group-item">✔ Secure & scalable</li>
              <li className="list-group-item">✔ Mobile-friendly design</li>
              <li className="list-group-item">✔ Built with modern tech</li>
            </ul>
          </div>

          <div className="col-md-6 mt-3 mt-md-0">
            <p className="text-muted">
              Our system is designed for bookstore owners who want clarity,
              speed, and full control over their business without complexity.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
