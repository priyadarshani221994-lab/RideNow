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
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Home</a>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Book Ride</a>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Driver</a>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Login</a>
      </div>
    </nav>
  );
}

export default Navbar;