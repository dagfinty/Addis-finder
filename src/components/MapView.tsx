
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useBusinesses } from '../context/BusinessContext';
import BusinessMarker from './BusinessMarker';
import { Business } from '../types/business';
import { useTheme } from '../context/ThemeContext';

// Workaround for Leaflet marker icons with webpack
import 'leaflet/dist/leaflet.css';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Component to recenter map when selected business changes
function MapControl({ selectedBusiness }: { selectedBusiness: Business | null }) {
  const map = useMap();
  
  useEffect(() => {
    if (selectedBusiness) {
      map.setView(
        [selectedBusiness.coordinates.lat, selectedBusiness.coordinates.lng],
        16
      );
    }
  }, [selectedBusiness, map]);
  
  return null;
}

const MapView = () => {
  const { filteredBusinesses, selectedBusiness, selectBusiness } = useBusinesses();
  const { theme } = useTheme();
  const [mapCenter] = useState<[number, number]>([9.0222, 38.7468]); // Addis Ababa center
  const [mapZoom] = useState(13);

  const mapStyle = theme === 'dark' 
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' 
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  return (
    <div className="w-full h-full rounded-lg overflow-hidden border border-border shadow-lg">
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
        className="z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={mapStyle}
        />
        
        {filteredBusinesses.map((business) => (
          <BusinessMarker 
            key={business.id} 
            business={business} 
            isSelected={selectedBusiness?.id === business.id}
            onSelect={() => selectBusiness(business)}
          />
        ))}
        
        <MapControl selectedBusiness={selectedBusiness} />
      </MapContainer>
    </div>
  );
};

export default MapView;
