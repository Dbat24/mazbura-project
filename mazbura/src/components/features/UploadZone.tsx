import { useState, useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Card } from '@/components/ui/Card';

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
  isLoading?: boolean;
  maxSize?: number; // in MB
  acceptedFormats?: string[];
}

export function UploadZone({
  onFileSelected,
  isLoading = false,
  maxSize = 500,
  acceptedFormats = ['audio/mp3', 'audio/mpeg', 'audio/wav', 'video/mp4', 'video/quicktime'],
}: UploadZoneProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const validateFile = (file: File): string | null => {
    if (!acceptedFormats.includes(file.type)) {
      return `Invalid file format. Accepted: ${acceptedFormats.join(', ')}`;
    }
    if (file.size > maxSize * 1024 * 1024) {
      return `File size exceeds ${maxSize}MB limit`;
    }
    return null;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      setSelectedFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const file = files[0];
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      onFileSelected(selectedFile);
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 90) progress = 90;
        setUploadProgress(progress);
      }, 300);

      // Clear interval when done
      return () => clearInterval(interval);
    } catch (err) {
      setError('Upload failed. Please try again.');
    }
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card>
      <div className="p-8">
        {!selectedFile ? (
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              isDragActive
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-bold text-foreground mb-2">
              Drag and drop your meeting file
            </h3>
            <p className="text-muted-foreground mb-6">
              Supports audio (MP3, WAV) and video (MP4, MOV) files up to {maxSize}MB
            </p>
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
            >
              Select File
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              hidden
              onChange={handleFileChange}
              accept={acceptedFormats.join(',')}
            />
            {error && (
              <p className="text-destructive text-sm mt-4">{error}</p>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-bold text-foreground">{selectedFile.name}</p>
                <p className="text-sm text-muted-foreground">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              {uploadProgress < 100 && (
                <button
                  onClick={handleCancel}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              )}
            </div>

            {uploadProgress > 0 && uploadProgress < 100 && (
              <ProgressBar value={uploadProgress} />
            )}

            {uploadProgress === 100 && (
              <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4 text-center">
                <p className="text-green-700 dark:text-green-300 font-medium">
                  Upload complete! Processing your meeting...
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                onClick={handleUpload}
                disabled={isLoading || uploadProgress > 0}
              >
                Upload
              </Button>
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={uploadProgress > 0}
              >
                Cancel
              </Button>
            </div>

            {error && (
              <p className="text-destructive text-sm">{error}</p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
