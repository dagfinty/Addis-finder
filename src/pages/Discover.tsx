import React, { useState } from "react";
import Layout from "../components/Layout";
import { useBusinesses } from "../context/BusinessContext";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Compass, MapPin, Star, Plus, Camera } from "lucide-react";
import { getDigitalPresenceStatus, type DigitalPresenceStatus, type Business } from "../types/business";
import VibeTags from "../components/VibeTags";
import CrowdSizeIndicator from "../components/CrowdSizeIndicator";
import PhotoGallery from "../components/PhotoGallery";
import DiscoverFilters, { DiscoverFilterValues } from "../components/DiscoverFilters";
import AddPlaceModal from "../components/AddPlaceModal";
import AddPhotoModal from "../components/AddPhotoModal";
import SearchBar from "../components/SearchBar";
import { useToast } from "@/components/ui/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

const Discover = () => {
  const { filteredBusinesses, addBusiness, updateBusiness, loading } = useBusinesses();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState<string>("popular");
  const [appliedFilters, setAppliedFilters] = useState<DiscoverFilterValues | null>(null);
  const [addPlaceModalOpen, setAddPlaceModalOpen] = useState(false);
  const [addPhotoModalOpen, setAddPhotoModalOpen] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  
  const generateDummyPhotos = (business: Business) => {
    if (business.photos && business.photos.length > 0) return business.photos;
    
    // Generate 1-4 dummy photos
    const count = Math.floor(Math.random() * 4) + 1;
    const photoIds = ["photo-1721322800607-8c38375eef04", "photo-1472396961693-142e6e269027", 
                      "photo-1466721591366-2d5fba72006d", "photo-1535268647677-300dbf3d78d1"];
                      
    return Array.from({ length: count }).map((_, idx) => ({
      id: `dummy-${business.id}-${idx}`,
      url: `https://source.unsplash.com/${photoIds[idx % photoIds.length]}`,
      caption: `${business.name} - Image ${idx + 1}`
    }));
  };
  
  const filterBusinesses = (businesses: Business[]): Business[] => {
    if (!appliedFilters) return businesses;
    
    return businesses.filter(business => {
      // Filter by neighborhood
      if (appliedFilters.neighborhood !== 'all' && business.neighborhood !== appliedFilters.neighborhood) {
        return false;
      }
      
      // Filter by business type
      if (appliedFilters.businessType !== 'all' && business.type !== appliedFilters.businessType) {
        return false;
      }
      
      // Filter by budget
      const budget = business.estimatedSpend || business.marketingBudget;
      if (budget && (budget.min > appliedFilters.budget[1] || budget.max < appliedFilters.budget[0])) {
        return false;
      }
      
      // Filter by vibe tags
      if (appliedFilters.vibeTags.length > 0 && (!business.vibeTags || 
          !appliedFilters.vibeTags.some(tag => business.vibeTags?.includes(tag)))) {
        return false;
      }
      
      // Filter by crowd size
      if (appliedFilters.crowdSizes.length > 0 && (!business.crowdSizes || 
          !appliedFilters.crowdSizes.some(size => business.crowdSizes?.includes(size)))) {
        return false;
      }
      
      return true;
    });
  };
  
  const hangoutSpots = filterBusinesses(filteredBusinesses.filter(
    business => ['cafe', 'restaurant', 'lounge', 'park', 'mall'].includes(business.type)
  ));
  
  const culturalSpots = filterBusinesses(filteredBusinesses.filter(
    business => business.type === 'art' || business.vibeTags?.includes('traditional')
  ));

  const getStatusBadge = (status: DigitalPresenceStatus) => {
    switch (status) {
      case 'needs_website':
        return <Badge variant="outline" className="ml-2 bg-amber-100 text-amber-800">Needs Website</Badge>;
      case 'needs_advertising':
        return <Badge variant="outline" className="ml-2 bg-blue-100 text-blue-800">Needs Advertising</Badge>;
      case 'needs_both':
        return <Badge variant="outline" className="ml-2 bg-red-100 text-red-800">Needs Digital Presence</Badge>;
      case 'digitally_present':
        return <Badge variant="outline" className="ml-2 bg-green-100 text-green-800">Digitally Present</Badge>;
    }
  };

  const handleApplyFilters = (filters: DiscoverFilterValues) => {
    setAppliedFilters(filters);
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is applied automatically via state change
  };
  
  const handleAddPlace = async (placeData: any) => {
    try {
      await addBusiness(placeData);
      toast({
        title: "Success",
        description: "New place added successfully!",
      });
    } catch (error) {
      // Error is already handled in the context
    }
  };
  
  const handleAddPhoto = async (photoData: any) => {
    if (selectedBusiness) {
      try {
        await updateBusiness({
          ...selectedBusiness,
          photos: [
            ...(selectedBusiness.photos || []),
            ...photoData
          ]
        });
        
        toast({
          title: "Success",
          description: "Photos added successfully!",
        });
      } catch (error) {
        // Error is already handled in the context
      }
    }
  };
  
  const openAddPhotoModal = (business: Business) => {
    setSelectedBusiness(business);
    setAddPhotoModalOpen(true);
  };

  if (loading) {
    return (
      <Layout>
        <div className="container p-2 md:p-4 mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-sm md:text-lg">Loading businesses...</div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      header={
        <div className="flex items-center gap-2 w-full px-2 py-2">
          <div className="flex-1 min-w-0">
            <SearchBar />
          </div>
          <Button 
            onClick={() => setAddPlaceModalOpen(true)}
            className="bg-ethiopia-primary hover:bg-ethiopia-primary/90 text-white"
            size="icon"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      }
      sidebar={
        <div className="h-full overflow-y-auto">
          <DiscoverFilters onApplyFilters={handleApplyFilters} />
        </div>
      }
    >
      <div className="container p-2 md:p-4 mx-auto">
        <div className="mb-4 md:mb-6">
          <h1 className="text-xl md:text-2xl font-bold">Discover Addis</h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Find popular hangout spots and explore cultural locations across Addis Ababa
          </p>
        </div>
        
        <Tabs defaultValue="popular" className="w-full" onValueChange={setActiveTab}>
          <TabsList className={`mb-3 md:mb-4 w-full ${isMobile ? 'grid grid-cols-2' : 'justify-start'}`}>
            <TabsTrigger value="popular" className="text-xs md:text-sm">
              <Star className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
              Popular Hangouts
            </TabsTrigger>
            <TabsTrigger value="cultural" className="text-xs md:text-sm">
              <Compass className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
              Cultural Spots
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="popular" className="mt-3 md:mt-4">
            <div className="grid gap-3 md:gap-4 grid-cols-1 lg:grid-cols-2">
              {hangoutSpots.length > 0 ? (
                hangoutSpots.map((spot) => (
                  <Card key={spot.id} className="overflow-hidden">
                    <CardHeader className="pb-2">
                      <CardTitle className={`flex ${isMobile ? 'flex-col gap-1' : 'items-center justify-between'}`}>
                        <span className="text-sm md:text-base">{spot.name}</span>
                        {getStatusBadge(getDigitalPresenceStatus(spot))}
                      </CardTitle>
                      <p className="text-xs md:text-sm text-muted-foreground capitalize">{spot.type}</p>
                    </CardHeader>
                    <CardContent className="space-y-3 md:space-y-4">
                      <div className="flex items-center text-xs md:text-sm">
                        <MapPin className="h-3 w-3 md:h-4 md:w-4 mr-1 text-muted-foreground flex-shrink-0" />
                        <span className="truncate">{spot.address}</span>
                      </div>
                      
                      <VibeTags tags={spot.vibeTags || []} />
                      <CrowdSizeIndicator sizes={spot.crowdSizes || []} />
                      
                      <div className="flex items-center text-xs md:text-sm">
                        <DollarSign className="h-3 w-3 md:h-4 md:w-4 mr-1 text-muted-foreground flex-shrink-0" />
                        <span className="font-medium">
                          {(spot.estimatedSpend?.min || spot.marketingBudget.min).toLocaleString()} - {(spot.estimatedSpend?.max || spot.marketingBudget.max).toLocaleString()} ETB
                        </span>
                      </div>
                      
                      <PhotoGallery photos={spot.photos || generateDummyPhotos(spot)} className="mt-3 md:mt-4" />
                      
                      <p className="text-xs md:text-sm mt-2">
                        {spot.description || `A popular ${spot.type} in ${spot.neighborhood.replace('-', ' ')}.`}
                      </p>
                    </CardContent>
                    <CardFooter className={`pt-0 flex ${isMobile ? 'flex-col gap-2' : 'justify-between'}`}>
                      <Button variant="outline" size="sm" asChild className="w-full md:w-auto">
                        <a href={`/business/${spot.id}`}>View Details</a>
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => openAddPhotoModal(spot)}
                        className="w-full md:w-auto md:ml-2"
                      >
                        <Camera className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                        Add Photo
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <Card className="col-span-full p-4 md:p-8 text-center">
                  <p className="text-muted-foreground text-sm md:text-base">No hangout spots found matching your criteria.</p>
                </Card>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="cultural" className="mt-3 md:mt-4">
            <div className="grid gap-3 md:gap-4 grid-cols-1 lg:grid-cols-2">
              {culturalSpots.length > 0 ? (
                culturalSpots.map((spot) => (
                  <Card key={spot.id} className="overflow-hidden">
                    <CardHeader className="pb-2">
                      <CardTitle className={`flex ${isMobile ? 'flex-col gap-1' : 'items-center justify-between'}`}>
                        <span className="text-sm md:text-base">{spot.name}</span>
                        {getStatusBadge(getDigitalPresenceStatus(spot))}
                      </CardTitle>
                      <p className="text-xs md:text-sm text-muted-foreground capitalize">{spot.type}</p>
                    </CardHeader>
                    <CardContent className="space-y-3 md:space-y-4">
                      <div className="flex items-center text-xs md:text-sm">
                        <MapPin className="h-3 w-3 md:h-4 md:w-4 mr-1 text-muted-foreground flex-shrink-0" />
                        <span className="truncate">{spot.address}</span>
                      </div>
                      
                      <VibeTags tags={spot.vibeTags || []} />
                      <CrowdSizeIndicator sizes={spot.crowdSizes || []} />
                      
                      <div className="flex items-center text-xs md:text-sm">
                        <DollarSign className="h-3 w-3 md:h-4 md:w-4 mr-1 text-muted-foreground flex-shrink-0" />
                        <span className="font-medium">
                          {(spot.estimatedSpend?.min || spot.marketingBudget.min).toLocaleString()} - {(spot.estimatedSpend?.max || spot.marketingBudget.max).toLocaleString()} ETB
                        </span>
                      </div>
                      
                      <PhotoGallery photos={spot.photos || generateDummyPhotos(spot)} className="mt-3 md:mt-4" />
                      
                      <p className="text-xs md:text-sm mt-2">
                        {spot.description || `A cultural spot in ${spot.neighborhood.replace('-', ' ')}.`}
                      </p>
                    </CardContent>
                    <CardFooter className={`pt-0 flex ${isMobile ? 'flex-col gap-2' : 'justify-between'}`}>
                      <Button variant="outline" size="sm" asChild className="w-full md:w-auto">
                        <a href={`/business/${spot.id}`}>View Details</a>
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => openAddPhotoModal(spot)}
                        className="w-full md:w-auto md:ml-2"
                      >
                        <Camera className="h-3 w-3 md:h-4 md:w-4 mr-1" />
                        Add Photo
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <Card className="col-span-full p-4 md:p-8 text-center">
                  <p className="text-muted-foreground text-sm md:text-base">No cultural spots found matching your criteria.</p>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      <AddPlaceModal 
        isOpen={addPlaceModalOpen}
        onClose={() => setAddPlaceModalOpen(false)}
        onAddPlace={handleAddPlace}
      />
      
      <AddPhotoModal 
        isOpen={addPhotoModalOpen}
        onClose={() => setAddPhotoModalOpen(false)}
        onAddPhoto={handleAddPhoto}
        business={selectedBusiness}
      />
    </Layout>
  );
};

export default Discover;
