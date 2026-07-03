function BookingForm() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "-50px",
        marginBottom: "50px",
      }}
    >
      <div
        style={{
          width: "420px",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Book Your Ride
        </h2>

        <input
          type="text"
          placeholder="Pickup Location"
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Drop Location"
          style={inputStyle}
        />

        <input
          type="date"
          style={inputStyle}
        />

        <input
          type="time"
          style={inputStyle}
        />

        <select style={inputStyle}>
          <option>Select Car</option>
          <option>Hatchback</option>
          <option>Sedan</option>
          <option>SUV</option>
        </select>

        <button
          style={{
            width: "100%",
            padding: "12px",
            background: "#0d6efd",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Search Ride
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "15px",
  boxSizing: "border-box",
};

export default BookingForm;