import hero from "../assets/hero.png";

function Hero() {
  return (
    <div
      style={{
        background: "linear-gradient(to right,#0d6efd,#4facfe)",
        color: "white",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "50px" }}>
            Book Your Ride
          </h1>

          <p
            style={{
              fontSize: "20px",
              margin: "20px 0",
            }}
          >
            Fast, Safe and Affordable Cab Service Across Bihar
          </p>

          <button
            style={{
              padding: "14px 28px",
              background: "#fff",
              color: "#0d6efd",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Book Now
          </button>
        </div>

        <div style={{ flex: 1, textAlign: "center" }}>
          <img
            src={hero}
            alt="Cab"
            style={{
              width: "420px",
              maxWidth: "100%",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;