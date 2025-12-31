import React, { useState } from "react";
import "./ContactForm.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // Add your API call here
  };

  return (
    <div className="contact-page-wrapper">
      {/* 3D Decorative Assets */}
      <div className="floating-shape shape-left"></div>
      <div className="floating-shape shape-right"></div>

      <div className="contact-card">
        <div className="badge">
          <span className="play-icon">▶</span> GET IN TOUCH
        </div>

        <h1 className="form-title">Ask anything from anywhere!</h1>

        <form onSubmit={handleSubmit} className="main-form">
          <div className="input-row">
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="E.g. Jhon"
                onChange={handleChange}
              />
            </div>
            <div className="input-group">
              <label>Email address</label>
              <input
                type="email"
                name="email"
                placeholder="info@"
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Let us know"
              rows="4"
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="button-container">
            <button type="submit" className="submit-button">
              <div className="icon-box">
                <span className="bolt-icon">⚡</span>
              </div>
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
