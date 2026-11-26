import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { CheckCircle2 } from 'lucide-react';

export type ProcessingStage = 'uploading' | 'transcribing' | 'analyzing' | 'complete';

interface ProcessingViewProps {
  stage: ProcessingStage;
  progress: number; // 0-100
  fileName: string;
}

const STAGES: { id: ProcessingStage; label: string; description: string }[] = [
  { id: 'uploading', label: 'Uploading', description: 'Securely uploading your file' },
  { id: 'transcribing', label: 'Transcribing', description: 'Converting audio to text' },
  { id: 'analyzing', label: 'Analyzing', description: 'Extracting insights and action items' },
  { id: 'complete', label: 'Complete', description: 'Your meeting is ready' },
];

export function ProcessingView({ stage, progress, fileName }: ProcessingViewProps) {
  const currentStageIndex = STAGES.findIndex((s) => s.id === stage);

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-8 max-w-2xl mx-auto flex items-center justify-center min-h-screen">
        <Card className="w-full">
          <div className="p-8 text-center">
            {/* File Name */}
            <p className="text-sm text-muted-foreground mb-8">{fileName}</p>

            {/* Animated Spinner */}
            <div className="flex justify-center mb-8">
              <div className="relative w-24 h-24">
                <Spinner size="lg" />
              </div>
            </div>

            {/* Current Status */}
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {STAGES[currentStageIndex]?.label || 'Processing'}
            </h2>
            <p className="text-muted-foreground mb-8">
              {STAGES[currentStageIndex]?.description}
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-muted rounded-full h-2 mb-4 overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground">{progress}% complete</p>

            {/* Stage Timeline */}
            <div className="mt-12 space-y-4">
              {STAGES.map((s, idx) => (
                <div
                  key={s.id}
                  className="flex items-center gap-4"
                >
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm ${
                      idx < currentStageIndex
                        ? 'bg-green-500 text-white'
                        : idx === currentStageIndex
                          ? 'bg-primary text-white'
                          : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {idx < currentStageIndex ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      idx + 1
                    )}
                  </div>
                  <div className="text-left">
                    <p
                      className={`font-medium ${
                        idx <= currentStageIndex
                          ? 'text-foreground'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {s.label}
                    </p>
                    <p className="text-sm text-muted-foreground">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Completion Message */}
            {stage === 'complete' && (
              <div className="mt-8 p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                <p className="text-green-700 dark:text-green-300 font-medium">
                  Your meeting has been processed successfully!
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
