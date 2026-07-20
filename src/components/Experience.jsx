import React from "react";

function Experience() {
  const experience = [
    {
      year: "2025 - Present",
      title: "Senior Frontend Developer",
      company: "Creative Studio",
      description:
        "Developing modern React applications, improving performance and creating beautiful user experiences.",
    },
    {
      year: "2024 - 2025",
      title: "React Developer",
      company: "Tech Solutions",
      description:
        "Built responsive web applications using React, Bootstrap and REST APIs.",
    },
    {
      year: "2023 - 2024",
      title: "UI / UX Designer",
      company: "Design Agency",
      description:
        "Designed modern user interfaces, prototypes and responsive website layouts.",
    },
    {
      year: "2022 - 2023",
      title: "Web Designer",
      company: "Freelancer",
      description:
        "Created websites for clients using HTML, CSS, JavaScript and Bootstrap.",
    },
  ];

  return (
    <section
      id="experience"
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
            Experience
          </h6>

          <h2
            className="fw-bold mt-3"
            style={{
              color: "#FFFFFF",
              fontSize: "48px",
            }}
          >
            My Journey
          </h2>

          <p
            style={{
              color: "#A0A0A0",
              maxWidth: "650px",
              margin: "20px auto 0",
              fontSize: "18px",
            }}
          >
            My professional experience and the journey that helped me grow as
            a developer and designer.
          </p>

        </div>

        {/* Experience Cards */}

        <div className="row g-4">

          {experience.map((item, index) => (

            <div className="col-md-6" key={index}>

              <div
                className="experience-card h-100 p-4"
                style={{
                  background: "#1A1A1A",
                  border: "1px solid #2D2D2D",
                  borderRadius: "20px",
                  transition: ".35s",
                }}
              >

                <span
                  className="badge px-3 py-2 mb-4"
                  style={{
                    backgroundColor: "#FF6B2C",
                    color: "#FFFFFF",
                    fontSize: "14px",
                  }}
                >
                  {item.year}
                </span>

                <h3
                  className="fw-bold"
                  style={{
                    color: "#FFFFFF",
                  }}
                >
                  {item.title}
                </h3>

                <h6
                  style={{
                    color: "#FF6B2C",
                    marginTop: "10px",
                  }}
                >
                  {item.company}
                </h6>

                <p
                  className="mt-3"
                  style={{
                    color: "#A0A0A0",
                    lineHeight: "1.8",
                  }}
                >
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;