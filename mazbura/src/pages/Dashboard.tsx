import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { MeetingCard } from '@/components/features/MeetingCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useQuery } from '@tanstack/react-query';
import { apiService } from '@/services/api';
import { authStore } from '@/store/authStore';
import { ROUTES } from '@/config/routes';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = authStore.getUser();

  // Fetch meetings data
  const { data: meetingsData, isLoading: meetingsLoading } = useQuery({
    queryKey: ['meetings', { limit: 5 }],
    queryFn: async () => {
      try {
        const response = await apiService.getMeetings({ limit: 5 });
        return response.data;
      } catch (error) {
        console.error('[v0] Failed to fetch meetings:', error);
        return { meetings: [] };
      }
    },
  });

  // Fetch usage data
  const { data: usageData, isLoading: usageLoading } = useQuery({
    queryKey: ['usage'],
    queryFn: async () => {
      try {
        const response = await apiService.getUsage();
        return response.data;
      } catch (error) {
        console.error('[v0] Failed to fetch usage:', error);
        return { minutes_used: 0, minutes_available: 300 };
      }
    },
  });

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Welcome back, {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here&apos;s what&apos;s happening with your meetings today.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Button
            onClick={() => navigate(ROUTES.UPLOAD)}
            className="h-auto py-4 flex flex-col items-center justify-center gap-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <div>
              <p className="font-semibold">Upload Meeting</p>
              <p className="text-sm opacity-90">Record or upload a new meeting</p>
            </div>
          </Button>

          <Button
            variant="outline"
            onClick={() => navigate(ROUTES.MEETINGS)}
            className="h-auto py-4 flex flex-col items-center justify-center gap-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2-5a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-semibold">View Meetings</p>
              <p className="text-sm opacity-90">Browse your meeting library</p>
            </div>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Usage Card */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {usageLoading ? (
                <>
                  <Skeleton variant="rectangular" className="h-8" />
                  <Skeleton variant="text" />
                </>
              ) : (
                <>
                  <ProgressBar
                    value={usageData?.minutes_used || 0}
                    max={usageData?.minutes_available || 300}
                    variant="default"
                    showPercentage
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {usageData?.minutes_used || 0} / {usageData?.minutes_available || 300} minutes
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          {/* Meetings Count */}
          <Card>
            <CardHeader>
              <CardTitle>Total Meetings</CardTitle>
            </CardHeader>
            <CardContent>
              {meetingsLoading ? (
                <Skeleton variant="rectangular" className="h-12" />
              ) : (
                <p className="text-4xl font-bold text-signal-blue">
                  {meetingsData?.meetings?.length || 0}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Action Items Count */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-teal">
                {meetingsData?.pending_actions || 0}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Meetings */}
        <Card className="mb-8">
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Recent Meetings</CardTitle>
            <Button
              variant="ghost"
              onClick={() => navigate(ROUTES.MEETINGS)}
              className="text-signal-blue"
            >
              View all →
            </Button>
          </CardHeader>
          <CardContent>
            {meetingsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} variant="rectangular" className="h-32" />
                ))}
              </div>
            ) : meetingsData?.meetings?.length === 0 ? (
              <EmptyState
                icon={
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                }
                title="No meetings yet"
                description="Upload your first meeting to get started"
                action={{
                  label: 'Upload Meeting',
                  onClick: () => navigate(ROUTES.UPLOAD),
                }}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {meetingsData?.meetings?.slice(0, 4).map((meeting: any) => (
                  <MeetingCard
                    key={meeting.id}
                    id={meeting.id}
                    title={meeting.title}
                    date={new Date(meeting.created_at)}
                    duration={meeting.duration}
                    status={meeting.status}
                    actionCount={meeting.action_count}
                    onClick={() => navigate(`${ROUTES.MEETINGS}/${meeting.id}`)}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
