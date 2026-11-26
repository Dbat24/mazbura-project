import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import * as Sentry from '@sentry/react';
import { authStore } from '@/store/authStore';
import { ROUTES } from '@/config/routes';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { ToastProvider } from '@/components/ui/Toast';
import { AppLayout } from '@/components/layout/AppLayout';

// Pages
import Login from '@/pages/auth/Login';
import Signup from '@/pages/auth/Signup';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import Dashboard from '@/pages/Dashboard';
import Upload from '@/pages/Upload';
import Meetings from '@/pages/Meetings';
import MeetingDetail from '@/pages/MeetingDetail';
import Actions from '@/pages/Actions';
import Settings from '@/pages/Settings';

const queryClient = new QueryClient();

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const initialState = authStore.getInitialState();
    setIsAuthenticated(initialState.isAuthenticated);
  }, []);

  if (isAuthenticated === null) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-950" />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path={ROUTES.LOGIN} element={<Login />} />
            <Route path={ROUTES.SIGNUP} element={<Signup />} />
            <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />

            {/* Protected routes with AppLayout */}
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
              <Route path={ROUTES.UPLOAD} element={<Upload />} />
              <Route path={ROUTES.MEETINGS} element={<Meetings />} />
              <Route path="/meetings/:id" element={<MeetingDetail />} />
              <Route path={ROUTES.ACTIONS} element={<Actions />} />
              <Route path={ROUTES.SETTINGS} element={<Settings />} />
            </Route>

            {/* Catch all - redirect to dashboard if authenticated, login if not */}
            <Route
              path="*"
              element={
                <Navigate
                  to={isAuthenticated ? ROUTES.DASHBOARD : ROUTES.LOGIN}
                  replace
                />
              }
            />
          </Routes>
        </Router>
      </ToastProvider>
    </QueryClientProvider>
  );
}

export default Sentry.withProfiler(App);
