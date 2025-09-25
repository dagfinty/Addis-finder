import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Search, Star, Users, Camera, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '../components/ThemeToggle';
import AuthModal from '../components/AuthModal';
import { useState } from 'react';

const Landing = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 sticky top-0 z-50">
        <div className="container flex h-14 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <img src="/logo.png" alt="Logo" className="h-8 w-8 object-contain" />
            <span className="font-bold text-xl text-ethiopia-primary">Addis Finder</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={() => setAuthModalOpen(true)} variant="outline" size="sm">
              Sign In
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-ethiopia-primary/10 via-background to-ethiopia-accent/10" />
        <div className="container relative px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight animate-fade-in">
              Discover Amazing Places in{' '}
              <span className="text-ethiopia-primary">Addis Ababa</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Find the best restaurants, cafes, bars, and entertainment venues in Ethiopia's vibrant capital. 
              Connect with local businesses and discover hidden gems through our community-driven platform.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Button asChild size="lg" className="bg-ethiopia-primary hover:bg-ethiopia-primary/90">
                <Link to="/explore">
                  <Search className="mr-2 h-4 w-4" />
                  Start Exploring
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => setAuthModalOpen(true)}
                className="hover-scale"
              >
                Join Community
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose Addis Finder?</h2>
            <p className="mt-4 text-muted-foreground">
              Everything you need to discover and connect with Addis Ababa's vibrant business scene
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-hover animate-fade-in">
              <CardHeader>
                <MapPin className="h-10 w-10 text-ethiopia-primary mb-4" />
                <CardTitle>Interactive Map</CardTitle>
                <CardDescription>
                  Explore businesses on our interactive map with real-time locations and detailed information
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="card-hover animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <Star className="h-10 w-10 text-ethiopia-accent mb-4" />
                <CardTitle>Community Reviews</CardTitle>
                <CardDescription>
                  Read authentic reviews from locals and travelers to make informed decisions
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="card-hover animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <Camera className="h-10 w-10 text-ethiopia-secondary mb-4" />
                <CardTitle>Photo Sharing</CardTitle>
                <CardDescription>
                  Share and view photos of places to get a real feel before visiting
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
            <p className="mt-4 text-muted-foreground">
              Simple steps to discover amazing places in Addis Ababa
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in">
              <div className="mx-auto w-16 h-16 bg-ethiopia-primary/10 rounded-full flex items-center justify-center mb-6">
                <Search className="h-8 w-8 text-ethiopia-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">1. Search & Discover</h3>
              <p className="text-muted-foreground">
                Use our powerful search and filter tools to find exactly what you're looking for
              </p>
            </div>
            
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="mx-auto w-16 h-16 bg-ethiopia-accent/10 rounded-full flex items-center justify-center mb-6">
                <MapPin className="h-8 w-8 text-ethiopia-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4">2. Explore Details</h3>
              <p className="text-muted-foreground">
                View detailed information, photos, reviews, and location on our interactive map
              </p>
            </div>
            
            <div className="text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="mx-auto w-16 h-16 bg-ethiopia-secondary/10 rounded-full flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-ethiopia-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">3. Share & Connect</h3>
              <p className="text-muted-foreground">
                Leave reviews, share photos, and help others discover great places
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-ethiopia-primary text-white">
        <div className="container px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">
            Ready to Explore Addis Ababa?
          </h2>
          <p className="text-xl mb-8 text-ethiopia-light animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Join thousands of locals and visitors discovering the best of Ethiopia's capital
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Button asChild size="lg" variant="secondary" className="bg-white text-ethiopia-primary hover:bg-gray-100">
              <Link to="/explore">
                <Compass className="mr-2 h-4 w-4" />
                Start Exploring Now
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={() => setAuthModalOpen(true)}
              className="border-white text-white hover:bg-white hover:text-ethiopia-primary"
            >
              Create Account
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <img src="/logo.png" alt="Logo" className="h-8 w-8 object-contain" />
                <span className="font-bold text-xl text-ethiopia-primary">Addis Finder</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Your ultimate guide to discovering amazing places in Addis Ababa. 
                Connect with local businesses and explore Ethiopia's vibrant capital.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/explore" className="hover:text-ethiopia-primary transition-colors">Explore</Link></li>
                <li><Link to="/discover" className="hover:text-ethiopia-primary transition-colors">Discover</Link></li>
                <li><Link to="/" className="hover:text-ethiopia-primary transition-colors">Map View</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Restaurants</li>
                <li>Cafes</li>
                <li>Entertainment</li>
                <li>Shopping</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Addis Finder. Developed by <span className="text-ethiopia-primary font-semibold">DAGMAWI ALEMAYEHU</span></p>
          </div>
        </div>
      </footer>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
};

export default Landing;
