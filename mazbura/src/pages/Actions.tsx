import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { Toggle } from '@/components/ui/Toggle';
import { useQuery } from '@tanstack/react-query';
import { apiService } from '@/services/api';
import { useState } from 'react';

const Actions: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');

  const { data: actionsData, isLoading } = useQuery({
    queryKey: ['actions'],
    queryFn: async () => {
      try {
        // This would fetch all action items across meetings
        return { actions: [] };
      } catch (error) {
        console.error('[v0] Failed to fetch actions:', error);
        return { actions: [] };
      }
    },
  });

  const filteredActions = actionsData?.actions?.filter((action: any) => {
    if (filterStatus === 'pending') return !action.completed;
    if (filterStatus === 'completed') return action.completed;
    return true;
  }) || [];

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Action Items
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track all action items from your meetings in one place
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setFilterStatus('all')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              filterStatus === 'all'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400'
            }`}
          >
            All ({actionsData?.actions?.length || 0})
          </button>
          <button
            onClick={() => setFilterStatus('pending')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              filterStatus === 'pending'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400'
            }`}
          >
            Pending ({actionsData?.actions?.filter((a: any) => !a.completed).length || 0})
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              filterStatus === 'completed'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400'
            }`}
          >
            Completed ({actionsData?.actions?.filter((a: any) => a.completed).length || 0})
          </button>
        </div>

        {/* Actions List */}
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} variant="rectangular" className="h-20" />
            ))}
          </div>
        ) : filteredActions.length === 0 ? (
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            title={
              filterStatus === 'pending'
                ? 'All actions completed!'
                : filterStatus === 'completed'
                ? 'No completed actions yet'
                : 'No action items yet'
            }
            description="Action items will appear here when you upload meetings"
          />
        ) : (
          <div className="space-y-3">
            {filteredActions.map((action: any) => (
              <Card key={action.id} variant="outlined">
                <CardContent className="p-4 flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                        {action.title}
                      </h3>
                      <Badge variant="outline" size="sm">
                        {action.meeting_title}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {action.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <span>Assigned to: {action.assignee}</span>
                      {action.due_date && <span>Due: {new Date(action.due_date).toLocaleDateString()}</span>}
                    </div>
                  </div>
                  <Toggle
                    checked={action.completed}
                    onChange={() => {
                      // Handle completion toggle
                    }}
                    size="md"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Actions;
