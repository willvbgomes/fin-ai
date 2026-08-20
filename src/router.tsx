import { RootLayout } from '@/components/layout/root-layout'
import { History } from '@/pages/history'
import { Result } from '@/pages/result'
import { Simulation } from '@/pages/simulation'
import { createBrowserRouter } from 'react-router-dom'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <Simulation />,
      },
      {
        path: '/result/:id',
        element: <Result />,
      },
      {
        path: '/history',
        element: <History />,
      },
    ],
  },
])
