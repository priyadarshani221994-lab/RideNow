function CarCard({ title, price, image }) {
  return (
    <div
      style={{
        width: "300px",
        background: "#fff",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        transition: "0.3s",
      }}
    >
      <img
        src={image}
        alt={title}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "20px" }}>
        <h3>{title}</h3>

        <p
          style={{
            color: "#0d6efd",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          {price}
        </p>

        <button
          style={{
            width: "100%",
            padding: "12px",
            background: "#0d6efd",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default CarCard;