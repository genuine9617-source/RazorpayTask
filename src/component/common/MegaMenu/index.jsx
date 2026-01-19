import { useState } from "react";
import "./index.css";

export default function MegaMenu() {
  return (
    <div className="mega-menu">
      <div className="menu-column">
        <h4>ACCEPT PAYMENTS ONLINE</h4>
        <MenuItem
          title="Payment Aggregator"
          desc="Accepting payments made easy"
        />
        <MenuItem title="Payment Gateway" desc="Payments on website & app" />
        <MenuItem title="Payment Links" desc="Create & send payment links" />
        <MenuItem title="Payment Pages" desc="Personalized payment pages" />
        <MenuItem title="Webstore" badge="NEW" />
        <MenuItem title="QR Codes" />
      </div>

      <div className="menu-column">
        <h4>&nbsp;</h4>
        <MenuItem title="UPI Payments" badge="NEW" />
        <MenuItem title="Magic Checkout" badge="NEW" />
        <MenuItem title="Subscriptions" />
        <MenuItem title="Instant Settlement" />
        <MenuItem title="Optimizer" />
      </div>

      <div className="menu-column">
        <h4>ACCEPT PAYMENTS OFFLINE</h4>
        <MenuItem title="Razorpay POS" badge="NEW" />

        <h4 style={{ marginTop: 24 }}>INTERNATIONAL</h4>
        <MenuItem title="International Payments" />
        <MenuItem title="International Bank Transfers" />
      </div>
    </div>
  );
}

function MenuItem({ title, desc, badge }) {
  return (
    <div className="menu-item">
      <div className="menu-title">
        {title}
        {badge && <span className="badge">{badge}</span>}
      </div>
      {desc && <p>{desc}</p>}
    </div>
  );
}
