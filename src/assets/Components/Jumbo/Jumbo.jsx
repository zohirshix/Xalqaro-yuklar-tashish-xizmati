import React, { useState } from "react";
import "./Jumbo.css";
import tonna from './Jumbo.img/tonna.jpg'
const Jumbo = () => {
  const [selected, setSelected] = useState("90 m³ (EURO)");

  const volumes = [
    "82 m³ (EURO)",
    "86 m³ (EURO)",
    "90 m³ (EURO)",
    "92 m³ (EURO)",
    "96 m³ (JUMBO)",
  ];

  return (
    <section className="jumbo">
      <div className="jumbo-left">
        
        <img src={tonna} alt="Euro Truck" className="jumbo-truck" />
        
      </div>

      <div className="jumbo-right">
        <h2 className="jumbo-title">Euro Truck</h2>
        <p className="jumbo-subtitle">
          Standard tented semi-trailer with flat floor
        </p>
        <p className="jumbo-desc">
          <em>Well-planned logistics can breathe new life into business!</em>
        </p>

        <div className="jumbo-volume">
          <span>Select volume:</span>
          <div className="jumbo-buttons">
            {volumes.map((v) => (
              <button
                key={v}
                className={`jumbo-btn ${selected === v ? "active" : ""}`}
                onClick={() => setSelected(v)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <p className="jumbo-note">
          Standard tented semi-trailer with flat floor
        </p>

        <ul className="jumbo-specs">
          <li>
            <span>Internal length:</span> <strong>13.6 m</strong>
          </li>
          <li>
            <span>Internal width:</span> <strong>2.45 m</strong>
          </li>
          <li>
            <span>Internal height:</span> <strong>2.7 m</strong>
          </li>
          <li>
            <span>Load capacity:</span> <strong>20-24 tonn</strong>
          </li>
        </ul>

        <button className="jumbo-order">Place order</button>
      </div>
    </section>
  );
};

export default Jumbo;
