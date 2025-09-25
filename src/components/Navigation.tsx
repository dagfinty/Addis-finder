
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, ExternalLink, Compass } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSubscription } from "../context/SubscriptionContext";
import SubscriptionModal from "./SubscriptionModal";

const Navigation = () => {
  const location = useLocation();
  const { theme } = useTheme();
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  
  return (
    <>
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-20">
        <div className="bg-card shadow-lg rounded-full border border-border p-1 flex flex-col md:flex-row">
          <div className="flex items-center mx-2 font-bold text-ethiopia-primary text-sm">
            <img src="/logo.png" alt="Logo" className="h-6 w-6 object-contain mr-2" />
            ADDIS FINDER
          </div>
          
          <div className="flex">
            <Button
              variant={location.pathname === "/" ? "secondary" : "ghost"}
              size="sm"
              className="rounded-full"
              asChild
            >
              <Link to="/">
                <MapPin className="h-4 w-4 mr-1" />
                Map
              </Link>
            </Button>
            <Button
              variant={location.pathname === "/explore" ? "secondary" : "ghost"}
              size="sm"
              className="rounded-full"
              asChild
            >
              <Link to="/explore">
                <ExternalLink className="h-4 w-4 mr-1" />
                Explore
              </Link>
            </Button>
            <Button
              variant={location.pathname === "/discover" ? "secondary" : "ghost"}
              size="sm"
              className="rounded-full"
              asChild
            >
              <Link to="/discover">
                <Compass className="h-4 w-4 mr-1" />
                Discover
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <SubscriptionModal 
        isOpen={showSubscriptionModal} 
        onClose={() => setShowSubscriptionModal(false)} 
      />
    </>
  );
};

export default Navigation;
