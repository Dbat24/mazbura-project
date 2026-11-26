import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface Attendee {
  id: string;
  name: string;
  avatar?: string;
}

interface MeetingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  title: string;
  date: Date;
  duration?: number; // in minutes
  attendees?: Attendee[];
  status?: 'completed' | 'processing' | 'failed' | 'upcoming';
  actionCount?: number;
  onClick?: () => void;
}

const MeetingCard = React.forwardRef<HTMLDivElement, MeetingCardProps>(
  (
    {
      className,
      id,
      title,
      date,
      duration,
      attendees,
      status = 'completed',
      actionCount,
      onClick,
      ...props
    },
    ref
  ) => {
    const statusColors = {
      completed: 'success',
      processing: 'default',
      failed: 'danger',
      upcoming: 'default',
    } as const;

    const statusLabels = {
      completed: 'Completed',
      processing: 'Processing',
      failed: 'Failed',
      upcoming: 'Upcoming',
    };

    return (
      <Card
        ref={ref}
        interactive
        onClick={onClick}
        className={cn(className)}
        {...props}
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <CardTitle className="truncate">{title}</CardTitle>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {formatDistanceToNow(new Date(date), { addSuffix: true })}
              </p>
            </div>
            <Badge variant={statusColors[status]} size="sm">
              {statusLabels[status]}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {duration && (
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Duration: {duration} minutes
            </p>
          )}
          {attendees && attendees.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {attendees.slice(0, 3).map((attendee) => (
                  <Avatar
                    key={attendee.id}
                    src={attendee.avatar}
                    name={attendee.name}
                    size="sm"
                    className="border-2 border-white dark:border-gray-900"
                  />
                ))}
              </div>
              {attendees.length > 3 && (
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  +{attendees.length - 3} more
                </span>
              )}
            </div>
          )}
          {actionCount !== undefined && actionCount > 0 && (
            <p className="text-sm font-medium text-signal-blue">
              {actionCount} action{actionCount !== 1 ? 's' : ''}
            </p>
          )}
        </CardContent>
      </Card>
    );
  }
);

MeetingCard.displayName = 'MeetingCard';

export { MeetingCard };
export type { MeetingCardProps, Attendee };
