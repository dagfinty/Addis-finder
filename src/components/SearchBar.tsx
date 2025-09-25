
import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useBusinesses } from '../context/BusinessContext';
import { useIsMobile } from "@/hooks/use-mobile";

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useBusinesses();
  const isMobile = useIsMobile();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is automatically applied via context effect
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center w-full">
      <Input
        type="text"
        placeholder={isMobile ? "Search businesses..." : "Search businesses by name, type or location..."}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className={`pr-10 w-full ${isMobile ? 'text-sm h-9' : ''}`}
      />
      <Button 
        type="submit" 
        size="icon" 
        variant="ghost" 
        className={`absolute right-0 ${isMobile ? 'h-9 w-9' : 'h-full'} rounded-l-none`}
      >
        <Search className={`${isMobile ? 'h-3.5 w-3.5' : 'h-4 w-4'}`} />
      </Button>
    </form>
  );
};

export default SearchBar;
