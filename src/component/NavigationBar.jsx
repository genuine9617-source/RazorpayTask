export default function NavigationBar({ onCODClick }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        left: "50%",
        transform: "translateX(-50%)",
        width: "80%",
        background: "#fff",
        padding: "0.8rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        zIndex: 100,
      }}
    >
      {/* LEFT */}
      <div style={{ display: "flex", gap: "2rem" }}>
        <button style={btn}>Boost Conversion</button>
        <button style={btn} onClick={onCODClick}>
          COD Control
        </button>
        <button style={btn}>Improve Purchase Intent</button>
        <button style={btn}>Build Loyalty</button>
      </div>

      {/* RIGHT */}
      <div style={{ display: "flex", gap: "1rem" }}>
        <button style={outlineBtn}>Book Demo</button>
        <button style={solidBtn}>Get Started →</button>
      </div>
    </div>
  );
}

const btn = {
  background: "transparent",
  border: "none",
  fontSize: "1rem",
  cursor: "pointer",
};

const outlineBtn = {
  border: "2px solid #4169E1",
  background: "#fff",
  padding: "0.5rem 1rem",
};

const solidBtn = {
  background: "#4169E1",
  color: "#fff",
  border: "none",
  padding: "0.5rem 1rem",
};
