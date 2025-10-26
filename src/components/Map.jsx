// components/Map.jsx
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import Navbar from './navbar';
import Footer from './Footer';
import 'leaflet/dist/leaflet.css';
import './Style/Map.css';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// Custom icons with emojis
const createCustomIcon = (color, emoji) => L.divIcon({
  html: `<div style="
    background-color: ${color}; 
    width: 35px; 
    height: 35px; 
    border-radius: 50%; 
    border: 3px solid white; 
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    display: flex; 
    align-items: center; 
    justify-content: center;
    font-size: 14px;
    font-weight: bold;
  ">${emoji}</div>`,
  className: 'custom-marker',
  iconSize: [35, 35],
  iconAnchor: [17, 17],
});

const locationIcons = {
  hospital: createCustomIcon('#dc3545', '🏥'),
  bank: createCustomIcon('#28a745', '🏦'),
  bus_station: createCustomIcon('#007bff', '🚌'),
  railway_station: createCustomIcon('#6f42c1', '🚆'),
  user: createCustomIcon('#ff6b35', '📍')
};

function LocationUpdater({ center }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, 15);
    }
  }, [center, map]);

  return null;
}

function Map() {
  const [userLocation, setUserLocation] = useState([40.7128, -74.0060]);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingPlaces, setIsLoadingPlaces] = useState(false);

  // Fetch real nearby places using Overpass API
  const fetchNearbyPlaces = async (lat, lng) => {
    setIsLoadingPlaces(true);
    try {
      const radius = 2000; // 2km radius
      
      // Overpass API query to get hospitals, banks, bus stations, railway stations
      const overpassQuery = `
        [out:json][timeout:25];
        (
          node["amenity"="hospital"](around:${radius},${lat},${lng});
          node["amenity"="bank"](around:${radius},${lat},${lng});
          node["amenity"="bus_station"](around:${radius},${lat},${lng});
          node["railway"="station"](around:${radius},${lat},${lng});
          way["amenity"="hospital"](around:${radius},${lat},${lng});
          way["amenity"="bank"](around:${radius},${lat},${lng});
          way["amenity"="bus_station"](around:${radius},${lat},${lng});
          way["railway"="station"](around:${radius},${lat},${lng});
        );
        out center;
      `;

      const response = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: 'data=' + encodeURIComponent(overpassQuery)
      });

      if (response.ok) {
        const data = await response.json();
        processOverpassData(data.elements);
      } else {
        throw new Error('Failed to fetch places');
      }
    } catch (error) {
      console.error('Error fetching places:', error);
      // Fallback to sample data
      generateSamplePlaces(lat, lng);
    } finally {
      setIsLoadingPlaces(false);
    }
  };

  // Process Overpass API data
  const processOverpassData = (elements) => {
    const places = elements.map(element => {
      // Determine place type
      let type = 'unknown';
      if (element.tags?.amenity === 'hospital') type = 'hospital';
      else if (element.tags?.amenity === 'bank') type = 'bank';
      else if (element.tags?.amenity === 'bus_station') type = 'bus_station';
      else if (element.tags?.railway === 'station') type = 'railway_station';

      // Get coordinates
      let lat, lng;
      if (element.type === 'node') {
        lat = element.lat;
        lng = element.lon;
      } else if (element.type === 'way' && element.center) {
        lat = element.center.lat;
        lng = element.center.lon;
      } else {
        return null;
      }

      return {
        id: element.id,
        name: element.tags?.name || `Unnamed ${type.replace('_', ' ')}`,
        type: type,
        position: [lat, lng],
        address: element.tags?.['addr:street'] || 'Address not available',
        phone: element.tags?.phone || 'Phone not available'
      };
    }).filter(place => place !== null && place.type !== 'unknown');

    setNearbyPlaces(places);
  };

  // Fallback sample data generator
  const generateSamplePlaces = (lat, lng) => {
    const samplePlaces = [
      // Hospitals
      { id: 1, name: "General Hospital", type: "hospital", position: [lat + 0.005, lng + 0.005], address: "123 Medical Drive", phone: "(555) 123-4567" },
      { id: 2, name: "Community Medical Center", type: "hospital", position: [lat + 0.003, lng - 0.004], address: "456 Health Avenue", phone: "(555) 123-4568" },
      
      // Banks
      { id: 3, name: "City National Bank", type: "bank", position: [lat - 0.004, lng + 0.003], address: "789 Finance Street", phone: "(555) 123-4569" },
      { id: 4, name: "Community Credit Union", type: "bank", position: [lat - 0.002, lng - 0.005], address: "321 Money Lane", phone: "(555) 123-4570" },
      
      // Bus Stations
      { id: 5, name: "Central Bus Terminal", type: "bus_station", position: [lat + 0.006, lng - 0.002], address: "654 Transit Road", phone: "(555) 123-4571" },
      { id: 6, name: "Downtown Bus Depot", type: "bus_station", position: [lat - 0.005, lng + 0.006], address: "987 Travel Avenue", phone: "(555) 123-4572" },
      
      // Railway Stations
      { id: 7, name: "Central Railway Station", type: "railway_station", position: [lat + 0.007, lng + 0.001], address: "147 Train Street", phone: "(555) 123-4573" },
      { id: 8, name: "Metro Rail Depot", type: "railway_station", position: [lat - 0.006, lng - 0.003], address: "258 Railroad Avenue", phone: "(555) 123-4574" }
    ];

    setNearbyPlaces(samplePlaces);
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userPos = [position.coords.latitude, position.coords.longitude];
          setUserLocation(userPos);
          setIsLoading(false);
          fetchNearbyPlaces(userPos[0], userPos[1]);
        },
        (error) => {
          console.log("Using default location");
          setIsLoading(false);
          fetchNearbyPlaces(userLocation[0], userLocation[1]);
        }
      );
    } else {
      setIsLoading(false);
      fetchNearbyPlaces(userLocation[0], userLocation[1]);
    }
  }, []);

  const categories = [
    { id: 'hospital', name: 'Hospitals', color: '#dc3545', emoji: '🏥' },
    { id: 'bank', name: 'Banks', color: '#28a745', emoji: '🏦' },
    { id: 'bus_station', name: 'Bus Stations', color: '#007bff', emoji: '🚌' },
    { id: 'railway_station', name: 'Railway Stations', color: '#6f42c1', emoji: '🚆' }
  ];

  const getPlacesByType = (type) => {
    return nearbyPlaces.filter(place => place.type === type);
  };

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="map-loading">
          <div className="loading-content">
            <h2>📍 Finding Your Location...</h2>
            <p>Please allow location access to see nearby places</p>
            <div className="spinner"></div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="map-page">
        {/* Sidebar */}
        <div className="map-sidebar">
          <div className="sidebar-header">
            <h2>📍 Nearby Places</h2>
            <p>Found {nearbyPlaces.length} places near you</p>
            
            {isLoadingPlaces && (
              <div className="loading-places">
                <div className="small-spinner"></div>
                Loading nearby places...
              </div>
            )}
          </div>

          {/* Category Summary */}
          <div className="category-summary">
            {categories.map(category => {
              const count = getPlacesByType(category.id).length;
              return (
                <div key={category.id} className="category-badge" style={{ borderColor: category.color }}>
                  <span className="category-emoji">{category.emoji}</span>
                  <span className="category-name">{category.name}</span>
                  <span className="category-count">{count}</span>
                </div>
              );
            })}
          </div>

          {/* Places List */}
          <div className="locations-list">
            <div className="locations-container">
              {/* User Location */}
              <div className="location-card user-location">
                <div className="location-type-indicator" style={{ backgroundColor: '#ff6b35' }}></div>
                <div className="location-info">
                  <h4>📍 Your Location</h4>
                  <p className="location-address">You are here</p>
                  <p className="location-coords">
                    {userLocation[0].toFixed(4)}, {userLocation[1].toFixed(4)}
                  </p>
                </div>
              </div>

              {/* Nearby Places */}
              {nearbyPlaces.map(place => (
                <div key={place.id} className="location-card">
                  <div 
                    className="location-type-indicator"
                    style={{ backgroundColor: categories.find(cat => cat.id === place.type)?.color }}
                  ></div>
                  <div className="location-info">
                    <h4>
                      {categories.find(cat => cat.id === place.type)?.emoji} 
                      {place.name}
                    </h4>
                    <p className="location-type">
                      {categories.find(cat => cat.id === place.type)?.name}
                    </p>
                    <p className="location-address">{place.address}</p>
                    {place.phone !== 'Phone not available' && (
                      <p className="location-phone">{place.phone}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="map-container">
          <MapContainer
            center={userLocation}
            zoom={15}
            style={{ height: '100%', width: '100%' }}
          >
            <LocationUpdater center={userLocation} />
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            
            {/* User Location Marker */}
            <Marker position={userLocation} icon={locationIcons.user}>
              <Popup>
                <strong>You are here!</strong><br />
                This is your current location
              </Popup>
            </Marker>

            {/* Nearby Places Markers */}
            {nearbyPlaces.map(place => (
              <Marker
                key={place.id}
                position={place.position}
                icon={locationIcons[place.type]}
              >
                <Popup>
                  <div className="popup-content">
                    <h3>
                      {categories.find(cat => cat.id === place.type)?.emoji}
                      {place.name}
                    </h3>
                    <p><strong>Type:</strong> {categories.find(cat => cat.id === place.type)?.name}</p>
                    <p><strong>Address:</strong> {place.address}</p>
                    {place.phone !== 'Phone not available' && (
                      <p><strong>Phone:</strong> {place.phone}</p>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Map;