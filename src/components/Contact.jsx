import React from "react";

function Contact() {
  return (
    <section
      id="contact"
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
            Contact
          </h6>

          <h2
            className="fw-bold mt-3"
            style={{
              color: "#FFFFFF",
              fontSize: "48px",
            }}
          >
            Let's Work Together
          </h2>

          <p
            style={{
              color: "#A0A0A0",
              maxWidth: "650px",
              margin: "20px auto",
              fontSize: "18px",
            }}
          >
            Have a project in mind? Feel free to reach out. I'd love to hear
            about your ideas.
          </p>

        </div>

        <div className="row g-5">

          {/* Contact Info */}

          <div className="col-lg-5">

            <div
              className="contact-card p-4"
              style={{
                background: "#1A1A1A",
                border: "1px solid #2D2D2D",
                borderRadius: "20px",
              }}
            >

              <div className="mb-4">

                <h5 style={{ color: "#FFFFFF" }}>
                  <i
                    className="bi bi-geo-alt-fill me-3"
                    style={{ color: "#FF6B2C" }}
                  ></i>
                  Address
                </h5>

                <p style={{ color: "#A0A0A0" }}>
                  Udaipur, Rajasthan, India
                </p>

              </div>

              <div className="mb-4">

                <h5 style={{ color: "#FFFFFF" }}>
                  <i
                    className="bi bi-envelope-fill me-3"
                    style={{ color: "#FF6B2C" }}
                  ></i>
                  Email
                </h5>

                <p style={{ color: "#A0A0A0" }}>
                  garimakumawat@email.com
                </p>

              </div>

              <div className="mb-4">

                <h5 style={{ color: "#FFFFFF" }}>
                  <i
                    className="bi bi-telephone-fill me-3"
                    style={{ color: "#FF6B2C" }}
                  ></i>
                  Phone
                </h5>

                <p style={{ color: "#A0A0A0" }}>
                  +91 9696969696
                </p>

              </div>

              <div className="d-flex gap-3 mt-4">

                <a href="#" className="social-icon">
                  <i className="bi bi-facebook"></i>
                </a>

                <a href="#" className="social-icon">
                  <i className="bi bi-instagram"></i>
                </a>

                <a href="#" className="social-icon">
                  <i className="bi bi-linkedin"></i>
                </a>

                <a href="#" className="social-icon">
                  <i className="bi bi-github"></i>
                </a>

              </div>

            </div>

          </div>

          {/* Contact Form */}

          <div className="col-lg-7">

            <div
              className="contact-card p-4"
              style={{
                background: "#1A1A1A",
                border: "1px solid #2D2D2D",
                borderRadius: "20px",
              }}
            >

              <form>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <input
                      type="text"
                      className="form-control custom-input"
                      placeholder="Your Name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="email"
                      className="form-control custom-input"
                      placeholder="Your Email"
                    />
                  </div>

                </div>

                <div className="mb-3">

                  <input
                    type="text"
                    className="form-control custom-input"
                    placeholder="Subject"
                  />

                </div>

                <div className="mb-4">

                  <textarea
                    rows="6"
                    className="form-control custom-input"
                    placeholder="Your Message"
                  ></textarea>

                </div>

                <button
                  className="btn px-5 py-3 rounded-pill"
                  style={{
                    backgroundColor: "#FF6B2C",
                    color: "#FFFFFF",
                    border: "none",
                    fontWeight: "600",
                  }}
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;