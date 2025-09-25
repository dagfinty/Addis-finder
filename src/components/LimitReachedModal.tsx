
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertCircle, Crown } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

interface LimitReachedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LimitReachedModal: React.FC<LimitReachedModalProps> = ({ isOpen, onClose }) => {
  const { upgradeSubscription, dailyBusinessViews } = useSubscription();

  const handleUpgrade = async () => {
    await upgradeSubscription();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="h-6 w-6 text-orange-500" />
            <DialogTitle>Daily Limit Reached</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-muted-foreground">
            You've reached your daily limit of 5 business views ({dailyBusinessViews}/5).
          </p>
          
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="h-5 w-5 text-yellow-500" />
              <span className="font-semibold">Upgrade to Pro</span>
            </div>
            <ul className="text-sm space-y-1">
              <li>• Unlimited business views</li>
              <li>• See marketing budgets</li>
              <li>• AI-powered features</li>
              <li>• Priority support</li>
            </ul>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Maybe Later
            </Button>
            <Button onClick={handleUpgrade} className="flex-1 bg-yellow-500 hover:bg-yellow-600">
              Upgrade Now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LimitReachedModal;
