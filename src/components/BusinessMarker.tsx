
import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import { Business, getBusinessMarkerColor, BusinessType } from '../types/business';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';

interface BusinessMarkerProps {
  business: Business;
  isSelected: boolean;
  onSelect: () => void;
}

// Create custom marker icons based on business type
const createMarkerIcon = (type: BusinessType, isSelected: boolean) => {
  // Get color from the business type utility function
  const color = getBusinessMarkerColor(type);

  return L.divIcon({
    className: 'map-marker',
    html: `<div style="
      background-color: ${color}; 
      width: ${isSelected ? '18px' : '14px'}; 
      height: ${isSelected ? '18px' : '14px'}; 
      border-radius: 50%; 
      border: 2px solid white;
      box-shadow: 0 0 ${isSelected ? '8px 2px' : '4px 1px'} rgba(0, 0, 0, 0.3);
      transform: ${isSelected ? 'scale(1.2)' : 'scale(1)'};
      transition: all 0.2s ease-in-out;
    "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};

const BusinessMarker: React.FC<BusinessMarkerProps> = ({ 
  business, 
  isSelected,
  onSelect
}) => {
  const navigate = useNavigate();
  
  const handleMarkerClick = () => {
    onSelect();
    // Optional: navigate to a details page
    // navigate(`/business/${business.id}`);
  };
  
  const icon = createMarkerIcon(business.type, isSelected);

  return (
    <Marker 
      position={[business.coordinates.lat, business.coordinates.lng]} 
      icon={icon}
      eventHandlers={{
        click: handleMarkerClick,
      }}
    >
      <Popup className="business-popup">
        <div className="p-1">
          <h3 className="font-bold text-lg">{business.name}</h3>
          <p className="text-muted-foreground capitalize">{business.type}</p>
          <p className="text-sm">{business.address}</p>
          <p className="text-sm font-medium mt-2">
            Marketing Budget: ${business.marketingBudget.min} - ${business.marketingBudget.max}
          </p>
          {business.phoneNumber && (
            <p className="text-sm">{business.phoneNumber}</p>
          )}
          <button 
            className="mt-2 px-3 py-1 bg-ethiopia-primary text-white rounded-md text-sm hover:bg-ethiopia-secondary transition-colors"
            onClick={() => navigate(`/business/${business.id}`)}
          >
            View Details
          </button>
        </div>
      </Popup>
    </Marker>
  );
};

export default BusinessMarker;
