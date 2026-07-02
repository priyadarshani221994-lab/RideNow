function BookingForm() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Book Your Cab</h2>

      <input type="text" placeholder="Pickup Location" /><br /><br />

      <input type="text" placeholder="Drop Location" /><br /><br />

      <input type="date" /><br /><br />

      <input type="time" /><br /><br />

      <select>
        <option>Select Car</option>
        <option>Hatchback</option>
        <option>Sedan</option>
        <option>SUV</option>
      </select>

      <br /><br />

      <button>Search Cab</button>
    </div>
  );
}

export default BookingForm;