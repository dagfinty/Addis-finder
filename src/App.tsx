
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Explore from "./pages/Explore";
import Discover from "./pages/Discover";
import BusinessDetail from "./pages/BusinessDetail";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { SubscriptionProvider } from "./context/SubscriptionContext";
import { BusinessProvider } from "./context/BusinessContext";
import Navigation from "./components/Navigation";
import Landing from "./pages/Landing";
import SubscriptionSuccess from "./pages/SubscriptionSuccess";
import Account from "./pages/Account";
import PaymentGateway from "./pages/PaymentGateway";
import Admin from "./pages/Admin";
import { useAuth } from "./context/AuthContext";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <AuthProvider>
            <SubscriptionProvider>
              <AppContent />
            </SubscriptionProvider>
          </AuthProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <BusinessProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {!user ? (
            <>
              <Route path="/" element={<Landing />} />
              <Route path="/explore" element={<Landing />} />
              <Route path="/discover" element={<Landing />} />
              <Route path="*" element={<Landing />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Index />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/business/:id" element={<BusinessDetail />} />
              <Route path="/account" element={<Account />} />
              <Route path="/subscription-success" element={<SubscriptionSuccess />} />
              <Route path="/payment-gateway" element={<PaymentGateway />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </>
          )}
        </Routes>
        {user && <Navigation />}
      </BrowserRouter>
    </BusinessProvider>
  );
};

export default App;
