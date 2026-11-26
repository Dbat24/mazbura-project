import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Square, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface MeetingModeProps {
  onRecordingComplete: (blob: Blob) => void;
}

export function MeetingMode({ onRecordingComplete }: MeetingModeProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Set up audio analysis for visualization
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;

      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      analyserRef.current = analyser;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (e) => {
        chunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        onRecordingComplete(blob);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);

      // Update duration
      durationIntervalRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);

      // Visualize audio levels
      const updateAudioLevel = () => {
        if (analyserRef.current) {
          const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
          analyserRef.current.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
          setAudioLevel(Math.min(100, (average / 255) * 100));
        }
        if (isRecording) {
          requestAnimationFrame(updateAudioLevel);
        }
      };
      updateAudioLevel();
    } catch (error) {
      console.error('[v0] Microphone access denied:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="p-8">
          <div className="text-center space-y-6">
            {/* Recording Status */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {isRecording ? 'Recording in Progress' : 'Start Recording'}
              </h3>
              <p className="text-muted-foreground">
                {isRecording
                  ? 'Your meeting is being recorded'
                  : 'Click below to start recording your meeting'}
              </p>
            </div>

            {/* Duration Display */}
            {isRecording && (
              <div className="flex justify-center items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="text-3xl font-bold font-mono text-foreground">
                  {formatDuration(duration)}
                </span>
              </div>
            )}

            {/* Audio Level Visualization */}
            {isRecording && (
              <div className="space-y-2">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-purple-600 transition-all"
                    style={{ width: `${audioLevel}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">Audio Level</p>
              </div>
            )}

            {/* Microphone Icon */}
            <div className="flex justify-center">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                  isRecording
                    ? 'bg-red-100 dark:bg-red-950'
                    : 'bg-primary/10'
                }`}
              >
                {isRecording ? (
                  <Mic className="w-10 h-10 text-red-500 animate-pulse" />
                ) : (
                  <Mic className="w-10 h-10 text-primary" />
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3 justify-center pt-4">
              {!isRecording ? (
                <Button size="lg" onClick={startRecording}>
                  <Mic className="w-5 h-5 mr-2" />
                  Start Recording
                </Button>
              ) : (
                <>
                  <Button
                    size="lg"
                    variant="destructive"
                    onClick={stopRecording}
                  >
                    <Square className="w-5 h-5 mr-2" />
                    Stop Recording
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Tips */}
      {!isRecording && (
        <Card>
          <div className="p-6">
            <h4 className="font-bold text-foreground mb-4">Tips for Best Results</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Use a quiet room to minimize background noise</li>
              <li>• Position microphone 6-12 inches from mouth</li>
              <li>• Speak clearly and at a normal pace</li>
              <li>• Avoid shuffling papers or tapping on desk</li>
            </ul>
          </div>
        </Card>
      )}
    </div>
  );
}
