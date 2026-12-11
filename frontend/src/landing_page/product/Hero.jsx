import React from "react";

function Hero() {
  return (
    <>
      <div className="container">
        <div className="mt-5 text-center mb-5">
          <h1>Technology</h1>
          <h3 className="mt-3 text-muted fs-4  p-3">
            Sleek, modern and intuitive trading platforms
          </h3>
          <p className="mt-3 mb-5">
            Check out our{" "}
            <a href="" style={{ textDecoration: "none" }}>
              {" "}
              investment offerings{" "}
              <i className="fa-solid fa-circle-arrow-right"></i>
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Hero;
