import React from "react";

const Services = () => {
  const content = [
    {
      title: "Book Management",
      content: "Easily add, update, categorize, and organize books with a clean and intuitive interface.Keep your entire catalog structured and searchable in seconds."
    },
    {
      title: "User & Role Management",
      content: `Assign custom roles, manage permissions, and maintain a secure environment with role-based access control (RBAC).
Admins, staff, and managers get exactly the access they need.`
    },
    {
      title: "Inventory & Stock Tracking",
      content: `Monitor real-time stock levels, receive low-stock alerts, and prevent out-of-stock issues.
Stay updated on what needs restocking at the right time.`
    },
    {
      title: "Orders & Sales Management",
      content: `Track customer orders, manage purchase histories, and process sales smoothly.
A complete solution to handle daily transactions with accuracy.`
    },
    {
      title: "Analytics & Reporting",
      content: `Access insights on inventory, user activity, sales performance, and more.
Turn data into smart decisions that help your bookstore grow.`
    },
    {
      title: "Secure Authentication",
      content: `Enable safe login with JWT authentication and protected routes.
Your data stays secure with strong access controls.`
    },
    {
      title: "Smooth & Fast Dashboard",
      content: `A modern dashboard built to help admins navigate quickly and manage tasks without confusion.
Fast, lightweight, and optimized for all devices.`
    },
    {
      title: "Online Bookstore Integration (Optional)",
      content: `Connect your management system to an online storefront.
Sync books, handle orders, and manage customers in one place.`
    },
    
  ]

  console.log(content);

  return (
    <>
        <section id="service" className="container-md mt-4">
            <div className="text-center h2 mt-3 mb-2">Our Services</div>
            <div className="divider text-center">
                <div className='m-auto mb-4' style={{height: '2px', width: '100px', background: 'red'}}>.</div>
            </div>
            <div className="accordion" id="MyAccordion">
                {content.map(({ title, content }, index) => (
                    <div className="accordion-item" key={index}>
                    <h2 className="accordion-header">
                        <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#collapse${index}`}
                        aria-expanded="false"
                        aria-controls={`collapse${index}`}
                        >
                        {title}
                        </button>
                    </h2>

                    <div
                        id={`collapse${index}`}
                        className="accordion-collapse collapse"
                        data-bs-parent="#MyAccordion"
                    >
                        <div className="accordion-body">{content}</div>
                    </div>
                    </div>
                ))}
            </div> 
        </section>
    </>
  );
};

export default Services;


