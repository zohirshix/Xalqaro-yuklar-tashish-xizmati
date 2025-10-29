import React from "react";
import './WTL.css'
import Oqtrack from './WTL.img/oqtrack.jpg'
import Sariq from './WTL.img/sariq.jpg'
import Tracklar from './WTL.img/tracklar.jpg'
const WTL = () => {
  return (
    <section className="wtl-cards">
      <div className="wtl-card">
        <h2 className="wtl-title">Delivery from Europe</h2>
        <img
          src={Sariq}
          alt="Europe Truck"
          className="wtl-img"
        />
        <p className="wtl-text">
          Reliable logistics services for fast and secure deliveries from Europe.
        </p>
        <a href="#" className="wtl-btn">
          Order now
        </a>
      </div>

      <div className="wtl-card">
        <h2 className="wtl-title">Cargo Transportation from Russia</h2>
        <img
          src={Tracklar}
          alt="Russia Truck"
          className="wtl-img"
        />
        <p className="wtl-text">
          Fast and reliable delivery of all types of cargo from Russia to Uzbekistan.
        </p>
        <a href="#" className="wtl-btn">
          Order now
        </a>
      </div>

      <div className="wtl-card">
        <h2 className="wtl-title">Cargo Transportation from Kazakhstan</h2>
        <img
          src={Oqtrack}
          alt="Kazakhstan Truck"
          className="wtl-img"
        />
        <p className="wtl-text">
          Fast and affordable cargo delivery from Kazakhstan to Uzbekistan.
        </p>
        <a href="#" className="wtl-btn">
          Order now
        </a>
      </div>
    </section>
  );
};

export default WTL;
