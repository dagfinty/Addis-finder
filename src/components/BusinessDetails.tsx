
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Calendar, BadgeAlert } from "lucide-react";
import { Business, getDigitalPresenceStatus } from '../types/business';
import { useBusinesses } from '../context/BusinessContext';
import { Badge } from "@/components/ui/badge";

interface BusinessDetailsProps {
  business?: Business;
}

const BusinessDetails: React.FC<BusinessDetailsProps> = ({ business }) => {
  const { selectedBusiness, selectBusiness } = useBusinesses();
  const displayedBusiness = business || selectedBusiness;
  
  if (!displayedBusiness) {
    return (
      <Card className="h-full border border-border bg-card">
        <CardHeader>
          <CardTitle className="text-center">No Business Selected</CardTitle>
          <CardDescription className="text-center">
            Click on a marker on the map to view business details
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }
  
  const digitalPresence = getDigitalPresenceStatus(displayedBusiness);
  
  const renderDigitalPresenceLabel = () => {
    switch(digitalPresence) {
      case 'needs_website':
        return <Badge variant="warning" className="capitalize">Needs Website</Badge>;
      case 'needs_advertising':
        return <Badge variant="warning" className="capitalize">Needs Advertising</Badge>;
      case 'needs_both':
        return <Badge variant="destructive" className="capitalize">Needs Digital Presence</Badge>;
      case 'digitally_present':
        return <Badge variant="success" className="capitalize">Digitally Present</Badge>;
      default:
        return null;
    }
  };
  
  const socialMediaCount = displayedBusiness.socialMedia?.length || 0;
  
  return (
    <Card className="h-full border border-border bg-card">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl text-ethiopia-primary">{displayedBusiness.name}</CardTitle>
            <CardDescription className="capitalize">{displayedBusiness.type}</CardDescription>
          </div>
          <Button 
            variant="ghost" 
            className="h-8 w-8 p-0" 
            onClick={() => selectBusiness(null)}
          >
            &times;
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 pb-2">
        <div className="space-y-2">
          <div className="flex gap-2 items-start">
            <MapPin className="h-4 w-4 mt-1 text-muted-foreground" />
            <span className="text-sm">{displayedBusiness.address}</span>
          </div>
          
          {displayedBusiness.phoneNumber && (
            <div className="flex gap-2 items-start">
              <Phone className="h-4 w-4 mt-1 text-muted-foreground" />
              <span className="text-sm">{displayedBusiness.phoneNumber}</span>
            </div>
          )}
          
          {displayedBusiness.establishedYear && (
            <div className="flex gap-2 items-start">
              <Calendar className="h-4 w-4 mt-1 text-muted-foreground" />
              <span className="text-sm">Est. {displayedBusiness.establishedYear}</span>
            </div>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {renderDigitalPresenceLabel()}
          <Badge variant="outline" className="capitalize">
            {socialMediaCount} Social {socialMediaCount === 1 ? 'Account' : 'Accounts'}
          </Badge>
          {displayedBusiness.hasWebsite && (
            <Badge variant="outline" className="capitalize">Has Website</Badge>
          )}
        </div>
        
        {displayedBusiness.description && (
          <div className="pt-2">
            <h4 className="text-sm font-medium mb-1">About</h4>
            <p className="text-sm text-muted-foreground">{displayedBusiness.description}</p>
          </div>
        )}
        
        <div className="pt-2">
          <h4 className="text-sm font-medium mb-1">Estimated Marketing Budget</h4>
          <div className="flex items-center justify-center">
            <span className="text-2xl font-bold text-ethiopia-accent">
              ETB {displayedBusiness.marketingBudget.min} - {displayedBusiness.marketingBudget.max}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-2">
        <Button className="w-full bg-ethiopia-primary hover:bg-ethiopia-secondary">
          Contact Business
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BusinessDetails;
