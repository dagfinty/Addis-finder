
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star, Zap, Crown } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
  const { subscriptionTier, upgradeSubscription, manageSubscription, dailyBusinessViews } = useSubscription();

  const handleUpgrade = async () => {
    await upgradeSubscription();
  };

  const handleManage = async () => {
    await manageSubscription();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Choose Your Plan</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Free Plan */}
          <Card className={`relative ${subscriptionTier === 'free' ? 'ring-2 ring-blue-500' : ''}`}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-blue-500" />
                <CardTitle>Free Plan</CardTitle>
                {subscriptionTier === 'free' && (
                  <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Current</span>
                )}
              </div>
              <CardDescription>Perfect for casual exploration</CardDescription>
              <div className="text-2xl font-bold">Free</div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>5 business views per day</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Unlimited hangout spots</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Basic business information</span>
              </div>
              <div className="text-sm text-muted-foreground mt-4">
                Today's views: {dailyBusinessViews}/5
              </div>
            </CardContent>
          </Card>

          {/* Pro Plan */}
          <Card className={`relative ${subscriptionTier === 'pro' ? 'ring-2 ring-yellow-500' : ''}`}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Crown className="h-5 w-5 text-yellow-500" />
                <CardTitle>Pro Plan</CardTitle>
                {subscriptionTier === 'pro' && (
                  <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Current</span>
                )}
              </div>
              <CardDescription>For serious business explorers</CardDescription>
              <div className="text-2xl font-bold">150 ETB/month</div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Unlimited business views</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Unlimited hangout spots</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Marketing budget insights</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-yellow-500" />
                <span>AI-powered recommendations</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Priority support</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {subscriptionTier === 'free' ? (
            <Button onClick={handleUpgrade} className="bg-yellow-500 hover:bg-yellow-600">
              Upgrade to Pro - 150 ETB/month
            </Button>
          ) : (
            <Button onClick={handleManage} variant="outline">
              Manage Subscription
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SubscriptionModal;
