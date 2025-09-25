
import React, { useState } from "react";
import { 
  Card, 
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { VibeTag, CrowdSize } from "../types/business";
import { neighborhoods, businessTypes } from "../data/mockBusinesses";

interface DiscoverFiltersProps {
  onApplyFilters: (filters: DiscoverFilterValues) => void;
  className?: string;
}

export interface DiscoverFilterValues {
  neighborhood: string;
  businessType: string;
  budget: [number, number];
  vibeTags: VibeTag[];
  crowdSizes: CrowdSize[];
}

const DEFAULT_FILTERS: DiscoverFilterValues = {
  neighborhood: "all",
  businessType: "all",
  budget: [0, 5000],
  vibeTags: [],
  crowdSizes: [],
};

const availableVibeTags: VibeTag[] = [
  "romantic", "family-friendly", "energetic", "quiet", "trendy", 
  "traditional", "artistic", "outdoor", "cozy"
];

const availableCrowdSizes: CrowdSize[] = [
  "solo", "couples", "small-groups", "large-groups", "any"
];

const DiscoverFilters: React.FC<DiscoverFiltersProps> = ({ onApplyFilters, className }) => {
  const [filters, setFilters] = useState<DiscoverFilterValues>({...DEFAULT_FILTERS});
  
  const handleBudgetChange = (value: number[]) => {
    setFilters({
      ...filters,
      budget: [value[0], value[1]] as [number, number],
    });
  };
  
  const toggleVibeTag = (tag: VibeTag) => {
    if (filters.vibeTags.includes(tag)) {
      setFilters({
        ...filters,
        vibeTags: filters.vibeTags.filter((t) => t !== tag),
      });
    } else {
      setFilters({
        ...filters,
        vibeTags: [...filters.vibeTags, tag],
      });
    }
  };
  
  const toggleCrowdSize = (size: CrowdSize) => {
    if (filters.crowdSizes.includes(size)) {
      setFilters({
        ...filters,
        crowdSizes: filters.crowdSizes.filter((s) => s !== size),
      });
    } else {
      setFilters({
        ...filters,
        crowdSizes: [...filters.crowdSizes, size],
      });
    }
  };
  
  const applyFilters = () => {
    onApplyFilters(filters);
  };
  
  const resetFilters = () => {
    setFilters({...DEFAULT_FILTERS});
    onApplyFilters({...DEFAULT_FILTERS});
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          Filters
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            Reset
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Location</label>
          <Select
            value={filters.neighborhood}
            onValueChange={(value) => setFilters({ ...filters, neighborhood: value })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              {neighborhoods.map((neighborhood) => (
                <SelectItem key={neighborhood.value} value={neighborhood.value}>
                  {neighborhood.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Type</label>
          <Select
            value={filters.businessType}
            onValueChange={(value) => setFilters({ ...filters, businessType: value })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {businessTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Budget (ETB)</label>
          <div className="pt-2 pb-6 px-1">
            <Slider
              defaultValue={[filters.budget[0], filters.budget[1]]}
              min={0}
              max={10000}
              step={100}
              onValueChange={handleBudgetChange}
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span>{filters.budget[0]} ETB</span>
            <span>{filters.budget[1]} ETB</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Vibe</label>
          <div className="flex flex-wrap gap-1">
            {availableVibeTags.map((tag) => (
              <Badge 
                key={tag}
                variant={filters.vibeTags.includes(tag) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleVibeTag(tag)}
              >
                {tag.replace("-", " ")}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Group Size</label>
          <div className="flex flex-wrap gap-1">
            {availableCrowdSizes.map((size) => (
              <Badge 
                key={size}
                variant={filters.crowdSizes.includes(size) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleCrowdSize(size)}
              >
                {size.replace("-", " ")}
              </Badge>
            ))}
          </div>
        </div>

        <Button onClick={applyFilters} className="w-full">
          Apply Filters
        </Button>
      </CardContent>
    </Card>
  );
};

export default DiscoverFilters;
