import React from "react";

function Services() {
  const services = [
    {
      icon: "bi-code-slash",
      title: "Web Development",
      description:
        "Modern, responsive and high-performance websites using React, Bootstrap and modern technologies.",
    },
    {
      icon: "bi-palette",
      title: "UI / UX Design",
      description:
        "Clean, attractive and user-friendly interfaces focused on great user experience.",
    },
    {
      icon: "bi-phone",
      title: "Responsive Design",
      description:
        "Pixel-perfect websites that work beautifully on desktop, tablet and mobile devices.",
    },
    {
      icon: "bi-speedometer2",
      title: "Performance",
      description:
        "Fast loading, optimized and SEO-friendly websites for maximum performance.",
    },
    {
      icon: "bi-laptop",
      title: "Frontend Development",
      description:
        "Interactive web applications using React, JavaScript and Bootstrap.",
    },
    {
      icon: "bi-gear",
      title: "Maintenance",
      description:
        "Website maintenance, feature updates and long-term technical support.",
    },
  ];

  return (
    <section
      id="services"
      className="py-5"
      style={{ backgroundColor: "#0D0D0D" }}
    >
      <div className="container">

        {/* Heading */}

        <div className="text-center mb-5">

          <h6
            style={{
              color: "#FF6B2C",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontWeight: "700",
            }}
          >
            Services
          </h6>

          <h2
            className="fw-bold mt-3"
            style={{
              color: "#FFFFFF",
              fontSize: "48px",
            }}
          >
            What I Can Do
          </h2>

          <p
            style={{
              color: "#A0A0A0",
              maxWidth: "650px",
              margin: "20px auto 0",
              fontSize: "18px",
            }}
          >
            Professional web solutions designed to help businesses grow with
            beautiful interfaces and modern technologies.
          </p>

        </div>

        {/* Cards */}

        <div className="row g-4">

          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={index}>

              <div
                className="service-card h-100 text-center p-5"
                style={{
                  background: "#1A1A1A",
                  border: "1px solid #2D2D2D",
                  borderRadius: "20px",
                  transition: ".35s",
                }}
              >
                <div className="mb-4">

                  <i
                    className={`bi ${service.icon}`}
                    style={{
                      fontSize: "55px",
                      color: "#FF6B2C",
                    }}
                  ></i>

                </div>

                <h4
                  className="fw-bold mb-3"
                  style={{
                    color: "#FFFFFF",
                  }}
                >
                  {service.title}
                </h4>

                <p
                  style={{
                    color: "#A0A0A0",
                    lineHeight: "1.8",
                  }}
                >
                  {service.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;