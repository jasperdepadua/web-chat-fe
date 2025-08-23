import Spinner from '@/components/ui/Spinner';
import { Suspense, type ComponentType, type LazyExoticComponent } from 'react';

interface LazyRouteProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: LazyExoticComponent<ComponentType<any>>;
  fallback?: React.ReactNode;
}

export const LazyRoute: React.FC<LazyRouteProps> = ({
  component: Component,
  fallback = <Spinner />,
}) => {
  return (
    <Suspense fallback={fallback}>
      <Component />
    </Suspense>
  );
};
