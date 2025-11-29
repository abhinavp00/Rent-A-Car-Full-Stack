import React, { useEffect, useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import "./Home.css";
import "./CustHome.css";
import AboutUs from "./AboutUs";
import axios from "axios";

function Home() {

  const navigate = useNavigate();
  const [search, setSearch] = useState("");

 
  const [cars,setCars] =useState([]);
  const BASE_URL = "http://127.0.0.1:8000/api/car/";

  useEffect (()=>{
    const fetchCars =async () =>{
      try {
        const res = await axios.get(BASE_URL);
        setCars(res.data);
      }catch(err){
      console.error(err);
      }
    };
    fetchCars();
  },[]);

  const filteredCars = cars.filter((car) =>
    car.brand.toLowerCase().includes(search.toLowerCase())||
    car.model.toLowerCase().includes(search.toLowerCase())

  );
  const [showAboutUs,setShowAboutUs] = useState(false);

  // inside your Home component

const handleBook = (car) => {
  // Get already booked cars from localStorage
  const bookedCars = JSON.parse(localStorage.getItem("bookedCars")) || [];

  // Avoid duplicates if needed
  if (!bookedCars.find((c) => c.id === car.id)) {
    bookedCars.push(car);
    localStorage.setItem("bookedCars", JSON.stringify(bookedCars));
    alert(`${car.brand} ${car.model} booked successfully!`);
  } else {
    alert("This car is already booked!");
  }
};


  return (
    <div className="App">

      <nav className="navbar navbar-expand-lg navbar-dark bg-transparent fixed-top px-4 premium-nav">
        <div className="container-fluid">

          <h1 className="brand-text">
            Rent-A-Car <sub className="brand-sub">Anywhere Starts Here</sub>
          </h1>

         
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
              <li className="nav-item" onMouseEnter={()=> setShowAboutUs(true)}
                                       onMouseLeave={()=> setShowAboutUs(false)}
                                       >
                                        <a className="nav-link" href="#">About Us</a>
                                        {showAboutUs && (
                                            <div className="aboutus-popup"><AboutUs/></div>
                                        )}</li>
              <li className="nav-item"><Link className="nav-link" to="/bookedcar">Booked Cars</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/cprofile">Profile</Link></li>

            </ul>
          </div>

        </div>
      </nav>

    
      <header className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">

         
          <div className="search-box">
            <input
              type="text"
              placeholder="Search Your Dream Car..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

         
          <h1 className="hero-title">
            Your Adventure Starts With The Right Ride
          </h1>

          <p className="hero-subtitle">
            Luxury • Comfort • Performance
          </p>

        </div>
      </header>
      <hr/>
     <section className="car-section">
        <h1 className="car-title">Available Cars</h1>

        <div className="car-grid">
          {filteredCars.map((car) => (
            <div key={car.id} className="car-card">
              <img src={car.image} alt={car.model} className="car-img" style={{width:"500px",height:"300px"}}/>

              <h3>{car.brand} {car.model}</h3>
              <p>Color: <strong>{car.color}</strong></p>
              <p>Seats: <strong>{car.seats}</strong></p>
              <p>Year: <strong>{car.year}</strong></p>
              <p>Price per day: <strong>{car.price}₹</strong></p>
              
<button className="book-btn" onClick={() => handleBook(car)}>
  Book Now
</button>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
