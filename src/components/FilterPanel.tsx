
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { useBusinesses } from '../context/BusinessContext';
import { businessTypes, neighborhoods } from '../data/mockBusinesses';

const FilterPanel = () => {
  const { selectedType, selectedNeighborhood, setSelectedType, setSelectedNeighborhood } = useBusinesses();

  return (
    <div className="space-y-4 p-4 bg-card rounded-lg border border-border">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-lg">Filters</h3>
        <Filter className="h-5 w-5 text-muted-foreground" />
      </div>
      
      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="businessType">Business Type</Label>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger id="businessType">
              <SelectValue placeholder="Select business type" />
            </SelectTrigger>
            <SelectContent position="popper" className="max-h-80">
              {businessTypes.map(type => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="neighborhood">Neighborhood</Label>
          <Select value={selectedNeighborhood} onValueChange={setSelectedNeighborhood}>
            <SelectTrigger id="neighborhood">
              <SelectValue placeholder="Select neighborhood" />
            </SelectTrigger>
            <SelectContent position="popper" className="max-h-80">
              {neighborhoods.map(neighborhood => (
                <SelectItem key={neighborhood.value} value={neighborhood.value}>
                  {neighborhood.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="pt-2">
          <Button 
            variant="outline" 
            className="w-full" 
            onClick={() => {
              setSelectedType('all');
              setSelectedNeighborhood('all');
            }}
          >
            Reset Filters
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
