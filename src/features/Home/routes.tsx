import type { RouteObject } from 'react-router'
import HomeView from './views/HomeView'

export const homeRoutes: RouteObject[] = [
  {
    path: '/',
    element: <HomeView />,
  },
]
