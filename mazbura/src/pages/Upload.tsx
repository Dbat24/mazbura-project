import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';

const Upload: React.FC = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'upload' | 'record' | 'scan'>('upload');

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Upload Meeting
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Add a new meeting by uploading a file, recording live, or scanning handwritten notes.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('upload')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              activeTab === 'upload'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            Upload File
          </button>
          <button
            onClick={() => setActiveTab('record')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              activeTab === 'record'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            Record Live
          </button>
          <button
            onClick={() => setActiveTab('scan')}
            className={`pb-3 px-4 border-b-2 transition-colors font-medium ${
              activeTab === 'scan'
                ? 'border-signal-blue text-signal-blue'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            Scan Notes
          </button>
        </div>

        {/* Upload Tab */}
        {activeTab === 'upload' && (
          <Card>
            <CardHeader>
              <CardTitle>Upload Audio or Video</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-12 text-center hover:border-signal-blue transition-colors cursor-pointer">
                <svg
                  className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Drag and drop your file
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  or click to browse from your computer
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  Supported formats: MP3, WAV, M4A, MP4, MOV (Max 2GB)
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Tips for best results:
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-signal-blue mt-1">✓</span>
                    <span>Clear audio with minimal background noise</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-signal-blue mt-1">✓</span>
                    <span>Proper introduction of speakers for better accuracy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-signal-blue mt-1">✓</span>
                    <span>Structured meeting format for better summaries</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Record Tab */}
        {activeTab === 'record' && (
          <Card>
            <CardHeader>
              <CardTitle>Record Meeting Live</CardTitle>
            </CardHeader>
            <CardContent className="py-12 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-100 dark:bg-red-900/30 mb-6">
                <div className="w-8 h-8 rounded-full bg-red-600 animate-pulse" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Start Recording
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Record your meeting directly in your browser
              </p>
              <Button>
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8" />
                </svg>
                Start Recording
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Scan Tab */}
        {activeTab === 'scan' && (
          <Card>
            <CardHeader>
              <CardTitle>Scan Handwritten Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-12 text-center">
                <svg
                  className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Upload Note Images
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Take a photo of your handwritten notes and we&apos;ll extract the text
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  Supported formats: JPG, PNG, PDF
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Upload;
