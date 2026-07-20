import React from "react";

function Testimonials() {
  const testimonials = [
    {
      name: "John Smith",
      role: "CEO, Tech Solutions",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "Working with this developer was an amazing experience. The website was delivered on time with excellent quality.",
    },
    {
      name: "Sarah Johnson",
      role: "Marketing Manager",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "Professional, creative, and highly skilled. I highly recommend their services for any web project.",
    },
    {
      name: "David Wilson",
      role: "Startup Founder",
      image: "https://randomuser.me/api/portraits/men/62.jpg",
      review:
        "Outstanding work! The UI is beautiful, responsive, and exactly what we wanted.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-5"
      style={{ backgroundColor: "#0D0D0D" }}
    >
      <div className="container">

        {/* Heading */}

        <div className="text-center mb-5">

          <h6
            style={{
              color: "#FF6B2C",
              textTransform: "uppercase",
              letterSpacing: "2px",
              fontWeight: "700",
            }}
          >
            Testimonials
          </h6>

          <h2
            className="fw-bold mt-3"
            style={{
              color: "#FFFFFF",
              fontSize: "48px",
            }}
          >
            What My Clients Say
          </h2>

          <p
            style={{
              color: "#A0A0A0",
              maxWidth: "650px",
              margin: "20px auto",
              fontSize: "18px",
            }}
          >
            Some words from people I've worked with over the years.
          </p>

        </div>

        <div
          id="testimonialCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">

            {testimonials.map((item, index) => (

              <div
                className={`carousel-item ${index === 0 ? "active" : ""}`}
                key={index}
              >

                <div
                  className="testimonial-card mx-auto text-center p-5"
                  style={{
                    maxWidth: "800px",
                    background: "#1A1A1A",
                    border: "1px solid #2D2D2D",
                    borderRadius: "20px",
                  }}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="rounded-circle mb-4"
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      border: "4px solid #FF6B2C",
                    }}
                  />

                  <p
                    className="fst-italic"
                    style={{
                      color: "#CFCFCF",
                      fontSize: "18px",
                      lineHeight: "1.8",
                    }}
                  >
                    "{item.review}"
                  </p>

                  <h4
                    className="fw-bold mt-4"
                    style={{
                      color: "#FFFFFF",
                    }}
                  >
                    {item.name}
                  </h4>

                  <p
                    style={{
                      color: "#FF6B2C",
                      marginBottom: 0,
                    }}
                  >
                    {item.role}
                  </p>

                </div>

              </div>

            ))}

          </div>

          {/* Previous */}

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          {/* Next */}

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;