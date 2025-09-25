import { supabase } from '@/integrations/supabase/client';
import { Business, BusinessType, Neighborhood, VibeTag, CrowdSize } from '../types/business';

export interface DatabaseBusiness {
  id: string;
  name: string;
  type: BusinessType;
  neighborhood: Neighborhood;
  address: string;
  latitude: number | null;
  longitude: number | null;
  phone_number: string | null;
  description: string | null;
  established_year: number | null;
  has_website: boolean;
  website_url: string | null;
  marketing_budget_min: number;
  marketing_budget_max: number;
  estimated_spend_min: number | null;
  estimated_spend_max: number | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  business_social_media: Array<{
    platform: string;
    url: string;
  }>;
  business_vibe_tags: Array<{
    tag: VibeTag;
  }>;
  business_crowd_sizes: Array<{
    size: CrowdSize;
  }>;
  business_photos: Array<{
    id: string;
    url: string;
    caption: string | null;
  }>;
  reviews: Array<{
    id: string;
    rating: number;
    comment: string | null;
    user_id: string;
    created_at: string;
  }>;
}

function transformDatabaseBusiness(dbBusiness: DatabaseBusiness): Business {
  return {
    id: dbBusiness.id,
    name: dbBusiness.name,
    type: dbBusiness.type,
    neighborhood: dbBusiness.neighborhood,
    address: dbBusiness.address,
    coordinates: {
      lat: dbBusiness.latitude || 9.0222,
      lng: dbBusiness.longitude || 38.7468,
    },
    marketingBudget: {
      min: dbBusiness.marketing_budget_min,
      max: dbBusiness.marketing_budget_max,
    },
    phoneNumber: dbBusiness.phone_number || undefined,
    description: dbBusiness.description || undefined,
    establishedYear: dbBusiness.established_year || undefined,
    hasWebsite: dbBusiness.has_website,
    websiteUrl: dbBusiness.website_url || undefined,
    socialMedia: dbBusiness.business_social_media?.map(sm => ({
      platform: sm.platform as any,
      url: sm.url,
    })),
    vibeTags: dbBusiness.business_vibe_tags?.map(vt => vt.tag),
    crowdSizes: dbBusiness.business_crowd_sizes?.map(cs => cs.size),
    photos: dbBusiness.business_photos?.map(photo => ({
      id: photo.id,
      url: photo.url,
      caption: photo.caption || undefined,
    })),
    reviews: dbBusiness.reviews?.map(review => ({
      id: review.id,
      userId: review.user_id,
      username: 'Anonymous', // We'd need to join with profiles to get actual username
      rating: review.rating,
      comment: review.comment || '',
      date: review.created_at,
    })),
    estimatedSpend: dbBusiness.estimated_spend_min && dbBusiness.estimated_spend_max ? {
      min: dbBusiness.estimated_spend_min,
      max: dbBusiness.estimated_spend_max,
    } : undefined,
  };
}

