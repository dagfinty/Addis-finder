
import React, { ReactNode, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import UserProfile from "./UserProfile";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

interface LayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
  header?: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children, sidebar, header }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <div className="border-b bg-card sticky top-0 z-30">
        <div className="flex h-12 md:h-14 items-center justify-between px-2 md:px-4">
          <div className="flex items-center flex-1 min-w-0">
            {/* Mobile sidebar toggle */}
            {sidebar && isMobile && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="mr-2 p-1.5"
              >
                <Menu className="h-5 w-5" />
              </Button>
            )}
            <div className="flex-1 min-w-0">
              {header}
            </div>
          </div>
          <div className="flex items-center space-x-1 md:space-x-2 ml-2">
            <UserProfile />
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex relative">
        {/* Sidebar */}
        {sidebar && (
          <>
            {/* Mobile sidebar overlay */}
            {isMobile && sidebarOpen && (
              <div 
                className="fixed inset-0 bg-black/50 z-40"
                onClick={() => setSidebarOpen(false)}
              />
            )}
            
            {/* Sidebar content */}
            <div className={`
              ${isMobile ? 'fixed' : 'relative'}
              ${isMobile && !sidebarOpen ? '-translate-x-full' : 'translate-x-0'}
              transition-transform duration-300 ease-in-out
              ${isMobile ? 'z-50 w-80' : 'w-80'}
              border-r bg-card min-h-[calc(100vh-3rem)] md:min-h-[calc(100vh-3.5rem)] p-2 md:p-4
              ${isMobile ? 'top-12' : ''}
            `}>
              {/* Mobile close button */}
              {isMobile && (
                <div className="flex justify-end mb-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSidebarOpen(false)}
                    className="p-1.5"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              )}
              {sidebar}
            </div>
          </>
        )}
        
        {/* Main Content Area */}
        <div className="flex-1 min-h-[calc(100vh-3rem)] md:min-h-[calc(100vh-3.5rem)]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
