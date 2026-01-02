import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import "./App.css"; // Add your styles here
import ProtectedRoute from "./ProtectedRoute";
import Login from "./login";


// Sample Data
const places = [
  { id: 1, name: "Bukovel", location: "Bukovel", image: "https://traveller.talrop.works/media/web/05.jpg" },
  { id: 2, name: "Faroe Island", location:"Faroe Island Denmark", image: "https://traveller.talrop.works/media/web/05_5mqYL47.jpg" },
  { id: 3, name: "Australia", location: "Australia", image: "https://traveller.talrop.works/media/web/1_piTqwEz.jpg" },
  { id: 4, name: "Dubai", location: "Dubai beach", image: "https://traveller.talrop.works/media/web/1_1MyuFqH.jpg" },
  { id: 5, name: "Goa", location: "Goa Beach", image: "https://traveller.talrop.works/media/web/images.jpg" },
  { id: 6, name: "Lakshadweep", location: "Lakshadweep Beach", image: "https://traveller.talrop.works/media/web/1_HQOghsn.jpg" },
  { id: 7, name: "Maldives", location: "Maldives Island",image: "https://traveller.talrop.works/media/web/1_jAXLobq.jpg" },
  { id: 8, name: "Tokyo", location: "Tokyo Beach", image: "https://traveller.talrop.works/media/web/images_xaRGutW.jpg" },
  { id: 9, name: "Ladakh", location: "Ladakh", image: "https://traveller.talrop.works/media/web/05_Yfkmrgd.jpg" },
  { id: 10, name: "Manali", location: "Manali", image: "https://traveller.talrop.works/media/web/04_JOFPGa5.jpg" },
  // Add more places here...
];

// Header Component
const Header = () => (
  <header className="header">
    <div className="logo">moke.</div>
    <button className="login-button">Login</button>
  </header>
);

// Home Page Component
const Home = () => (
  <div className="home">
    <h1>Welcome</h1>
    <p>Explore the world around you</p>
    <div className="places-grid">
      {places.map((place) => (
        <Link to={`/place/${place.id}`} key={place.id} className="place-card">
          <img src={place.image} alt={place.name} />
          <h2>{place.name}</h2>
          <p>{place.location}</p>
        </Link>
      ))}
    </div>
  </div>
);

// Place Details Component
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

// App Component
const App = () => (
  <Router>
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/place/:id"
          element={
            <ProtectedRoute>
              <PlaceDetails />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  </Router>
);

export default App;