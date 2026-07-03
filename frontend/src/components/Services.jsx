import CarCard from "./CarCard";

import hatchback from "../assets/hatchback.jpg";
import sedan from "../assets/sedan.jpg";
import suv from "../assets/suv.jpg";

function Services() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Our Cab Services</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <CarCard
          title="Hatchback"
          price="₹10/km"
          image={hatchback}
        />

        <CarCard
          title="Sedan"
          price="₹15/km"
          image={sedan}
        />

        <CarCard
          title="SUV"
          price="₹20/km"
          image={suv}
        />
      </div>
    </div>
  );
}

export default Services;