import React from "react";

function Blog() {
  const blogs = [
    {
      title: "Modern Web Design Trends in 2026",
      date: "July 15, 2026",
      author: "John Doe",
      image: "https://picsum.photos/600/400?random=11",
    },
    {
      title: "Why React is the Future of Frontend Development",
      date: "July 10, 2026",
      author: "John Doe",
      image: "https://picsum.photos/600/400?random=12",
    },
    {
      title: "Bootstrap vs Tailwind CSS",
      date: "July 5, 2026",
      author: "John Doe",
      image: "https://picsum.photos/600/400?random=13",
    },
  ];

  return (
    <section
      id="blog"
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
            Blog
          </h6>

          <h2
            className="fw-bold mt-3"
            style={{
              color: "#FFFFFF",
              fontSize: "48px",
            }}
          >
            Latest Articles
          </h2>

          <p
            style={{
              color: "#A0A0A0",
              maxWidth: "650px",
              margin: "20px auto",
              fontSize: "18px",
            }}
          >
            Sharing tutorials, experiences and the latest web development
            trends.
          </p>

        </div>

        <div className="row g-4">

          {blogs.map((blog, index) => (

            <div className="col-lg-4 col-md-6" key={index}>

              <div
                className="blog-card h-100"
                style={{
                  background: "#1A1A1A",
                  border: "1px solid #2D2D2D",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >

                <img
                  src={blog.image}
                  alt={blog.title}
                  style={{
                    width: "100%",
                    height: "230px",
                    objectFit: "cover",
                  }}
                />

                <div className="p-4">

                  <small
                    style={{
                      color: "#888888",
                    }}
                  >
                    {blog.date} • {blog.author}
                  </small>

                  <h4
                    className="mt-3 fw-bold"
                    style={{
                      color: "#FFFFFF",
                    }}
                  >
                    {blog.title}
                  </h4>

                  <p
                    className="mt-3"
                    style={{
                      color: "#A0A0A0",
                      lineHeight: "1.8",
                    }}
                  >
                    Learn modern development techniques, best practices and
                    design ideas for building beautiful web applications.
                  </p>

                  <button
                    className="btn mt-3 px-4 rounded-pill"
                    style={{
                      backgroundColor: "#FF6B2C",
                      color: "#FFFFFF",
                      border: "none",
                    }}
                  >
                    Read More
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

export default Blog;