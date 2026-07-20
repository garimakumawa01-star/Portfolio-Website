import React from "react";

function About() {
  return (
    <section
      id="about"
      className="py-5"
      style={{
        backgroundColor: "#161616",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          {/* Image */}
          <div className="col-lg-5 text-center mb-5 mb-lg-0">
            <img
              src="https://yt3.googleusercontent.com/YGMeFv2kogrM0cNAyI7N1HJoq0IcoA4ZmImE6GkHWpn0Ea6AxLWeSeTuyEySjemxq567G9uQEdo=s900-c-k-c0x00ffffff-no-rj"
              alt="About"
              className="img-fluid shadow"
              style={{
                borderRadius: "25px",
                border: "2px solid #2c2c2c",
              }}
            />
          </div>

          <div className="col-lg-7">

            <h6
              style={{
                color: "#FF6B2C",
                fontWeight: "700",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              About Me
            </h6>

            <h2
              className="fw-bold mt-3 mb-4"
              style={{
                color: "#FFFFFF",
                fontSize: "48px",
              }}
            >
              I'm a Creative
              <span style={{ color: "#FF6B2C" }}>
                {" "}Web Developer
              </span>
            </h2>

            <p
              style={{
                color: "#A0A0A0",
                fontSize: "18px",
                lineHeight: "1.9",
              }}
            >
              I create modern, responsive and high-performance websites
              using React, Bootstrap and the latest web technologies.
              I enjoy building clean user interfaces with smooth user
              experiences and scalable architecture.
            </p>


            <div className="row g-4 mt-4">

              <div className="col-md-6">
                <div
                  className="p-4 h-100"
                  style={{
                    background: "#1E1E1E",
                    border: "1px solid #333",
                    borderRadius: "20px",
                  }}
                >
                  <h2
                    style={{
                      color: "#FF6B2C",
                      fontWeight: "700",
                    }}
                  >
                    3+
                  </h2>

                  <p
                    style={{
                      color: "#CFCFCF",
                      marginBottom: 0,
                    }}
                  >
                    Years Experience
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div
                  className="p-4 h-100"
                  style={{
                    background: "#1E1E1E",
                    border: "1px solid #333",
                    borderRadius: "20px",
                  }}
                >
                  <h2
                    style={{
                      color: "#FF6B2C",
                      fontWeight: "700",
                    }}
                  >
                    120+
                  </h2>

                  <p
                    style={{
                      color: "#CFCFCF",
                      marginBottom: 0,
                    }}
                  >
                    Projects Completed
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div
                  className="p-4 h-100"
                  style={{
                    background: "#1E1E1E",
                    border: "1px solid #333",
                    borderRadius: "20px",
                  }}
                >
                  <h2
                    style={{
                      color: "#FF6B2C",
                      fontWeight: "700",
                    }}
                  >
                    80+
                  </h2>

                  <p
                    style={{
                      color: "#CFCFCF",
                      marginBottom: 0,
                    }}
                  >
                    Happy Clients
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div
                  className="p-4 h-100"
                  style={{
                    background: "#1E1E1E",
                    border: "1px solid #333",
                    borderRadius: "20px",
                  }}
                >
                  <h2
                    style={{
                      color: "#FF6B2C",
                      fontWeight: "700",
                    }}
                  >
                    15+
                  </h2>

                  <p
                    style={{
                      color: "#CFCFCF",
                      marginBottom: 0,
                    }}
                  >
                    Awards Won
                  </p>
                </div>
              </div>

            </div>

            {/* Button */}

            <a
              href="#"
              className="btn mt-5 px-5 py-3 rounded-pill"
              style={{
                backgroundColor: "#FF6B2C",
                color: "#fff",
                fontWeight: "600",
              }}
            >
              Download Resume
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;