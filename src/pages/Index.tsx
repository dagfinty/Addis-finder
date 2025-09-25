
import React from "react";
import Layout from "../components/Layout";
import MapView from "../components/MapView";
import FilterPanel from "../components/FilterPanel";
import SearchBar from "../components/SearchBar";
import BusinessDetails from "../components/BusinessDetails";
import { BusinessProvider } from "../context/BusinessContext";
import { ThemeProvider } from "../context/ThemeContext";
import { useBusinesses } from "../context/BusinessContext";
import { useIsMobile } from "@/hooks/use-mobile";

// Main sidebar content component
const SidebarContent = () => {
  const isMobile = useIsMobile();
  
  return (
    <div className="flex flex-col h-full gap-2 md:gap-4">
      <div className={isMobile ? "max-h-60 overflow-y-auto" : ""}>
        <FilterPanel />
      </div>
      <div className="flex-1 overflow-hidden flex flex-col min-h-0">
        <BusinessDetailsWrapper />
      </div>
    </div>
  );
};

// Wrapper for business details to access context
const BusinessDetailsWrapper = () => {
  const { selectedBusiness } = useBusinesses();
  return <BusinessDetails business={selectedBusiness} />;
};

const IndexContent = () => {
  const isMobile = useIsMobile();
  
  return (
    <Layout
      sidebar={<SidebarContent />}
      header={
        <div className="w-full">
          <SearchBar />
        </div>
      }
    >
      <div className={`${isMobile ? 'h-[calc(100vh-3rem)]' : 'h-[calc(100vh-3.5rem)]'} relative`}>
        <MapView />
      </div>
    </Layout>
  );
};

// Root component with providers
const Index = () => {
  return (
    <ThemeProvider>
      <BusinessProvider>
        <IndexContent />
      </BusinessProvider>
    </ThemeProvider>
  );
};

export default Index;