export const businessService = {
  async getAllBusinesses(): Promise<Business[]> {
    const { data, error } = await supabase
      .from('businesses')
      .select(`
        *,
        business_social_media (platform, url),
        business_vibe_tags (tag),
        business_crowd_sizes (size),
        business_photos (id, url, caption),
        reviews (id, rating, comment, user_id, created_at)
      `);

    if (error) {
      console.error('Error fetching businesses:', error);
      return [];
    }

    return data?.map(transformDatabaseBusiness) || [];
  },

  async createBusiness(business: Omit<Business, 'id'>): Promise<Business | null> {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User must be authenticated to create a business');
    }

    const { data, error } = await supabase
      .from('businesses')
      .insert({
        name: business.name,
        type: business.type,
        neighborhood: business.neighborhood,
        address: business.address,
        latitude: business.coordinates.lat,
        longitude: business.coordinates.lng,
        phone_number: business.phoneNumber,
        description: business.description,
        established_year: business.establishedYear,
        has_website: business.hasWebsite || false,
        website_url: business.websiteUrl,
        marketing_budget_min: business.marketingBudget.min,
        marketing_budget_max: business.marketingBudget.max,
        estimated_spend_min: business.estimatedSpend?.min,
        estimated_spend_max: business.estimatedSpend?.max,
        created_by: user.id,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating business:', error);
      return null;
    }

    // Add related data
    if (business.socialMedia?.length) {
      await supabase
        .from('business_social_media')
        .insert(
          business.socialMedia.map(sm => ({
            business_id: data.id,
            platform: sm.platform,
            url: sm.url,
          }))
        );
    }

    if (business.vibeTags?.length) {
      await supabase
        .from('business_vibe_tags')
        .insert(
          business.vibeTags.map(tag => ({
            business_id: data.id,
            tag: tag,
          }))
        );
    }

    if (business.crowdSizes?.length) {
      await supabase
        .from('business_crowd_sizes')
        .insert(
          business.crowdSizes.map(size => ({
            business_id: data.id,
            size: size,
          }))
        );
    }

    return transformDatabaseBusiness({ ...data, business_social_media: [], business_vibe_tags: [], business_crowd_sizes: [], business_photos: [], reviews: [] });
  },

  async updateBusiness(business: Business): Promise<Business | null> {
    const { data, error } = await supabase
      .from('businesses')
      .update({
        name: business.name,
        type: business.type,
        neighborhood: business.neighborhood,
        address: business.address,
        latitude: business.coordinates.lat,
        longitude: business.coordinates.lng,
        phone_number: business.phoneNumber,
        description: business.description,
        established_year: business.establishedYear,
        has_website: business.hasWebsite || false,
        website_url: business.websiteUrl,
        marketing_budget_min: business.marketingBudget.min,
        marketing_budget_max: business.marketingBudget.max,
        estimated_spend_min: business.estimatedSpend?.min,
        estimated_spend_max: business.estimatedSpend?.max,
      })
      .eq('id', business.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating business:', error);
      return null;
    }

    return transformDatabaseBusiness({ ...data, business_social_media: [], business_vibe_tags: [], business_crowd_sizes: [], business_photos: [], reviews: [] });
  },

  async addSampleBusinesses(): Promise<void> {
    const sampleBusinesses = [
      {
        name: 'Tomoca Coffee',
        type: 'cafe' as BusinessType,
        neighborhood: 'arada' as Neighborhood,
        address: 'Piazza, Addis Ababa',
        description: 'Traditional Ethiopian coffee house serving authentic coffee since 1953',
        has_website: true,
        website_url: 'https://tomocacoffee.com',
        phone_number: '+251-11-155-1759',
        marketing_budget_min: 5000,
        marketing_budget_max: 15000,
        estimated_spend_min: 50,
        estimated_spend_max: 200,
        latitude: 9.0317,
        longitude: 38.7468,
        established_year: 1953
      },
      {
        name: 'Yod Abyssinia',
        type: 'restaurant' as BusinessType,
        neighborhood: 'bole' as Neighborhood,
        address: 'Bole Road, Addis Ababa',
        description: 'Traditional Ethiopian restaurant with cultural shows and authentic cuisine',
        has_website: true,
        website_url: 'https://yodabyssinia.com',
        phone_number: '+251-11-661-2985',
        marketing_budget_min: 10000,
        marketing_budget_max: 30000,
        estimated_spend_min: 300,
        estimated_spend_max: 800,
        latitude: 9.0184,
        longitude: 38.7571,
        established_year: 1990
      },
      // Add more sample businesses here...
    ];

    const { error } = await supabase
      .from('businesses')
      .insert(sampleBusinesses);

    if (error) {
      console.error('Error adding sample businesses:', error);
      throw error;
    }
  },

  async addBusinessPhotos(businessId: string, photos: Array<{ url: string; caption?: string }>): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User must be authenticated to add photos');
    }

    const { error } = await supabase
      .from('business_photos')
      .insert(
        photos.map(photo => ({
          business_id: businessId,
          url: photo.url,
          caption: photo.caption,
          uploaded_by: user.id,
        }))
      );

    if (error) {
      console.error('Error adding business photos:', error);
      throw error;
    }
  }
};
