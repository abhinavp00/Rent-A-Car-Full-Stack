import React, { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import "./Home.css";
import AboutUs from "./AboutUs";

function Home() {

  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Sample car names (you can replace with actual API data)
  const data = [];

  const filteredData = data.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );
  const [showAboutUs,setShowAboutUs] = useState(false);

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
              <li className="nav-item"><Link className="nav-link" to="/addcar">ADD CARS</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/oprofile">Profile</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/reg">LogOut</Link> </li>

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

        
          <ul className="search-results">
            {filteredData.map((item, index) => (
              <li key={index} className="search-item">{item}</li>
            ))}
          </ul>

        </div>
      </header>

    </div>
  );
}

export default Home;
