
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '@/integrations/supabase/client';

interface SubscriptionContextType {
  subscriptionTier: 'free' | 'pro';
  isSubscribed: boolean;
  loading: boolean;
  dailyBusinessViews: number;
  canViewBusiness: boolean;
  checkSubscription: () => Promise<void>;
  incrementBusinessView: () => Promise<void>;
  upgradeSubscription: () => Promise<void>;
  manageSubscription: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [subscriptionTier, setSubscriptionTier] = useState<'free' | 'pro'>('free');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dailyBusinessViews, setDailyBusinessViews] = useState(0);

  const canViewBusiness = subscriptionTier === 'pro' || dailyBusinessViews < 5;

  const checkSubscription = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      // First try to check from subscribers table directly
      const { data: subData, error: subError } = await supabase
        .from('subscribers')
        .select('subscribed, subscription_tier, subscription_end')
        .eq('user_id', user.id)
        .single();

      if (!subError && subData) {
        setIsSubscribed(subData.subscribed || false);
        setSubscriptionTier(subData.subscription_tier || 'free');
        console.log('Subscription loaded from database:', subData);
      } else {
        // Fallback to edge function if direct query fails
        try {
          const { data: functionData, error: functionError } = await supabase.functions.invoke('check-subscription');
          
          if (!functionError && functionData) {
            setIsSubscribed(functionData.subscribed || false);
            setSubscriptionTier(functionData.subscription_tier || 'free');
            console.log('Subscription loaded from function:', functionData);
          } else {
            console.log('Function error, using free tier:', functionError);
            setIsSubscribed(false);
            setSubscriptionTier('free');
          }
        } catch (funcError) {
          console.log('Function call failed, using free tier:', funcError);
          setIsSubscribed(false);
          setSubscriptionTier('free');
        }
      }

      // Get daily usage
      const { data: usageData } = await supabase
        .from('daily_usage')
        .select('businesses_viewed')
        .eq('user_id', user.id)
        .eq('date', new Date().toISOString().split('T')[0])
        .single();

      setDailyBusinessViews(usageData?.businesses_viewed || 0);
    } catch (error) {
      console.error('Error checking subscription:', error);
      // Set default values on error
      setIsSubscribed(false);
      setSubscriptionTier('free');
    } finally {
      setLoading(false);
    }
  };

  const incrementBusinessView = async () => {
    if (!user || subscriptionTier === 'pro') return;

    try {
      await supabase.rpc('increment_business_view', { user_uuid: user.id });
      setDailyBusinessViews(prev => prev + 1);
    } catch (error) {
      console.error('Error incrementing business view:', error);
    }
  };

  const upgradeSubscription = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase.functions.invoke('create-checkout');
      if (error) throw error;
      
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Error creating checkout:', error);
    }
  };

  const manageSubscription = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase.functions.invoke('customer-portal');
      if (error) throw error;
      
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Error opening customer portal:', error);
    }
  };

  useEffect(() => {
    if (user) {
      checkSubscription();
    } else {
      setLoading(false);
      setSubscriptionTier('free');
      setIsSubscribed(false);
      setDailyBusinessViews(0);
    }
  }, [user]);

  return (
    <SubscriptionContext.Provider value={{
      subscriptionTier,
      isSubscribed,
      loading,
      dailyBusinessViews,
      canViewBusiness,
      checkSubscription,
      incrementBusinessView,
      upgradeSubscription,
      manageSubscription,
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}
