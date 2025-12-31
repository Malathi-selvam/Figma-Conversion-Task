import React from "react";
import "./Roadmap.css";

const Roadmap = () => {
  return (
    <section className="roadmap-section">
      {/* LEFT CONTENT */}
      <div className="roadmap-left">
        <span className="roadmap-tag">ROADMAP</span>
        <h1>
          Timeline about details
          <br />
          funding & development
          <br />
          goal.
        </h1>
      </div>

      {/* CENTER IMAGE */}
      <div className="roadmap-center">
        <img src="Time-line-img.png" alt="Roadmap globe" />
      </div>

      {/* RIGHT TIMELINE */}
      <div className="roadmap-right">
        <div className="timeline">
          <div className="timeline-item active">
            <span className="date">JANUARY 01, 2025</span>
            <p>
              Creation of the idea of
              <br />
              Iconic project
            </p>
          </div>

          <div className="timeline-item">
            <span className="date">JANUARY 21, 2025</span>
            <p>
              Start of ICO project
              <br />
              worldwide
            </p>
          </div>

          <div className="timeline-item">
            <span className="date">JANUARY 21, 2025</span>
            <p>
              Launch of the tutorial
              <br />
              and resource
            </p>
          </div>

          <div className="timeline-item">
            <span className="date">JANUARY 21, 2025</span>
            <p>
              Launch of crypto
              <br />
              converter
            </p>
          </div>

          <div className="timeline-item">
            <span className="date">JANUARY 21, 2025</span>
            <p>
              Launch of Iconic mobile
              <br />
              (iOS)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
