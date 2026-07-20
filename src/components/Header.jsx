import React from "react";

function Header() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top"
      style={{
        backgroundColor: "#0D0D0D",
        borderBottom: "1px solid #222",
        padding: "18px 0",
      }}
    >
      <div className="container">

        <a
          className="navbar-brand fw-bold fs-3"
          href="#hero"
          style={{
            color: "#FFFFFF",
            letterSpacing: "1px",
          }}
        >
          GK <span style={{ color: "#FF6B2C" }}>ENTERPRISE</span>
        </a>


        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>


        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item mx-2">
              <a
                className="nav-link"
                href="#hero"
                style={{ color: "#CCCCCC" }}
              >
                Home
              </a>
            </li>

            <li className="nav-item mx-2">
              <a
                className="nav-link"
                href="#about"
                style={{ color: "#CCCCCC" }}
              >
                About
              </a>
            </li>

            <li className="nav-item mx-2">
              <a
                className="nav-link"
                href="#services"
                style={{ color: "#CCCCCC" }}
              >
                Services
              </a>
            </li>

            <li className="nav-item mx-2">
              <a
                className="nav-link"
                href="#portfolio"
                style={{ color: "#CCCCCC" }}
              >
                Portfolio
              </a>
            </li>

            <li className="nav-item mx-2">
              <a
                className="nav-link"
                href="#contact"
                style={{ color: "#CCCCCC" }}
              >
                Contact
              </a>
            </li>

 
            <li className="nav-item ms-lg-4">
              <a
                href="#contact"
                className="btn rounded-pill px-4 py-2"
                style={{
                  backgroundColor: "#FF6B2C",
                  color: "#fff",
                  fontWeight: "600",
                  border: "none",
                }}
              >
                Hire Me →
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;