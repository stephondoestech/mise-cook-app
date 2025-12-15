import { Outlet, RootRoute, Route, RouterProvider, createRouter } from '@tanstack/react-router';
import App from './App';
import HomePage from './pages/HomePage';

const rootRoute = new RootRoute({
  component: () => (
    <App>
      <Outlet />
    </App>
  )
});

const homeRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage
});

const routeTree = rootRoute.addChildren([homeRoute]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function AppRouter() {
  return <RouterProvider router={router} />;
}
