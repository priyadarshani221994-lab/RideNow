import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "#0d6efd",
        color: "white",
      }}
    >
      <h2>🚖 RideNow</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>

        <Link to="/driver" style={{ color: "white", textDecoration: "none" }}>Driver</Link>

        <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</Link>

        <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;