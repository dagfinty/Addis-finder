
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Star, Phone, Globe } from 'lucide-react';
import { Business } from '../types/business';

interface BusinessCardProps {
  business: Business;
  viewMode?: 'grid' | 'list';
}

const BusinessCard: React.FC<BusinessCardProps> = ({ business, viewMode = 'grid' }) => {
  const getVibeColor = (vibe: string) => {
    const colors: { [key: string]: string } = {
      romantic: 'bg-pink-100 text-pink-800',
      'family-friendly': 'bg-green-100 text-green-800',
      energetic: 'bg-orange-100 text-orange-800',
      quiet: 'bg-blue-100 text-blue-800',
      trendy: 'bg-purple-100 text-purple-800',
      traditional: 'bg-yellow-100 text-yellow-800',
      artistic: 'bg-indigo-100 text-indigo-800',
      outdoor: 'bg-emerald-100 text-emerald-800',
      cozy: 'bg-amber-100 text-amber-800'
    };
    return colors[vibe] || 'bg-gray-100 text-gray-800';
  };

  const formatNeighborhood = (neighborhood: string) => {
    return neighborhood.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const formatBusinessType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg line-clamp-1">{business.name}</h3>
            <div className="flex items-center text-sm text-muted-foreground mt-1">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="line-clamp-1">{formatNeighborhood(business.neighborhood)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            <Badge variant="outline" className="text-xs">
              {formatBusinessType(business.type)}
            </Badge>
            {business.vibeTags?.slice(0, 2).map((vibe, index) => (
              <Badge key={index} className={`text-xs ${getVibeColor(vibe)}`}>
                {vibe}
              </Badge>
            ))}
          </div>

          {business.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {business.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              {business.phoneNumber && (
                <div className="flex items-center">
                  <Phone className="h-3 w-3 mr-1" />
                  <span>Phone</span>
                </div>
              )}
              {business.websiteUrl && (
                <div className="flex items-center">
                  <Globe className="h-3 w-3 mr-1" />
                  <span>Website</span>
                </div>
              )}
            </div>
            
            {business.estimatedSpend && (
              <div className="text-xs text-muted-foreground">
                <span>{business.estimatedSpend.min}-{business.estimatedSpend.max} ETB</span>
              </div>
            )}
          </div>

          {business.crowdSizes && business.crowdSizes.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {business.crowdSizes.slice(0, 3).map((size, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {size.replace('-', ' ')}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BusinessCard;
