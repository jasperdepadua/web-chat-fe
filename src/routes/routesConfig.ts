import { ROUTES } from '@/constants/routes';
import type { RouteConfigArray } from '@/types/route.types';
import { lazy } from 'react';

const LoginPage = lazy(() => import('@/features/login/pages/login'));
const NotFoundPage = lazy(() => import('@/features/notFound/pages/notFound'));

export const routeConfig: RouteConfigArray = [
  {
    path: ROUTES.LOGIN,
    component: LoginPage,
    isProtected: false,
  },
  {
    path: ROUTES.NOT_FOUND,
    component: NotFoundPage,
    isProtected: false,
  },
];
