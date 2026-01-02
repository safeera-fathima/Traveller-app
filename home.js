import React from "react";
import { Link } from "react-router-dom";
import places from "../data/places";
import "./Home.css";

const Home = () => (
  <div className="home">
    <h1>Welcome</h1>
    <p>Explore the world around you</p>
    <div className="places-grid">
      {places.map((place) => (
        <Link to={/place/${place.id}} key={place.id} className="place-card">
          <img src={place.image} alt={place.name} />
          <h2>{place.name}</h2>
          <p>{place.location}</p>
        </Link>
       ))}
    </div>
  </div>
);

export default Home;