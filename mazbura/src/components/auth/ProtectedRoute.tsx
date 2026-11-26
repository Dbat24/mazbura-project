import React from 'react';
import { Navigate } from 'react-router-dom';
import { authStore } from '@/store/authStore';
import { PageLoader } from '@/components/ui/PageLoader';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
}) => {
  const token = authStore.getToken();
  const user = authStore.getUser();

  // Check if user is authenticated
  if (!token || !user) {
    return <Navigate to="/auth/login" replace />;
  }

  // Check if user has required role
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
