import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema, type ProfileInput } from '@/lib/validation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Toggle } from '@/components/ui/Toggle';
import { Avatar } from '@/components/ui/Avatar';
import { LanguageSelector } from '@/components/features/LanguageSelector';
import { useToast } from '@/components/ui/Toast';
import { authStore } from '@/store/authStore';
import { apiService } from '@/services/api';

const Settings: React.FC = () => {
  const { showToast } = useToast();
  const user = authStore.getUser();
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'billing'>('profile');
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      avatar: user?.avatar,
    },
  });

  const onSubmit = async (data: ProfileInput) => {
    try {
      setIsLoading(true);
      await apiService.updateProfile(data);
      authStore.setUser({ ...user, ...data } as any);
      showToast('Profile updated successfully', 'success');
    } catch (error) {
      console.error('[v0] Profile update error:', error);
      showToast('Failed to update profile', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Settings Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              activeTab === 'profile'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400'
            }`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab('preferences')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              activeTab === 'preferences'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400'
            }`}
          >
            Preferences
          </button>
          <button
            onClick={() => setActiveTab('billing')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              activeTab === 'billing'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400'
            }`}
          >
            Billing
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Avatar */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Picture</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-6">
                <Avatar name={user?.name} size="lg" src={user?.avatar} />
                <Button variant="outline">Change Avatar</Button>
              </CardContent>
            </Card>

            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Full Name"
                  placeholder="Your name"
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="your@email.com"
                  error={errors.email?.message}
                  {...register('email')}
                  disabled
                />
              </CardContent>
            </Card>

            {/* Password */}
            <Card>
              <CardHeader>
                <CardTitle>Password</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline">Change Password</Button>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button type="submit" loading={isLoading} disabled={isLoading}>
                Save Changes
              </Button>
            </div>
          </form>
        )}

        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <div className="space-y-6">
            {/* Language */}
            <Card>
              <CardHeader>
                <CardTitle>Language</CardTitle>
              </CardHeader>
              <CardContent>
                <LanguageSelector label="Preferred Language" />
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Toggle
                  label="Email Notifications"
                  description="Receive updates about your meetings"
                  defaultChecked
                />
                <Toggle
                  label="Meeting Reminders"
                  description="Get reminders before upcoming meetings"
                  defaultChecked
                />
                <Toggle
                  label="Weekly Summary"
                  description="Receive a weekly summary of your meetings"
                  defaultChecked
                />
              </CardContent>
            </Card>

            {/* Privacy */}
            <Card>
              <CardHeader>
                <CardTitle>Privacy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Toggle
                  label="Share Anonymized Data"
                  description="Help us improve by sharing anonymized usage data"
                />
                <Toggle
                  label="Enable Analytics"
                  description="Allow us to track your usage patterns"
                  defaultChecked
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Billing Tab */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            {/* Current Plan */}
            <Card>
              <CardHeader>
                <CardTitle>Current Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      Pro Plan
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      300 minutes/month
                    </p>
                  </div>
                  <Button variant="outline">Upgrade</Button>
                </div>
              </CardContent>
            </Card>

            {/* Billing History */}
            <Card>
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <p className="text-gray-600 dark:text-gray-400">
                    No billing history yet
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card variant="outlined" className="border-red-200 dark:border-red-900">
              <CardHeader>
                <CardTitle className="text-red-600 dark:text-red-400">
                  Danger Zone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="danger" size="sm">
                  Delete Account
                </Button>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  This action cannot be undone
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
