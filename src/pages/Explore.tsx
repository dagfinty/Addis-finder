
import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { useBusinesses } from "../context/BusinessContext";
import BusinessCard from "../components/BusinessCard";
import FilterPanel from "../components/FilterPanel";
import SearchBar from "../components/SearchBar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Grid2X2, List, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

type SortOption = "budget-high" | "budget-low" | "newest" | "alphabetical";

const Explore = () => {
  const { filteredBusinesses } = useBusinesses();
  const [sortOption, setSortOption] = useState<SortOption>("budget-high");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const isMobile = useIsMobile();
  
  // Auto-switch to list view on mobile for better UX
  useEffect(() => {
    if (isMobile && viewMode === "grid") {
      setViewMode("list");
    }
  }, [isMobile]);
  
  const sortedBusinesses = [...filteredBusinesses].sort((a, b) => {
    switch(sortOption) {
      case "budget-high":
        return (b.marketingBudget.max + b.marketingBudget.min) - 
               (a.marketingBudget.max + a.marketingBudget.min);
      case "budget-low":
        return (a.marketingBudget.max + a.marketingBudget.min) - 
               (b.marketingBudget.max + b.marketingBudget.min);
      case "alphabetical":
        return a.name.localeCompare(b.name);
      case "newest":
        return b.id.localeCompare(a.id);
      default:
        return 0;
    }
  });

  return (
    <Layout
      sidebar={
        <div className="h-full overflow-y-auto">
          <FilterPanel />
        </div>
      }
      header={
        <div className="flex items-center gap-2 w-full px-2 py-2">
          <div className="flex-1 min-w-0">
            <SearchBar />
          </div>
          <div className="flex items-center gap-1">
            <Label htmlFor="sort" className="sr-only">Sort by</Label>
            <Select value={sortOption} onValueChange={(value) => setSortOption(value as SortOption)}>
              <SelectTrigger className="w-8 h-8 p-0 border-none bg-transparent" id="sort">
                <Filter className="h-4 w-4" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="budget-high">Highest Budget</SelectItem>
                <SelectItem value="budget-low">Lowest Budget</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="alphabetical">A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {!isMobile && (
            <div className="flex items-center border rounded-md">
              <Button 
                variant={viewMode === "grid" ? "secondary" : "ghost"} 
                size="icon"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none h-8 w-8"
              >
                <Grid2X2 size={16} />
              </Button>
              <Button 
                variant={viewMode === "list" ? "secondary" : "ghost"} 
                size="icon"
                onClick={() => setViewMode("list")}
                className="rounded-l-none h-8 w-8"
              >
                <List size={16} />
              </Button>
            </div>
          )}
        </div>
      }
    >
      <div className="container p-2 md:p-4 mx-auto">
        <div className={`
          grid gap-3 md:gap-4
          ${viewMode === "grid" && !isMobile
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
            : "grid-cols-1"}
        `}>
          {sortedBusinesses.map((business) => (
            <BusinessCard 
              key={business.id} 
              business={business} 
              viewMode={isMobile ? "list" : viewMode}
            />
          ))}
          
          {sortedBusinesses.length === 0 && (
            <Card className="p-6 md:p-8 col-span-full text-center">
              <p className="text-muted-foreground text-sm md:text-base">No businesses match your search criteria.</p>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Explore;
