import React from "react";
import "./MiddleContent.css";

export default function MiddleContent() {
  return (
    <section className="middle-content">

      {/* Content */}
      <div className="middle-content-wrapper">

        <p className="middle-content-subtitle">
          Razorpay Magic Checkout
        </p>

        <div className="middle-content-title">
          It's Not Just A Checkout.It's Engineered Magic.
        </div>

        <button className="middle-content-button">
          Book Demo
        </button>
      </div>
    </section>
  );
}
