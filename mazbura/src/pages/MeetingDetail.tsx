import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { ChevronLeft, MoreVertical, Share2, Download, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Badge';
import { PageLoader } from '@/components/ui/PageLoader';
import { Skeleton } from '@/components/ui/Skeleton';
import { Modal } from '@/components/ui/Modal';
import { apiService } from '@/services/api';
import { Meeting } from '@/types';

interface SummaryTab {
  id: 'summary' | 'minutes';
  label: string;
}

const TABS: SummaryTab[] = [
  { id: 'summary', label: 'Summary' },
  { id: 'minutes', label: 'Formal Minutes' },
];

export default function MeetingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'summary' | 'minutes'>('summary');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Fetch meeting details
  const {
    data: meeting,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['meeting', id],
    queryFn: () => apiService.getMeeting(id!),
    enabled: !!id,
  });

  // Delete meeting mutation
  const deleteMutation = useMutation({
    mutationFn: () => apiService.deleteMeeting(id!),
    onSuccess: () => {
      navigate('/meetings');
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
    },
  });

  if (isLoading) {
    return <PageLoader />;
  }

  if (error || !meeting) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Meeting not found</h2>
          <p className="text-muted-foreground">
            The meeting you're looking for doesn't exist or has been deleted.
          </p>
        </div>
        <Button onClick={() => navigate('/meetings')}>Back to Meetings</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/meetings')}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{meeting.title}</h1>
                <p className="text-sm text-muted-foreground">
                  {new Date(meeting.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'summary' && (
              <div className="space-y-6">
                {/* AI Summary */}
                <Card>
                  <div className="p-6">
                    <h2 className="text-lg font-bold text-foreground mb-4">Summary</h2>
                    <p className="text-foreground/80 leading-relaxed">
                      {meeting.summary || 'No summary available yet.'}
                    </p>
                  </div>
                </Card>

                {/* Key Topics */}
                <Card>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground mb-4">Key Topics</h3>
                    <div className="flex flex-wrap gap-2">
                      {meeting.topics && meeting.topics.length > 0 ? (
                        meeting.topics.map((topic, idx) => (
                          <Badge key={idx} variant="secondary">
                            {topic}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-muted-foreground">No topics identified.</p>
                      )}
                    </div>
                  </div>
                </Card>

                {/* Transcript */}
                <Card>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground mb-4">Transcript</h3>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {meeting.transcript ? (
                        <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                          {meeting.transcript}
                        </p>
                      ) : (
                        <p className="text-muted-foreground">No transcript available.</p>
                      )}
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'minutes' && (
              <Card>
                <div className="p-6">
                  <h2 className="text-lg font-bold text-foreground mb-4">Formal Minutes</h2>
                  <div className="prose prose-sm max-w-none">
                    {meeting.minutes ? (
                      <div className="text-foreground/80 whitespace-pre-wrap">
                        {meeting.minutes}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">
                        No formal minutes generated yet.
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Attendees */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Attendees</h3>
                <div className="space-y-2">
                  {meeting.attendees && meeting.attendees.length > 0 ? (
                    meeting.attendees.map((attendee, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-xs font-bold text-primary">
                            {attendee[0].toUpperCase()}
                          </span>
                        </div>
                        <span className="text-foreground">{attendee}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-sm">No attendees recorded.</p>
                  )}
                </div>
              </div>
            </Card>

            {/* Meeting Info */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Meeting Info</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="text-foreground font-medium">
                      {meeting.duration ? `${meeting.duration} minutes` : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date</p>
                    <p className="text-foreground font-medium">
                      {new Date(meeting.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <Badge variant={meeting.status === 'completed' ? 'default' : 'secondary'}>
                      {meeting.status}
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Action Items */}
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Action Items</h3>
                {meeting.actionItems && meeting.actionItems.length > 0 ? (
                  <div className="space-y-2">
                    {meeting.actionItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted transition-colors"
                      >
                        <input
                          type="checkbox"
                          className="mt-1 rounded"
                          defaultChecked={item.completed}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.assignee}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">No action items.</p>
                )}
              </div>
            </Card>

            {/* Delete Button */}
            <Button
              variant="destructive"
              size="sm"
              className="w-full"
              onClick={() => setShowDeleteModal(true)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Meeting
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        title="Delete Meeting"
        description="Are you sure you want to delete this meeting? This action cannot be undone."
      >
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              deleteMutation.mutate();
              setShowDeleteModal(false);
            }}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? <Spinner /> : null}
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
