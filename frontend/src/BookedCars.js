import React, { useEffect, useState } from "react";

function BookedCars() {
  const [bookedCars, setBookedCars] = useState([]);
  const [owners, setOwners] = useState([]);

  // Load booked cars from localStorage
  useEffect(() => {
    const cars = JSON.parse(localStorage.getItem("bookedCars")) || [];
    setBookedCars(cars);
  }, []);

  // Fetch all owners
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/owner/")
      .then((res) => res.json())
      .then((data) => setOwners(data))
      .catch((err) => console.error(err));
  }, []);

  // Find owner number by owner ID
  const getOwnerNumber = (ownerId) => {
    const owner = owners.find((o) => o.id === ownerId);
    return owner ? owner.phone_number : "Unavailable";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Booked Cars</h1>

      {bookedCars.length === 0 && <p>No cars booked yet!</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {bookedCars.map((car) => (
          <div
            key={car.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "300px",
            }}
          >
            <img
              src={car.image}
              alt={car.model}
              style={{ width: "100%", height: "200px" }}
            />

            <h3>
              {car.brand} {car.model}
            </h3>

            <p>Color: {car.color}</p>
            <p>Seats: {car.seats}</p>
            <p>Year: {car.year}</p>
            <p>Price per day: {car.price}₹</p>

            <strong style={{ color: "red" }}>Cash on delivery only..!</strong>

            <p style={{ marginTop: "10px" }}>For Booking:</p>

            <p>
              Owner Number:{" "}
              <strong style={{ color: "green" }}>
                {car.owner_number
                  ? car.owner_number
                  : getOwnerNumber(car.owner)}
              </strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookedCars;
