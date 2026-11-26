# MAZBURA Development Guide

## Overview
MAZBURA is a production-ready meeting transcription and summarization app built with Vite, React, and TypeScript.

## Development Setup

### Test Credentials
For testing in development mode, use these pre-configured accounts:

**Existing Test User:**
- Email: `test@example.com`
- Password: `Test@1234`

**Create New Account:**
- Use the Signup page to create a new account with any email and password
- All accounts created in development are stored in-memory

**Google Sign-In:**
- Click "Continue with Google" on either Login or Signup page
- In development, this creates a mock Google user automatically

## API Integration

### Development Mode (Current)
The app uses a **mock API service** in development that:
- Simulates network delays (500-1200ms per request)
- Stores user data in-memory
- Works without a backend server
- Provides realistic user authentication flow

### Production Mode
When deploying to production:
1. Set `VITE_API_URL` environment variable to your backend API URL
2. The app will automatically use real API endpoints
3. Mock API is disabled in production builds (`import.meta.env.DEV` check)

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Key Features

- **Authentication**: Login/Signup with email and password
- **Google OAuth Ready**: Social login implementation (mock in dev)
- **Dashboard**: Main hub with recent meetings and quick actions
- **Upload Page**: Three input methods
  - File upload (audio/video)
  - Live meeting recording with waveform
  - Photo scanning for notes
- **Meeting Details**: Summary, minutes, action items, attendees
- **Actions Management**: Track and manage action items
- **Settings**: Profile, password, preferences
- **Billing**: Plans and subscription management (mock)

## File Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Input, etc.)
│   ├── features/       # Feature-specific components
│   ├── auth/           # Authentication components
│   ├── layout/         # Layout components
│   └── branding/       # Logo components
├── pages/              # Page components
├── services/           # API and mock services
├── store/              # Zustand state management
├── lib/                # Utilities and validation
├── config/             # Configuration files
└── types/              # TypeScript type definitions
```

## Architecture Decisions

### Mock API Service
- **Why**: Enables full frontend development without backend dependency
- **How**: `src/services/mockApi.ts` simulates real API responses
- **Integration**: `src/services/api.ts` routes to mock or real API based on `import.meta.env.DEV`

### State Management
- **Zustand** for auth state (authStore.ts)
- **React Query** for server state and data fetching
- **React Hook Form** for form handling with Zod validation

### Styling
- **Tailwind CSS v4** with custom design tokens
- **Dark mode support** built-in
- **Responsive design** mobile-first approach

## Environment Variables

```env
# API Configuration
VITE_API_URL=https://api.mazbura.app  # Only needed for production
VITE_GOOGLE_CLIENT_ID=your_client_id  # For real Google OAuth
VITE_SENTRY_DSN=your_sentry_dsn        # Error tracking
```

## Testing the App

### 1. Login Flow
- Navigate to `/auth/login`
- Use `test@example.com` / `Test@1234`
- Or sign up with new email/password
- Or click "Continue with Google"

### 2. Dashboard
- View recent meetings (mocked data)
- See action items and stats
- Quick actions for upload and recordings

### 3. Upload Page
- Upload audio/video files
- Record meeting live with mic
- Scan handwritten notes with camera

### 4. Meeting Details
- View AI-generated summary
- Read formal meeting minutes
- Manage action items
- View attendees
- Email minutes

### 5. Settings
- Update profile information
- Change password
- Manage preferences

## Deployment

### To Production
1. Set up backend API server
2. Configure environment variables
3. Run `pnpm build`
4. Deploy `dist/` folder to hosting

### GitHub Actions Ready
The project includes Vite configuration optimized for CI/CD deployment.

## Troubleshooting

### Preview Not Loading
- Ensure vite.config.ts has `allowedHosts: ['.vercel.run', 'localhost']`
- Clear browser cache and reload

### Auth Not Working
- Verify mock API is being used in development
- Check browser console for error messages
- Ensure localStorage is enabled

### API Calls Failing
- In dev: Mock API should handle all requests
- In prod: Set `VITE_API_URL` environment variable
- Check API endpoint configuration in `src/config/api.ts`

## Next Steps for Production

1. **Backend API**: Implement real backend with:
   - User authentication (JWT tokens)
   - Meeting storage and processing
   - AI summarization pipeline
   - Email delivery service

2. **OAuth Configuration**: 
   - Set up Google OAuth credentials
   - Configure OAuth redirect URLs
   - Add OAuth in production build

3. **Database**: 
   - Configure PostgreSQL/MySQL
   - Set up user, meeting, and action tables
   - Implement Row-Level Security (RLS)

4. **File Storage**:
   - Configure cloud storage (S3, Vercel Blob, etc.)
   - Implement secure file uploads

5. **Monitoring**:
   - Set up Sentry error tracking
   - Configure analytics
   - Monitor performance metrics

## Support

For issues and questions:
- Check DEVELOPMENT.md (this file)
- Review component documentation
- Check git commit history for context
