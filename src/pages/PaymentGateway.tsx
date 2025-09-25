
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Upload, CreditCard, Phone, Building } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '@/integrations/supabase/client';

const PaymentGateway = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [selectedMethod, setSelectedMethod] = useState('');
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [transactionId, setTransactionId] = useState('');
  const [uploading, setUploading] = useState(false);

  const paymentMethods = [
    {
      id: 'telebirr',
      name: 'TeleBirr',
      icon: <Phone className="h-6 w-6" />,
      account: '0911234567',
      description: 'Send 150 ETB to this number'
    },
    {
      id: 'cbe',
      name: 'Commercial Bank of Ethiopia',
      icon: <Building className="h-6 w-6" />,
      account: '1000123456789',
      description: 'Transfer 150 ETB to this account'
    },
    {
      id: 'abyssinia',
      name: 'Abyssinia SuperApp',
      icon: <CreditCard className="h-6 w-6" />,
      account: '0911234567',
      description: 'Send 150 ETB using SuperApp'
    }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setScreenshot(file);
    }
  };

  const uploadScreenshot = async (file: File): Promise<string | null> => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user?.id}-${Date.now()}.${fileExt}`;
      
      // For now, we'll just return a placeholder URL
      // In a real implementation, you would upload to Supabase Storage
      return `payment-screenshots/${fileName}`;
    } catch (error) {
      console.error('Upload error:', error);
      return null;
    }
  };

  const handleSubmitPayment = async () => {
    if (!selectedMethod || !screenshot || !transactionId || !user) {
      toast({
        title: "Missing Information",
        description: "Please select a payment method, upload screenshot, and enter transaction ID.",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    
    try {
      // Upload screenshot (placeholder for now)
      const screenshotUrl = await uploadScreenshot(screenshot);
      
      if (!screenshotUrl) {
        throw new Error('Failed to upload screenshot');
      }

      // Submit payment to database
      const { error } = await supabase
        .from('payment_submissions')
        .insert({
          user_id: user.id,
          user_email: user.email || '',
          payment_method: selectedMethod,
          transaction_id: transactionId,
          amount: 150,
          screenshot_url: screenshotUrl,
          status: 'pending'
        });

      if (error) throw error;
      
      toast({
        title: "Payment Submitted",
        description: "Your payment has been submitted for verification. You'll be notified within 24 hours.",
      });
      
      navigate('/subscription-success');
    } catch (error) {
      console.error('Submission error:', error);
      toast({
        title: "Submission Failed",
        description: "Failed to submit payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-center">Upgrade to Pro - 150 ETB/month</CardTitle>
          <p className="text-center text-muted-foreground">
            Choose your payment method and upload payment screenshot
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Payment Methods */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Select Payment Method</Label>
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedMethod === method.id 
                    ? 'border-yellow-500 bg-yellow-50' 
                    : 'border-border hover:border-yellow-300'
                }`}
                onClick={() => setSelectedMethod(method.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className="text-yellow-500">{method.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{method.name}</h3>
                    <p className="text-sm text-muted-foreground">{method.description}</p>
                    <p className="text-sm font-mono font-semibold">Account: {method.account}</p>
                  </div>
                  <div className="w-4 h-4 border-2 border-yellow-500 rounded-full flex items-center justify-center">
                    {selectedMethod === method.id && (
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Transaction ID */}
          <div className="space-y-2">
            <Label htmlFor="transaction-id">Transaction ID</Label>
            <Input
              id="transaction-id"
              value={transactionId}
              onChange={(e) => setTransactionId(e.target.value)}
              placeholder="Enter transaction/reference ID"
            />
          </div>

          {/* Screenshot Upload */}
          <div className="space-y-2">
            <Label htmlFor="screenshot">Upload Payment Screenshot</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">
                Click to upload payment screenshot
              </p>
              <Input
                id="screenshot"
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                variant="outline"
                onClick={() => document.getElementById('screenshot')?.click()}
              >
                Choose File
              </Button>
              {screenshot && (
                <p className="text-sm text-green-600 mt-2">
                  ✓ {screenshot.name} selected
                </p>
              )}
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSubmitPayment}
              disabled={uploading || !selectedMethod || !screenshot || !transactionId}
              className="flex-1 bg-yellow-500 hover:bg-yellow-600"
            >
              {uploading ? 'Submitting...' : 'Submit Payment'}
            </Button>
          </div>

          <div className="text-xs text-muted-foreground text-center">
            Your payment will be verified within 24 hours. You'll receive an email confirmation once approved.
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentGateway;
