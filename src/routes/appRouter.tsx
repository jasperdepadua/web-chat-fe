import MainLayout from '@/layouts/mainLayout';
import { LazyRoute } from '@/routes/lazyRoute';
import { ProtectedRoute } from '@/routes/protectedRoute';
import { routeConfig } from '@/routes/routesConfig';
import type { RouteConfig } from '@/types/route.types';
import { Route, Routes } from 'react-router-dom';

interface AppRouterProps {
  isAuthenticated?: boolean;
}

const AppRouter: React.FC<AppRouterProps> = ({ isAuthenticated = false }) => {
  const renderRoute = (route: RouteConfig) => {
    const { path, component, isProtected, children } = route;

    const routeElement = isProtected ? (
      <ProtectedRoute component={component} isAuthenticated={isAuthenticated} />
    ) : (
      <LazyRoute component={component} />
    );

    return (
      <Route key={path} path={path} element={routeElement}>
        {children && children.map(renderRoute)}
      </Route>
    );
  };

  return (
    <Routes>
      <Route element={<MainLayout isAuthenticated={isAuthenticated} />}>
        {routeConfig.map(renderRoute)}
      </Route>
    </Routes>
  );
};

export default AppRouter;
