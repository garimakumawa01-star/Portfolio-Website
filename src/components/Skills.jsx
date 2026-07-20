import React from "react";

function Skills() {
  const skills = [
    { name: "HTML", value: 95 },
    { name: "CSS", value: 90 },
    { name: "JavaScript", value: 88 },
    { name: "React JS", value: 92 },
    { name: "Bootstrap", value: 90 },
    { name: "Node JS", value: 80 },
  ];

  return (
    <section
      id="skills"
      className="py-5"
      style={{ backgroundColor: "#161616" }}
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
            Skills
          </h6>

          <h2
            className="fw-bold mt-3"
            style={{
              color: "#FFFFFF",
              fontSize: "48px",
            }}
          >
            My Technical Skills
          </h2>

          <p
            style={{
              color: "#A0A0A0",
              maxWidth: "650px",
              margin: "20px auto 0",
              fontSize: "18px",
            }}
          >
            Technologies and tools I use to build modern, responsive and
            high-performance web applications.
          </p>

        </div>

        <div className="row align-items-center">

          {/* Left Side */}

          <div className="col-lg-6 mb-5">

            <h3
              className="fw-bold mb-4"
              style={{
                color: "#FFFFFF",
              }}
            >
              Professional Skills
            </h3>

            <p
              style={{
                color: "#A0A0A0",
                lineHeight: "1.8",
              }}
            >
              I specialize in creating fast, responsive and modern web
              applications using React, JavaScript and Bootstrap.
            </p>

            <p
              style={{
                color: "#A0A0A0",
                lineHeight: "1.8",
              }}
            >
              My goal is to deliver clean code, beautiful interfaces and the
              best user experience possible.
            </p>

            <a
              href="#contact"
              className="btn mt-4 px-5 py-3 rounded-pill"
              style={{
                backgroundColor: "#FF6B2C",
                color: "#FFFFFF",
                border: "none",
                fontWeight: "600",
              }}
            >
              Hire Me
            </a>

          </div>

          {/* Right Side */}

          <div className="col-lg-6">

            {skills.map((skill, index) => (

              <div className="mb-4" key={index}>

                <div className="d-flex justify-content-between mb-2">

                  <span
                    style={{
                      color: "#FFFFFF",
                      fontWeight: "600",
                    }}
                  >
                    {skill.name}
                  </span>

                  <span
                    style={{
                      color: "#FF6B2C",
                      fontWeight: "600",
                    }}
                  >
                    {skill.value}%
                  </span>

                </div>

                <div
                  style={{
                    backgroundColor: "#2A2A2A",
                    height: "10px",
                    borderRadius: "50px",
                    overflow: "hidden",
                  }}
                >

                  <div
                    className="skill-progress"
                    style={{
                      width: `${skill.value}%`,
                      backgroundColor: "#FF6B2C",
                      height: "100%",
                      borderRadius: "50px",
                    }}
                  ></div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;