import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/branding/Logo';
import { ROUTES } from '@/config/routes';

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-signal-blue to-teal">
      {/* Header */}
      <header className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo variant="mark" size={40} />
            <span className="text-2xl font-bold text-white">Mazbura</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to={ROUTES.LOGIN}
              className="text-white hover:text-blue-50 transition-colors font-medium"
            >
              Sign in
            </Link>
            <Link to={ROUTES.SIGNUP}>
              <Button variant="outline" className="text-signal-blue border-white hover:bg-white/10">
                Get started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Your Meetings. Mastered.
          </h1>
          <p className="text-xl md:text-2xl text-blue-50 mb-8 max-w-2xl mx-auto">
            Transcribe, summarize, and organize your meetings with AI-powered precision.
            Never miss an action item again.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={ROUTES.SIGNUP}>
              <Button size="lg" className="bg-white text-signal-blue hover:bg-blue-50">
                Start for free
              </Button>
            </Link>
            <Link to={ROUTES.LOGIN}>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                Sign in
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Instant Transcription</h3>
            <p className="text-blue-50">
              Convert audio and video to accurate transcripts in minutes, not hours.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">AI Summaries</h3>
            <p className="text-blue-50">
              Get automatic summaries of key points, decisions, and action items.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
            <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Action Tracking</h3>
            <p className="text-blue-50">
              Automatically extract and track action items with assignees and due dates.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-blue-50 text-sm">
          <p>© 2025 Mazbura. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
