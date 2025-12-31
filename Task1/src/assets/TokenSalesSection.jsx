import React, { useEffect, useState } from "react";
import "./TokenSalesSection.css";

const TokenSalesSection = () => {
  const [time, setTime] = useState({
    days: 48,
    hours: 15,
    minutes: 57,
    seconds: 30,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="token-section">
      {/* LEFT CARD */}
      <div className="card">
        <h2>Token sales progress</h2>

        <div className="top-info">
          <div>
            <span>TOTAL COIN</span>
            <p>3,499,000</p>
          </div>
          <div className="right">
            <span>RAISED</span>
            <p>5,723 COIN</p>
          </div>
        </div>

        <div className="progress">
          <div className="progress-fill"></div>
          <div className="progress-dot"></div>
        </div>

        <div className="caps">
          <div>
            <span>SOFT CAP</span>
            <p className="blue">57,000</p>
          </div>
          <div className="right">
            <span>HARD CAP</span>
            <p className="blue">2,500,000</p>
          </div>
        </div>

        <p className="ends">Token sale ends in:</p>

        <div className="timer">
          {time.days} : {time.hours} : {time.minutes} : {time.seconds}
        </div>

        <button className="cta">REGISTER & BUY TOKEN</button>
      </div>

      {/* RIGHT CARD */}
      <div className="card">
        <h2>Sales information</h2>

        <div className="info-row">
          <span>PUBLIC SALES START IN</span>
          <strong>JANUARY 01, 2025</strong>
        </div>
        <div className="info-row">
          <span>SALE ENDS</span>
          <strong>DECEMBER 30, 2026</strong>
        </div>
        <div className="info-row">
          <span>TOKEN SUPPLY</span>
          <strong>499,000,000</strong>
        </div>
        <div className="info-row">
          <span>T. ALLOCATED FOR ICO</span>
          <strong>299,000,000</strong>
        </div>
        <div className="info-row">
          <span>HARD CAP</span>
          <strong>JANUARY 01, 2025</strong>
        </div>
        <div className="info-row">
          <span>SOFT CAP</span>
          <strong>JANUARY 01, 2025</strong>
        </div>
        <div className="info-row">
          <span>TOKEN VALUE</span>
          <strong>JANUARY 01, 2025</strong>
        </div>
        <div className="info-row">
          <span>ACCEPTED</span>
          <strong className="blue">ETH, BTC, SHIV, CRT</strong>
        </div>
      </div>
    </section>
  );
};

export default TokenSalesSection;
