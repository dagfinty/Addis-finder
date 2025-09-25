
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Business, BusinessType, Neighborhood } from '../types/business';
import { businessService } from '../services/businessService';
import { useToast } from '@/components/ui/use-toast';

interface BusinessContextType {
  businesses: Business[];
  filteredBusinesses: Business[];
  selectedBusiness: Business | null;
  searchQuery: string;
  selectedType: string;
  selectedNeighborhood: string;
  loading: boolean;
  setSearchQuery: (query: string) => void;
  setSelectedType: (type: string) => void;
  setSelectedNeighborhood: (neighborhood: string) => void;
  selectBusiness: (business: Business | null) => void;
  applyFilters: () => void;
  addBusiness: (business: Omit<Business, 'id'>) => Promise<void>;
  updateBusiness: (business: Business) => Promise<void>;
  refreshBusinesses: () => Promise<void>;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [filteredBusinesses, setFilteredBusinesses] = useState<Business[]>([]);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('all');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const selectBusiness = (business: Business | null) => {
    setSelectedBusiness(business);
  };

  const refreshBusinesses = async () => {
    setLoading(true);
    try {
      const data = await businessService.getAllBusinesses();
      setBusinesses(data);
      applyFiltersToBusinesses(data);
    } catch (error) {
      console.error('Error refreshing businesses:', error);
      toast({
        title: 'Error',
        description: 'Failed to load businesses',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const addBusiness = async (businessData: Omit<Business, 'id'>) => {
    try {
      const newBusiness = await businessService.createBusiness(businessData);
      if (newBusiness) {
        const updatedBusinesses = [...businesses, newBusiness];
        setBusinesses(updatedBusinesses);
        applyFiltersToBusinesses(updatedBusinesses);
      }
    } catch (error) {
      console.error('Error adding business:', error);
      toast({
        title: 'Error',
        description: 'Failed to add business. Please try again.',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const updateBusiness = async (updatedBusiness: Business) => {
    try {
      const result = await businessService.updateBusiness(updatedBusiness);
      if (result) {
        const updatedBusinesses = businesses.map((business) => 
          business.id === updatedBusiness.id ? result : business
        );
        setBusinesses(updatedBusinesses);
        applyFiltersToBusinesses(updatedBusinesses);
      }
    } catch (error) {
      console.error('Error updating business:', error);
      toast({
        title: 'Error',
        description: 'Failed to update business. Please try again.',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const applyFiltersToBusinesses = (businessList: Business[]) => {
    let filtered = [...businessList];

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(business => business.type === selectedType);
    }

    // Filter by neighborhood
    if (selectedNeighborhood !== 'all') {
      filtered = filtered.filter(
        business => business.neighborhood === selectedNeighborhood
      );
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        business =>
          business.name.toLowerCase().includes(query) ||
          business.description?.toLowerCase().includes(query) ||
          business.address.toLowerCase().includes(query)
      );
    }

    setFilteredBusinesses(filtered);
  };

  const applyFilters = () => {
    applyFiltersToBusinesses(businesses);
  };

  // Apply filters whenever filter criteria change
  useEffect(() => {
    applyFilters();
  }, [selectedType, selectedNeighborhood, searchQuery, businesses]);

  // Load initial data
  useEffect(() => {
    refreshBusinesses();
  }, []);

  const value = {
    businesses,
    filteredBusinesses,
    selectedBusiness,
    searchQuery,
    selectedType,
    selectedNeighborhood,
    loading,
    setSearchQuery,
    setSelectedType,
    setSelectedNeighborhood,
    selectBusiness,
    applyFilters,
    addBusiness,
    updateBusiness,
    refreshBusinesses,
  };

  return (
    <BusinessContext.Provider value={value}>{children}</BusinessContext.Provider>
  );
}

export function useBusinesses() {
  const context = useContext(BusinessContext);
  if (context === undefined) {
    throw new Error('useBusinesses must be used within a BusinessProvider');
  }
  return context;
}
