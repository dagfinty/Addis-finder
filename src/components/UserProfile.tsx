
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { User, LogOut, Settings, Crown, Star, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSubscription } from '../context/SubscriptionContext';
import { Link } from 'react-router-dom';
import AuthModal from './AuthModal';
import { supabase } from '@/integrations/supabase/client';

const UserProfile: React.FC = () => {
  const { user, signOut } = useAuth();
  const { subscriptionTier, dailyBusinessViews } = useSubscription();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      checkAdminStatus();
    }
  }, [user]);

  const checkAdminStatus = async () => {
    try {
      const { data, error } = await supabase.rpc('is_admin');
      if (!error) {
        setIsAdmin(data);
      }
    } catch (error) {
      console.error('Error checking admin status:', error);
    }
  };

  if (!user) {
    return (
      <>
        <Button onClick={() => setAuthModalOpen(true)} variant="outline" size="sm">
          <User className="h-4 w-4 mr-2" />
          Sign In
        </Button>
        <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      </>
    );
  }

  const getInitials = (email: string) => {
    return email.split('@')[0].slice(0, 2).toUpperCase();
  };

  const getUsageDisplay = () => {
    if (subscriptionTier === 'pro') {
      return 'Unlimited';
    }
    return `${dailyBusinessViews}/5`;
  };

  return (
    <div className="flex items-center gap-2">
      {/* Usage Badge */}
      <Badge variant={subscriptionTier === 'pro' ? 'default' : 'secondary'} className="flex items-center gap-1">
        {subscriptionTier === 'pro' ? (
          <>
            <Crown className="h-3 w-3 text-yellow-500" />
            Pro
          </>
        ) : (
          <>
            <Star className="h-3 w-3" />
            {getUsageDisplay()}
          </>
        )}
      </Badge>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8 relative">
              <AvatarImage src={user.user_metadata?.avatar_url} />
              <AvatarFallback>{getInitials(user.email || '')}</AvatarFallback>
              {/* Subscription overlay */}
              {subscriptionTier === 'pro' && (
                <div className="absolute -top-1 -right-1 h-4 w-4 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Crown className="h-2 w-2 text-white" />
                </div>
              )}
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <div className="flex flex-col space-y-1 p-2">
            <p className="text-sm font-medium leading-none">{user.user_metadata?.full_name || 'User'}</p>
            <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
            <div className="flex items-center gap-1 mt-1">
              <Badge variant={subscriptionTier === 'pro' ? 'default' : 'secondary'} className="text-xs">
                {subscriptionTier === 'pro' ? 'Pro' : 'Free'} Plan
              </Badge>
              {isAdmin && (
                <Badge variant="destructive" className="text-xs">
                  <Shield className="h-3 w-3 mr-1" />
                  Admin
                </Badge>
              )}
            </div>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/account" className="flex items-center">
              <Settings className="mr-2 h-4 w-4" />
              <span>Account Settings</span>
            </Link>
          </DropdownMenuItem>
          {isAdmin && (
            <DropdownMenuItem asChild>
              <Link to="/admin" className="flex items-center">
                <Shield className="mr-2 h-4 w-4" />
                <span>Admin Panel</span>
              </Link>
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={signOut}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default UserProfile;
