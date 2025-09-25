
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBusinesses } from '../context/BusinessContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Share2, MapPin, Phone, Calendar, Store, Users, Camera } from 'lucide-react';
import MapView from '@/components/MapView';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getDigitalPresenceStatus, isHangoutBusinessType } from '../types/business';
import VibeTags from '../components/VibeTags';
import CrowdSizeIndicator from '../components/CrowdSizeIndicator';
import BusinessReviews from '../components/BusinessReviews';
import PhotoGallery from '../components/PhotoGallery';
import AddPhotoModal from '../components/AddPhotoModal';
import { useToast } from '@/hooks/use-toast';

const BusinessDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { businesses, selectBusiness } = useBusinesses();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"business" | "hangout">("business");
  const [isAddPhotoModalOpen, setIsAddPhotoModalOpen] = useState(false);
  const { toast } = useToast();

  const business = businesses.find(b => b.id === id);
  const isHangout = business ? isHangoutBusinessType(business.type) : false;

  useEffect(() => {
    if (business) {
      selectBusiness(business);
    }
    
    return () => {
      // Clean up on unmount
      selectBusiness(null);
    };
  }, [business, selectBusiness]);

  const handleAddPhoto = (photoData: any) => {
    // In a real app, this would update the database
    // For now, just show a success toast
    toast({
      title: "Photos added successfully",
      description: "Your photos have been added to the business.",
    });
  };

  if (!business) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Business Not Found</h1>
          <p className="mb-4">We couldn't find the business you're looking for.</p>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Map
          </Button>
        </div>
      </div>
    );
  }

  const digitalPresence = getDigitalPresenceStatus(business);
  const socialMediaCount = business.socialMedia?.length || 0;
  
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

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4">
        <Button variant="ghost" onClick={() => navigate('/')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Map
        </Button>
      </div>

      {/* Mode toggle for hangout spots */}
      {isHangout && (
        <div className="mb-4">
          <div className="flex p-1 bg-muted rounded-full w-fit">
            <Button
              variant={mode === "business" ? "secondary" : "ghost"}
              size="sm"
              className="rounded-full"
              onClick={() => setMode("business")}
            >
              <Store className="h-4 w-4 mr-1" />
              Business Mode
            </Button>
            <Button
              variant={mode === "hangout" ? "secondary" : "ghost"}
              size="sm" 
              className="rounded-full"
              onClick={() => setMode("hangout")}
            >
              <Users className="h-4 w-4 mr-1" />
              Hangout Mode
            </Button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl text-ethiopia-primary">{business.name}</CardTitle>
                  <CardDescription className="capitalize">{business.type}</CardDescription>
                  
                  {/* Show a badge indicating if the business is a hangout spot */}
                  {isHangout && (
                    <Badge variant="outline" className="mt-2 bg-green-100">
                      Hangout Spot
                    </Badge>
                  )}
                </div>
                <Button variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Basic business info shown in both modes */}
              <div className="flex flex-col gap-3">
                <div className="flex gap-2 items-start">
                  <MapPin className="h-5 w-5 mt-0.5 text-muted-foreground" />
                  <span>{business.address}</span>
                </div>
                
                {business.phoneNumber && (
                  <div className="flex gap-2 items-start">
                    <Phone className="h-5 w-5 mt-0.5 text-muted-foreground" />
                    <span>{business.phoneNumber}</span>
                  </div>
                )}
                
                {business.establishedYear && (
                  <div className="flex gap-2 items-start">
                    <Calendar className="h-5 w-5 mt-0.5 text-muted-foreground" />
                    <span>Established {business.establishedYear}</span>
                  </div>
                )}
              </div>
              
              {/* Content that changes based on the selected mode */}
              {(!isHangout || mode === "business") && (
                <>
                  <div className="flex flex-wrap gap-2">
                    {renderDigitalPresenceLabel()}
                    <Badge variant="outline" className="capitalize">
                      {socialMediaCount} Social {socialMediaCount === 1 ? 'Account' : 'Accounts'}
                    </Badge>
                    {business.hasWebsite && (
                      <Badge variant="outline" className="capitalize">Has Website</Badge>
                    )}
                  </div>
              
                  {business.description && (
                    <div>
                      <h3 className="text-lg font-medium mb-2">About</h3>
                      <p className="text-muted-foreground">{business.description}</p>
                    </div>
                  )}
                  
                  <div>
                    <h3 className="text-lg font-medium mb-2">Marketing Budget</h3>
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="text-center">
                        <span className="text-3xl font-bold text-ethiopia-accent">
                          ETB {business.marketingBudget.min} - ETB {business.marketingBudget.max}
                        </span>
                      </p>
                      <p className="text-sm text-center text-muted-foreground mt-2">Estimated monthly budget for digital marketing</p>
                    </div>
                  </div>
                </>
              )}
              
              {/* Hangout mode specific content */}
              {isHangout && mode === "hangout" && (
                <>
                  {/* Vibe tags */}
                  {business.vibeTags && business.vibeTags.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium mb-2">Vibe</h3>
                      <VibeTags tags={business.vibeTags} />
                    </div>
                  )}
                  
                  {/* Crowd size indicator */}
                  {business.crowdSizes && business.crowdSizes.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium mb-2">Ideal For</h3>
                      <CrowdSizeIndicator sizes={business.crowdSizes} />
                    </div>
                  )}
                  
                  {/* Estimated spend */}
                  {business.estimatedSpend && (
                    <div>
                      <h3 className="text-lg font-medium mb-2">Estimated Spend</h3>
                      <div className="bg-muted p-4 rounded-lg">
                        <p className="text-center">
                          <span className="text-2xl font-bold text-ethiopia-accent">
                            ETB {business.estimatedSpend.min} - ETB {business.estimatedSpend.max}
                          </span>
                        </p>
                        <p className="text-sm text-center text-muted-foreground mt-2">Average spend per visit</p>
                      </div>
                    </div>
                  )}
                  
                  {/* Photo gallery with add photo button */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-medium">Photos</h3>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={() => setIsAddPhotoModalOpen(true)}
                        className="flex items-center gap-1"
                      >
                        <Camera className="h-4 w-4" />
                        Add Photos
                      </Button>
                    </div>
                    <PhotoGallery 
                      photos={business.photos || []} 
                      onAddPhoto={() => setIsAddPhotoModalOpen(true)}
                    />
                  </div>
                  
                  {/* Reviews */}
                  {business.reviews && business.reviews.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium mb-2">Reviews</h3>
                      <BusinessReviews 
                        reviews={business.reviews} 
                        businessId={business.id}
                      />
                    </div>
                  )}
                </>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-ethiopia-primary hover:bg-ethiopia-secondary">
                Contact Business
              </Button>
            </CardFooter>
          </Card>
        </div>
        
        <div className="h-[300px] md:h-auto">
          <div className="h-full rounded-lg overflow-hidden border border-border">
            <MapView />
          </div>
        </div>
      </div>
      
      {/* Add Photo Modal */}
      <AddPhotoModal
        isOpen={isAddPhotoModalOpen}
        onClose={() => setIsAddPhotoModalOpen(false)}
        onAddPhoto={handleAddPhoto}
        business={business}
      />
    </div>
  );
};

export default BusinessDetail;
