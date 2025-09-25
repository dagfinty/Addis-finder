
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { Users, CreditCard, TrendingUp, Settings, Shield, Check, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PaymentSubmission {
  id: string;
  user_email: string;
  payment_method: string;
  transaction_id: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  screenshot_url: string | null;
  submitted_at: string;
  user_id: string;
  reviewed_at?: string | null;
  reviewed_by?: string | null;
  notes?: string | null;
}

interface UserWithSubscription {
  id: string;
  email: string;
  full_name: string;
  subscription_tier: string;
  subscribed: boolean;
  role: string;
}

const Admin = () => {
  const { toast } = useToast();
  const [paymentSubmissions, setPaymentSubmissions] = useState<PaymentSubmission[]>([]);
  const [users, setUsers] = useState<UserWithSubscription[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeSubscriptions: 0,
    pendingPayments: 0,
    monthlyRevenue: 0
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      setLoading(true);
      console.log('Loading admin data...');
      
      // Load payment submissions
      const { data: payments, error: paymentsError } = await supabase
        .from('payment_submissions')
        .select('*')
        .order('submitted_at', { ascending: false });
      
      if (paymentsError) {
        console.error('Payments error:', paymentsError);
        if (paymentsError.code === '42501') {
          toast({
            title: "Access Denied",
            description: "You don't have permission to access payment submissions. Make sure you have admin privileges.",
            variant: "destructive",
          });
        } else {
          throw paymentsError;
        }
      } else {
        const typedPayments: PaymentSubmission[] = (payments || []).map(payment => ({
          ...payment,
          status: payment.status as 'pending' | 'approved' | 'rejected'
        }));
        setPaymentSubmissions(typedPayments);
        console.log('Payments loaded:', typedPayments.length);
      }

      // Load users from profiles table only (avoid auth.users)
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('*');
      
      if (profilesError) {
        console.error('Profiles error:', profilesError);
        throw profilesError;
      }

      // Load subscribers separately  
      const { data: subscribers, error: subscribersError } = await supabase
        .from('subscribers')
        .select('*');
      
      if (subscribersError) {
        console.error('Subscribers error:', subscribersError);
      }

      // Load user roles separately
      const { data: userRoles, error: rolesError } = await supabase
        .from('user_roles')
        .select('*');
      
      if (rolesError) {
        console.error('User roles error:', rolesError);
      }

      // Combine the data without using auth.users
      const formattedUsers = (profiles || []).map(profile => {
        const subscriber = (subscribers || []).find(sub => sub.user_id === profile.id);
        const userRole = (userRoles || []).find(role => role.user_id === profile.id);
        
        return {
          id: profile.id,
          email: subscriber?.email || 'No email', // Use subscriber email or fallback
          full_name: profile.full_name || 'No name',
          subscription_tier: subscriber?.subscription_tier || 'free',
          subscribed: subscriber?.subscribed || false,
          role: userRole?.role || 'user'
        };
      });
      
      setUsers(formattedUsers);
      console.log('Users loaded:', formattedUsers.length);

      // Calculate statistics
      const totalUsers = formattedUsers.length;
      const activeSubscriptions = formattedUsers.filter(u => u.subscribed).length;
      const pendingPayments = paymentSubmissions.filter(p => p.status === 'pending').length;
      const approvedPayments = paymentSubmissions.filter(p => p.status === 'approved').length;
      const monthlyRevenue = approvedPayments * 150;

      setStats({
        totalUsers,
        activeSubscriptions,
        pendingPayments,
        monthlyRevenue
      });

      console.log('Admin data loaded successfully');
    } catch (error) {
      console.error('Error loading admin data:', error);
      toast({
        title: "Error",
        description: "Failed to load admin data. Check console for details.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentAction = async (paymentId: string, action: 'approved' | 'rejected') => {
    try {
      const { error } = await supabase
        .from('payment_submissions')
        .update({ 
          status: action,
          reviewed_at: new Date().toISOString()
        })
        .eq('id', paymentId);

      if (error) throw error;

      // If approved, update user subscription
      if (action === 'approved') {
        const payment = paymentSubmissions.find(p => p.id === paymentId);
        if (payment) {
          await supabase
            .from('subscribers')
            .upsert({
              user_id: payment.user_id,
              email: payment.user_email,
              subscribed: true,
              subscription_tier: 'pro',
              subscription_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
              updated_at: new Date().toISOString()
            }, { onConflict: 'email' });
        }
      }

      toast({
        title: "Success",
        description: `Payment ${action} successfully.`,
      });

      loadAdminData(); // Refresh data
    } catch (error) {
      console.error(`Error ${action} payment:`, error);
      toast({
        title: "Error",
        description: `Failed to ${action} payment.`,
        variant: "destructive",
      });
    }
  };

  const handleUserRoleChange = async (userId: string, newRole: string) => {
    try {
      if (newRole === 'admin') {
        await supabase
          .from('user_roles')
          .upsert({
            user_id: userId,
            role: 'admin'
          }, { onConflict: 'user_id,role' });
      } else {
        await supabase
          .from('user_roles')
          .delete()
          .eq('user_id', userId)
          .eq('role', 'admin');
      }

      toast({
        title: "Success",
        description: `User role updated to ${newRole}.`,
      });

      loadAdminData();
    } catch (error) {
      console.error('Error updating user role:', error);
      toast({
        title: "Error",
        description: "Failed to update user role.",
        variant: "destructive",
      });
    }
  };

  const handleSubscriptionChange = async (userId: string, email: string, newTier: string) => {
    try {
      const subscribed = newTier !== 'free';
      const subscriptionEnd = subscribed 
        ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        : null;

      await supabase
        .from('subscribers')
        .upsert({
          user_id: userId,
          email: email,
          subscribed: subscribed,
          subscription_tier: newTier,
          subscription_end: subscriptionEnd,
          updated_at: new Date().toISOString()
        }, { onConflict: 'email' });

      toast({
        title: "Success",
        description: `User subscription updated to ${newTier}.`,
      });

      loadAdminData();
    } catch (error) {
      console.error('Error updating subscription:', error);
      toast({
        title: "Error",
        description: "Failed to update subscription.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background p-4 flex items-center justify-center">Loading admin data...</div>;
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage users, subscriptions, and payments</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{stats.totalUsers}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CreditCard className="h-8 w-8 text-green-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Active Subscriptions</p>
                  <p className="text-2xl font-bold">{stats.activeSubscriptions}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Settings className="h-8 w-8 text-orange-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Pending Payments</p>
                  <p className="text-2xl font-bold">{stats.pendingPayments}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                  <p className="text-2xl font-bold">{stats.monthlyRevenue} ETB</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="payments" className="space-y-6">
          <TabsList>
            <TabsTrigger value="payments">Payment Verification</TabsTrigger>
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>Payment Submissions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentSubmissions.map((payment) => (
                    <div key={payment.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="font-semibold">{payment.user_email}</p>
                          <p className="text-sm text-muted-foreground">
                            {payment.payment_method} • {payment.transaction_id}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Amount: {payment.amount} ETB
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Submitted: {new Date(payment.submitted_at).toLocaleDateString()}
                          </p>
                          {payment.screenshot_url && (
                            <p className="text-xs text-blue-600">Screenshot: {payment.screenshot_url}</p>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={
                              payment.status === 'pending' ? 'secondary' :
                              payment.status === 'approved' ? 'default' : 'destructive'
                            }
                          >
                            {payment.status}
                          </Badge>
                          {payment.status === 'pending' && (
                            <div className="flex space-x-2">
                              <Button 
                                size="sm" 
                                onClick={() => handlePaymentAction(payment.id, 'approved')}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <Check className="h-4 w-4 mr-1" />
                                Approve
                              </Button>
                              <Button 
                                size="sm" 
                                variant="destructive"
                                onClick={() => handlePaymentAction(payment.id, 'rejected')}
                              >
                                <X className="h-4 w-4 mr-1" />
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {paymentSubmissions.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">No payment submissions found.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="font-semibold">{user.full_name || 'No name'}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <div className="flex gap-2">
                            <Badge variant={user.subscribed ? 'default' : 'secondary'}>
                              {user.subscription_tier}
                            </Badge>
                            <Badge variant={user.role === 'admin' ? 'destructive' : 'outline'}>
                              {user.role}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="space-y-2">
                            <Label className="text-xs">Subscription</Label>
                            <Select 
                              value={user.subscription_tier} 
                              onValueChange={(value) => handleSubscriptionChange(user.id, user.email, value)}
                            >
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="free">Free</SelectItem>
                                <SelectItem value="pro">Pro</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs">Role</Label>
                            <Select 
                              value={user.role} 
                              onValueChange={(value) => handleUserRoleChange(user.id, value)}
                            >
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="user">User</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {users.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">No users found.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Analytics dashboard coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
