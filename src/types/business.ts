export type BusinessType = 
  | 'restaurant'
  | 'cafe'
  | 'retail'
  | 'salon'
  | 'barbershop'
  | 'tailor'
  | 'bakery'
  | 'grocery'
  | 'electronics'
  | 'clothing'
  | 'jewelry'
  | 'art'
  | 'furniture'
  | 'mall'
  | 'park'
  | 'lounge'
  | 'other';

export type Neighborhood = 
  | 'bole'
  | 'kirkos'
  | 'arada'
  | 'yeka'
  | 'gulele'
  | 'lideta'
  | 'kolfe-keranio'
  | 'nifas-silk-lafto'
  | 'akaki-kaliti'
  | 'addis-ketema';

export type SocialMediaPlatform = 'facebook' | 'instagram' | 'twitter' | 'linkedin';

export interface SocialMedia {
  platform: SocialMediaPlatform;
  url: string;
}

export type VibeTag = 'romantic' | 'family-friendly' | 'energetic' | 'quiet' | 'trendy' | 'traditional' | 'artistic' | 'outdoor' | 'cozy';

export type CrowdSize = 'solo' | 'couples' | 'small-groups' | 'large-groups' | 'any';

export interface Review {
  id: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  date: string;
  photos?: string[];
}

export interface BusinessPhoto {
  id: string;
  url: string;
  caption?: string;
  uploadedBy?: string;
  uploadDate?: string;
}

export interface Business {
  id: string;
  name: string;
  type: BusinessType;
  neighborhood: Neighborhood;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  marketingBudget: {
    min: number;
    max: number;
  };
  phoneNumber?: string;
  description?: string;
  establishedYear?: number;
  hasWebsite?: boolean;
  websiteUrl?: string;
  socialMedia?: SocialMedia[];
  // New fields for hangout spots
  vibeTags?: VibeTag[];
  crowdSizes?: CrowdSize[];
  photos?: BusinessPhoto[];
  reviews?: Review[];
  estimatedSpend?: {
    min: number;
    max: number;
  };
}

// Helper function to determine if a business type is a hangout spot
export const isHangoutBusinessType = (type: BusinessType): boolean => {
  const hangoutTypes: BusinessType[] = [
    'restaurant',
    'cafe',
    'lounge',
    'park',
    'mall',
    'bakery'
  ];
  return hangoutTypes.includes(type);
};

// Helper function to determine if a business type is a shop/market
export const isShopOrMarket = (type: BusinessType): boolean => {
  const shopTypes: BusinessType[] = [
    'retail',
    'grocery',
    'clothing',
    'electronics',
    'jewelry',
    'furniture'
  ];
  return shopTypes.includes(type);
};

// Helper function to get the appropriate marker color for a business type
export const getBusinessMarkerColor = (type: BusinessType): string => {
  if (isShopOrMarket(type)) {
    return '#ea384c'; // Bright red for shops and markets
  }
  
  if (isHangoutBusinessType(type)) {
    return '#32cd32'; // Bright green for hangout spots
  }
  
  return '#a52a2a'; // Default Ethiopian red for other businesses
};

export type DigitalPresenceStatus = 'needs_website' | 'needs_advertising' | 'needs_both' | 'digitally_present';

export const getDigitalPresenceStatus = (business: Business): DigitalPresenceStatus => {
  const hasSufficientSocialMedia = business.socialMedia && business.socialMedia.length >= 2;
  
  if (!business.hasWebsite && !hasSufficientSocialMedia) {
    return 'needs_both';
  } else if (!business.hasWebsite) {
    return 'needs_website';
  } else if (!hasSufficientSocialMedia) {
    return 'needs_advertising';
  } else {
    return 'digitally_present';
  }
};
