import React from "react";

function Portfolio() {
  const projects = [
    {
      title: "Portfolio Website",
      category: "Web Development",
      image: "https://picsum.photos/600/400?random=1",
    },
    {
      title: "E-Commerce Website",
      category: "React Project",
      image: "https://picsum.photos/600/400?random=2",
    },
    {
      title: "Dashboard UI",
      category: "UI / UX Design",
      image: "https://picsum.photos/600/400?random=3",
    },
    {
      title: "Restaurant Website",
      category: "Bootstrap",
      image: "https://picsum.photos/600/400?random=4",
    },
    {
      title: "Travel Website",
      category: "Frontend",
      image: "https://picsum.photos/600/400?random=5",
    },
    {
      title: "Agency Landing Page",
      category: "React",
      image: "https://picsum.photos/600/400?random=6",
    },
  ];

  return (
    <section
      id="portfolio"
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
            Portfolio
          </h6>

          <h2
            className="fw-bold mt-3"
            style={{
              color: "#FFFFFF",
              fontSize: "48px",
            }}
          >
            My Latest Projects
          </h2>

          <p
            style={{
              color: "#A0A0A0",
              maxWidth: "650px",
              margin: "20px auto 0",
              fontSize: "18px",
            }}
          >
            A collection of projects built with modern web technologies,
            focusing on performance, clean UI and user experience.
          </p>

        </div>

        {/* Projects */}

        <div className="row g-4">

          {projects.map((project, index) => (

            <div className="col-md-6 col-lg-4" key={index}>

              <div
                className="portfolio-card h-100"
                style={{
                  background: "#1E1E1E",
                  border: "1px solid #2E2E2E",
                  borderRadius: "20px",
                  overflow: "hidden",
                  transition: ".35s",
                }}
              >

                <img
                  src={project.image}
                  alt={project.title}
                  className="img-fluid"
                  style={{
                    width: "100%",
                    height: "230px",
                    objectFit: "cover",
                  }}
                />

                <div className="p-4">

                  <h4
                    className="fw-bold"
                    style={{ color: "#FFFFFF" }}
                  >
                    {project.title}
                  </h4>

                  <p
                    style={{
                      color: "#A0A0A0",
                    }}
                  >
                    {project.category}
                  </p>

                  <button
                    className="btn rounded-pill mt-2 px-4"
                    style={{
                      backgroundColor: "#FF6B2C",
                      color: "#FFFFFF",
                      border: "none",
                    }}
                  >
                    View Project
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Portfolio;