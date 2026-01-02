import React from "react";
import { useParams } from "react-router-dom";
import places from "../data/places";
import "./PlaceDetails.css";

const PlaceDetails = () => {
  const { id } = useParams();
  const place = places.find((p) => p.id === parseInt(id));

  if (!place) return <div>Place not found</div>;

  return (
    <div className="place-details">
      <h1>{place.name}</h1>
      <p>{place.location}</p>
      <div className="place-images">
        <img src={place.image} alt={place.name} />
        {/* Add more images here */}
      </div>
      <div className="place-description">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
      </div>
    </div>
  );
};

export default PlaceDetails;