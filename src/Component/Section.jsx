import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Section({ search }) {
  const [data, setdata] = useState([]);

  const filterData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setdata(data.products);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

  return (
    <>
            <div className="map d-flex flex-wrap justify-content-center gap-4 py-4">
        {filterData.map((item) => (
          <div
            key={item.id}
            className="card border-0 shadow"
            style={{
              width: "18rem",
              borderRadius: "16px",
              overflow: "hidden",
              transition: "0.3s ease",
            }}
           
          >
            <div
              style={{
                height: "220px",
                background: "#f8f9fa",
              }}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-100 h-100"
                style={{
                  objectFit: "contain",
                  padding: "15px",
                }}
              />
            </div>

            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-bold">{item.title}</h5>

              <p
                className="card-text text-muted"
                style={{
                  fontSize: "14px",
                  minHeight: "60px",
                }}
              >
                {item.description}
              </p>

              <div className="d-flex justify-content-between align-items-center mt-2">
                <span className="badge bg-success">
                  ⭐ {item.rating}
                </span>

                <h5 className="text-primary fw-bold mb-0">
                  ${item.price}
                </h5>
              </div>

              <div className="d-flex justify-content-between align-items-center mt-3">
                <Link
                  to={`/View-details/${item.id}`}
                  className="btn btn-primary w-100 rounded-pill fw-semibold"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}           
      </div>
    </>
  );
}

export default Section;