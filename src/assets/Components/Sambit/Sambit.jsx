import React from "react";
import "./sambit.css";

export default function Sambit() {
  return (
    <div className="sambit-wrapper">
      <div className="sambit-container">


        <div className="sambit-shipping">
          <h1 className="sambit-title">Submit a request to know the shipping cost</h1>
          <p className="sambit-text">
            Our specialist will contact you to clarify the shipping details that may affect the price
          </p>
          <p className="sambit-subtext">
            By providing this information, you will receive a guaranteed price with no additional charges
          </p>


          <div className="sambit-icons">
            <div className="sambit-icon-item">
              <img
                src="https://www.wtlogistic.uz/assets/tarif1-BWBNfWj8.svg"
                alt="Loading place"
                className="sambit-icon-img"
              />
              <p>Loading place</p>
            </div>
            <div className="sambit-icon-item">
              <img
                src="https://www.wtlogistic.uz/assets/tarif2-ChLu3YzJ.svg"
                alt="Unloading place"
                className="sambit-icon-img"
              />
              <p>Unloading place</p>
            </div>
            <div className="sambit-icon-item">
              <img
                src="https://www.wtlogistic.uz/assets/tarif3-Tk8rf8pH.svg"
                alt="Delivery time"
                className="sambit-icon-img"
              />
              <p>Delivery time</p>
            </div>
            <div className="sambit-icon-item">
              <img
                src="https://www.wtlogistic.uz/assets/tarif4-DRdlg-HS.svg"
                alt="Cargo parameters"
                className="sambit-icon-img"
              />
              <p>Cargo parameters</p>
            </div>
          </div>
        </div>

        {/* ROUTES QISMI */}
        <div className="sambit-routes">
          <h2 className="sambit-routes-title">Our Routes</h2>
          <div className="sambit-routes-list">
            <div className="sambit-route-card">
              <h3>BAA → O’zbekiston</h3>
              <p>Reliable and fast delivery</p>
            </div>
            <div className="sambit-route-card">
              <h3>O’zbekiston → Rossiya</h3>
              <p>Reliable and fast delivery</p>
            </div>
            <div className="sambit-route-card">
              <h3>O’zbekiston → Turkiya</h3>
              <p>Reliable and fast delivery</p>
            </div>
            <div className="sambit-route-card">
              <h3>O’zbekiston → Qozog’iston</h3>
              <p>Reliable and fast delivery</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
