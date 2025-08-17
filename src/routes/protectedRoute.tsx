import { ROUTES } from '@/constants/routes';
import { LazyRoute } from '@/routes/lazyRoute';
import { type ComponentType, type LazyExoticComponent } from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: LazyExoticComponent<ComponentType<any>>;
  isAuthenticated: boolean;
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  component,
  isAuthenticated,
  redirectTo = ROUTES.LOGIN
}) => {
    if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  return <LazyRoute component={component} />;
};