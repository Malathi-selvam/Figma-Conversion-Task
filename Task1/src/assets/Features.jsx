import React from "react";
import "./Features.css";
function Features() {
  return (
    <>
      <h1 style={{ display: "flex", justifyContent: "center" }}>
        Most PowerFull & Optimise Solution
      </h1>
      <br />
      <br />
      <div className="feature-containers">
        <section className="cards-wrapper">
          <div className="card">
            <img src="feature1.png" alt="Feature 2" />
            <h3>Lower Tansaction Fee</h3>
            <p>
              A decentralized all-in-one platform <br />
              accessible to consumers and brands with
              <br />
              lower transaction fees & Operational costs
            </p>
          </div>

          <div className="card">
            <img src="feature2.png" alt="Feature 2" />
            <h3>C2C Transaction</h3>
            <p>
              A decentralized all-in-one platform <br />
              accessible to consumers and brands with
              <br />
              lower transaction fees & Operational costs
            </p>
          </div>
          <div className="card">
            <img src="feature3.png" alt="Feature 2" />
            <h3>Secure&Flexibility</h3>
            <p>
              A decentralized all-in-one platform <br />
              accessible to consumers and brands with
              <br />
              lower transaction fees & Operational costs
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
export default Features;
