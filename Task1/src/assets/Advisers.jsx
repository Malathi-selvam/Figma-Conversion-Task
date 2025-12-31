import React from "react";
import "./Advisers.css";
function Advisers() {
  return (
    <>
      <h5 style={{ display: "flex", justifyContent: "center" }}>
        {" "}
        Our advisers
      </h5>
      <br />
      <br />
      <h2 style={{ display: "flex", justifyContent: "center" }}>
        Meet with Our Avengers
      </h2>
      <div className="adviser-container">
        <div>
          <img src="Founder.png" style={{ width: "250px", height: "250px" }} />
          <h6>Founder</h6>
          <h5>Javier C.Emerson</h5>
        </div>
        <div>
          <img src="Ceo.png" style={{ width: "250px", height: "250px" }} />
          <h6>CEO</h6>
          <h5>Diego H.RedMond</h5>
        </div>
        <div>
          <img
            src="HeadAdviser.png"
            style={{ width: "250px", height: "250px" }}
          />
          <h6>Head Adviser</h6>
          <h5>Julian T.Beaumount</h5>
        </div>
      </div>
    </>
  );
}
export default Advisers;
