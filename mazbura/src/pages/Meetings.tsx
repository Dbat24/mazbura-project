import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { MeetingCard } from '@/components/features/MeetingCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useQuery } from '@tanstack/react-query';
import { apiService } from '@/services/api';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

const Meetings: React.FC = () => {
  const navigate = useNavigate();

  const { data: meetingsData, isLoading } = useQuery({
    queryKey: ['meetings'],
    queryFn: async () => {
      try {
        const response = await apiService.getMeetings();
        return response.data;
      } catch (error) {
        console.error('[v0] Failed to fetch meetings:', error);
        return { meetings: [] };
      }
    },
  });

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Meetings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Browse and manage all your recorded meetings
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} variant="rectangular" className="h-48" />
            ))}
          </div>
        ) : meetingsData?.meetings?.length === 0 ? (
          <EmptyState
            icon={
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                />
              </svg>
            }
            title="No meetings yet"
            description="Start by uploading your first meeting to get AI-powered insights"
            action={{
              label: 'Upload Meeting',
              onClick: () => navigate(ROUTES.UPLOAD),
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {meetingsData?.meetings?.map((meeting: any) => (
              <MeetingCard
                key={meeting.id}
                id={meeting.id}
                title={meeting.title}
                date={new Date(meeting.created_at || meeting.createdAt)}
                duration={meeting.duration}
                status={meeting.status}
                actionCount={meeting.actionCount || meeting.action_count}
                onClick={() => navigate(ROUTES.MEETING_DETAIL(meeting.id))}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Meetings;
