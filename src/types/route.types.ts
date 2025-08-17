import { type ComponentType, type LazyExoticComponent } from 'react';

export interface RouteConfig {
  path: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: LazyExoticComponent<ComponentType<any>>;
  isProtected?: boolean;
  children?: RouteConfig[];
}

export type RouteConfigArray = RouteConfig[];