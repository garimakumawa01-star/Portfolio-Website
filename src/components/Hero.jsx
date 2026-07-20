import React from "react";
import profile from "../assets/profile.png";
function Hero() {
  return (
    <section
      id="hero"
      className="py-5"
      style={{
        backgroundColor: "#0D0D0D",
        minHeight: "100vh",
      }}
    >
      <div className="container">
        <div className="row align-items-center min-vh-100">

          {/* Left Side */}
          <div className="col-lg-6 text-center text-lg-start">

            <span
              style={{
                color: "#FF6B2C",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              READY TO BUILD YOUR DREAM WEBSITE
            </span>

            <h1
              className="display-2 fw-bold mt-4"
              style={{ color: "#FFFFFF" }}
            >
              Hi, I'm{" "}
              <span style={{ color: "#FF6B2C" }}>
                GARIMA
              </span>
            </h1>

            <h3
              className="mt-3"
              style={{
                color: "#E0E0E0",
                fontWeight: "600",
              }}
            >
              Creative UI/UX Designer & Frontend Developer
            </h3>

            <p
              className="mt-4"
              style={{
                color: "#A0A0A0",
                fontSize: "18px",
                lineHeight: "1.8",
                maxWidth: "550px",
              }}
            >
              I design beautiful, responsive and user-friendly websites
              using React, Bootstrap and modern web technologies.
              My goal is to build fast, clean and scalable applications.
            </p>

            <div className="mt-5 d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">

              <a
                href="#portfolio"
                className="btn px-5 py-3 rounded-pill"
                style={{
                  backgroundColor: "#FF6B2C",
                  color: "#fff",
                  fontWeight: "600",
                  border: "none",
                }}
              >
                View Portfolio
              </a>

              <a
                href="#contact"
                className="btn px-5 py-3 rounded-pill"
                style={{
                  border: "1px solid #444",
                  color: "#FFFFFF",
                  background: "transparent",
                }}
              >
                Hire Me
              </a>

            </div>

            {/* Social Icons */}

            <div
              className="mt-5 d-flex gap-4 justify-content-center justify-content-lg-start"
            >

              <a href="#" style={{ color: "#A0A0A0" }}>
                <i className="bi bi-facebook fs-3"></i>
              </a>

              <a href="#" style={{ color: "#A0A0A0" }}>
                <i className="bi bi-instagram fs-3"></i>
              </a>

              <a href="#" style={{ color: "#A0A0A0" }}>
                <i className="bi bi-linkedin fs-3"></i>
              </a>

              <a href="#" style={{ color: "#A0A0A0" }}>
                <i className="bi bi-github fs-3"></i>
              </a>

            </div>

            {/* Stats */}

            <div className="row mt-5 pt-4">

              <div className="col-4">
                <h2
                  className="fw-bold"
                  style={{ color: "#FFFFFF" }}
                >
                  3+
                </h2>

                <p style={{ color: "#A0A0A0" }}>
                  Years Experience
                </p>
              </div>

              <div className="col-4">
                <h2
                  className="fw-bold"
                  style={{ color: "#FFFFFF" }}
                >
                  120+
                </h2>

                <p style={{ color: "#A0A0A0" }}>
                  Projects
                </p>
              </div>

              <div className="col-4">
                <h2
                  className="fw-bold"
                  style={{ color: "#FFFFFF" }}
                >
                  80+
                </h2>

                <p style={{ color: "#A0A0A0" }}>
                  Clients
                </p>
              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="col-lg-6 text-center mt-5 mt-lg-0">

          <img
  src={profile}
  alt="Profile"
  className="img-fluid shadow"
  style={{
    width: "420px",
    height: "500px",
    objectFit: "cover",
    borderRadius: "30px",
  }}
/>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;